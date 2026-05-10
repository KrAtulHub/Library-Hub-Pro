import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, BookOpen, User } from "lucide-react";
import { Layout } from "@/components/library/Layout";
import { Input } from "@/components/ui/input";
import { useLibrary } from "@/lib/library-store";
import { AvailabilityBadge } from "./index";

export const Route = createFileRoute("/search")({
  head: () => ({
    meta: [
      { title: "Search — Lumina Library" },
      { name: "description", content: "Find books and members instantly." },
    ],
  }),
  component: SearchPage,
});

function SearchPage() {
  const { books, members } = useLibrary();
  const [q, setQ] = useState("");

  const { foundBooks, foundMembers } = useMemo(() => {
    const term = q.toLowerCase().trim();
    if (!term) return { foundBooks: [], foundMembers: [] };
    return {
      foundBooks: books.filter((b) =>
        b.title.toLowerCase().includes(term) || b.author.toLowerCase().includes(term) || b.id.toLowerCase().includes(term),
      ),
      foundMembers: members.filter((m) =>
        m.name.toLowerCase().includes(term) || m.email.toLowerCase().includes(term) || m.id.toLowerCase().includes(term),
      ),
    };
  }, [q, books, members]);

  return (
    <Layout title="Search" subtitle="Find anything across your library">
      <div className="mx-auto max-w-3xl">
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          <Input
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search books, authors, members..."
            className="h-14 rounded-2xl border-2 pl-12 pr-4 text-base shadow-md focus-visible:ring-2 focus-visible:ring-primary"
          />
        </div>

        {!q.trim() && (
          <div className="mt-12 text-center">
            <div
              className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl text-primary-foreground"
              style={{ background: "var(--gradient-primary)" }}
            >
              <Search className="h-7 w-7" />
            </div>
            <p className="mt-4 text-sm text-muted-foreground">Start typing to find books and members</p>
          </div>
        )}

        {q.trim() && (
          <div className="mt-6 space-y-6">
            <Section
              icon={<BookOpen className="h-4 w-4" />}
              title="Books"
              count={foundBooks.length}
            >
              {foundBooks.map((b) => (
                <div key={b.id} className="flex items-center justify-between rounded-xl border border-border bg-card p-4 transition-colors hover:bg-muted/40">
                  <div className="min-w-0">
                    <p className="truncate font-medium">{b.title}</p>
                    <p className="truncate text-xs text-muted-foreground">{b.author} · <span className="font-mono">{b.id}</span></p>
                  </div>
                  <AvailabilityBadge available={b.available_copies} total={b.copies} />
                </div>
              ))}
            </Section>

            <Section
              icon={<User className="h-4 w-4" />}
              title="Members"
              count={foundMembers.length}
            >
              {foundMembers.map((m) => (
                <div key={m.id} className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 transition-colors hover:bg-muted/40">
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-primary-foreground"
                    style={{ background: "var(--gradient-primary)" }}
                  >
                    {m.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-medium">{m.name}</p>
                    <p className="truncate text-xs text-muted-foreground">{m.email} · <span className="font-mono">{m.id}</span></p>
                  </div>
                </div>
              ))}
            </Section>
          </div>
        )}
      </div>
    </Layout>
  );
}

function Section({ icon, title, count, children }: {
  icon: React.ReactNode; title: string; count: number; children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-2 flex items-center gap-2 px-1 text-sm font-medium text-muted-foreground">
        {icon} {title}
        <span className="ml-1 rounded-full bg-muted px-2 py-0.5 text-xs tabular-nums">{count}</span>
      </div>
      {count === 0 ? (
        <p className="rounded-xl border border-dashed border-border p-4 text-center text-xs text-muted-foreground">
          No matches
        </p>
      ) : (
        <div className="space-y-2">{children}</div>
      )}
    </div>
  );
}