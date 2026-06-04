import { AppShell } from "@/components/app-shell";
import { Card } from "@/components/ui/card";
import { ShortlistView } from "@/components/shortlist-view";

export default function ShortlistPage() {
  return (
    <AppShell>
      <section className="space-y-5">
        <Card className="space-y-2 border-sun-200 bg-gradient-to-r from-sun-50 to-white">
          <h1 className="text-2xl font-semibold text-ink-950">Shortlist</h1>
          <p className="text-sm leading-6 text-ink-700">A simple saved-candidate list for the demo recruiter.</p>
        </Card>
        <ShortlistView />
      </section>
    </AppShell>
  );
}
