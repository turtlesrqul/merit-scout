import { NextResponse } from "next/server";
import OpenAI from "openai";
import { fallbackCriteria, sanitizeExtractedCriteria } from "@/lib/jd";

export const runtime = "nodejs";

async function extractTextFromFile(file: File) {
  const name = file.name.toLowerCase();
  const buffer = Buffer.from(await file.arrayBuffer());

  if (name.endsWith(".txt") || name.endsWith(".md")) {
    return buffer.toString("utf8");
  }

  if (name.endsWith(".docx")) {
    const mammoth = await import("mammoth");
    const result = await mammoth.extractRawText({ buffer });
    return result.value;
  }

  if (name.endsWith(".pdf")) {
    const { PDFParse } = await import("pdf-parse");
    const parser = new PDFParse({ data: buffer });
    try {
      const result = await parser.getText();
      return result.text;
    } finally {
      await parser.destroy();
    }
  }

  return "";
}

function parseJsonFromText(value: string) {
  const cleaned = value
    .trim()
    .replace(/^```json/i, "")
    .replace(/^```/i, "")
    .replace(/```$/i, "")
    .trim();
  const start = cleaned.indexOf("{");
  const end = cleaned.lastIndexOf("}");
  if (start === -1 || end <= start) return null;
  try {
    return JSON.parse(cleaned.slice(start, end + 1)) as unknown;
  } catch {
    return null;
  }
}

async function getInputText(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";

  if (contentType.includes("multipart/form-data")) {
    const form = await request.formData();
    const text = typeof form.get("text") === "string" ? String(form.get("text")) : "";
    const file = form.get("file");
    if (file instanceof File) {
      const extracted = await extractTextFromFile(file).catch(() => "");
      return extracted.trim() || text.trim();
    }
    return text.trim();
  }

  const body = (await request.json().catch(() => null)) as { text?: unknown } | null;
  return typeof body?.text === "string" ? body.text.trim() : "";
}

export async function POST(request: Request) {
  const inputText = await getInputText(request);
  if (!inputText) {
    return NextResponse.json(fallbackCriteria("No readable job description text was provided."));
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(fallbackCriteria("OPENAI_API_KEY is missing."));
  }

  try {
    const client = new OpenAI({ apiKey });
    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL ?? "gpt-4.1-mini",
      temperature: 0.2,
      max_output_tokens: 900,
      input: [
        {
          role: "system",
          content:
            "Extract English job description criteria for a recruiter matching product. Return only strict JSON with keys role, seniority, requiredSkills, preferredSignals, niceToHave. requiredSkills must be an array of objects with name, priority (high|medium|nice-to-have), and weight 0-100. Keep criteria grounded in the input."
        },
        {
          role: "user",
          content: inputText.slice(0, 12000)
        }
      ]
    });

    const parsed = parseJsonFromText(response.output_text ?? "");
    const sanitized = sanitizeExtractedCriteria(parsed, "OpenAI returned invalid criteria.");
    return NextResponse.json(sanitized);
  } catch {
    return NextResponse.json(fallbackCriteria("OpenAI request failed."));
  }
}
