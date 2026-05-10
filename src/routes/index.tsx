import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen, BookCheck, BookMarked, Users, ArrowRight, TrendingUp } from "lucide-react";
import { Layout } from "@/components/library/Layout";
import { StatCard } from "@/components/library/StatCard";
import { useLibrary, stats } from "@/lib/library-store";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dashboard — Lumina Library" },
      { name: "description", content: "Overview of books, members, and circulation activity." },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  const books = useLibrary((s) => s.books);
  const members = useLibrary((s) => s.members);
  const s = stats(books, members);
  const recentBooks = [...books].slice(0, 5);
  const recentMembers = [...members].slice(0, 5);

  return (
    <Layout title="Dashboard" subtitle="Welcome back, here's what's happening in your library.">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total Books" value={s.totalBooks} icon={BookOpen} tone="primary" hint={`${books.length} unique titles`} />
        <StatCard label="Available" value={s.available} icon={BookCheck} tone="success" hint="Ready to issue" />
        <StatCard label="Issued" value={s.issued} icon={BookMarked} tone="warning" hint="Currently with members" />
        <StatCard label="Members" value={s.totalMembers} icon={Users} tone="accent" hint="Registered" />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <div
          className="relative overflow-hidden rounded-2xl border border-border bg-card p-6 lg:col-span-2"
          style={{ boxShadow: "var(--shadow-card)" }}
        >
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold">Recent Books</h2>
              <p className="text-xs text-muted-foreground">Latest additions to your catalog</p>
            </div>
            <Button asChild variant="ghost" size="sm">
              <Link to="/books">View all <ArrowRight className="ml-1 h-3 w-3" /></Link>
            </Button>
          </div>
          <div className="divide-y divide-border">
            {recentBooks.map((b) => (
              <div key={b.id} className="flex items-center justify-between py-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{b.title}</p>
                  <p className="truncate text-xs text-muted-foreground">{b.author} · {b.id}</p>
                </div>
                <AvailabilityBadge available={b.available_copies} total={b.copies} />
              </div>
            ))}
          </div>
        </div>

        <div
          className="relative overflow-hidden rounded-2xl border border-border bg-card p-6"
          style={{ boxShadow: "var(--shadow-card)" }}
        >
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-base font-semibold">New Members</h2>
            <TrendingUp className="h-4 w-4 text-success" />
          </div>
          <div className="space-y-3">
            {recentMembers.map((m) => (
              <div key={m.id} className="flex items-center gap-3">
                <div
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-primary-foreground"
                  style={{ background: "var(--gradient-primary)" }}
                >
                  {m.name.charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{m.name}</p>
                  <p className="truncate text-xs text-muted-foreground">{m.email}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}

function AvailabilityBadge({ available, total }: { available: number; total: number }) {
  const ratio = available / total;
  const tone =
    available === 0 ? "bg-destructive/10 text-destructive border-destructive/20"
    : ratio < 0.4 ? "bg-warning/10 text-warning-foreground border-warning/30"
    : "bg-success/10 text-success border-success/30";
  return (
    <span className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-medium ${tone}`}>
      {available}/{total}
    </span>
  );
}

export { AvailabilityBadge };
