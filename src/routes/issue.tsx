import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Undo2, BookMarked } from "lucide-react";
import { toast } from "sonner";
import { Layout } from "@/components/library/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { useLibrary } from "@/lib/library-store";

export const Route = createFileRoute("/issue")({
  head: () => ({
    meta: [
      { title: "Issue & Return — Lumina Library" },
      { name: "description", content: "Issue books to members and process returns." },
    ],
  }),
  component: IssuePage,
});

function IssuePage() {
  const { books, members, issueBook, returnBook } = useLibrary();
  const [issueForm, setIssueForm] = useState({ bookId: "", memberId: "" });
  const [returnId, setReturnId] = useState("");
  const [loading, setLoading] = useState<"issue" | "return" | null>(null);

  const onIssue = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading("issue");
    await new Promise((r) => setTimeout(r, 350));
    const res = issueBook(issueForm.bookId, issueForm.memberId);
    res.ok ? toast.success(res.message) : toast.error(res.message);
    if (res.ok) setIssueForm({ bookId: "", memberId: "" });
    setLoading(null);
  };

  const onReturn = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading("return");
    await new Promise((r) => setTimeout(r, 350));
    const res = returnBook(returnId);
    res.ok ? toast.success(res.message) : toast.error(res.message);
    if (res.ok) setReturnId("");
    setLoading(null);
  };

  return (
    <Layout title="Issue & Return" subtitle="Process book transactions">
      <div className="grid gap-6 lg:grid-cols-2">
        <Panel
          icon={<ArrowRight className="h-5 w-5" />}
          title="Issue a Book"
          description="Lend a book to a registered member."
          tone="primary"
        >
          <form onSubmit={onIssue} className="space-y-4">
            <div className="space-y-2">
              <Label>Book</Label>
              <Select value={issueForm.bookId} onValueChange={(v) => setIssueForm({ ...issueForm, bookId: v })}>
                <SelectTrigger><SelectValue placeholder="Select a book" /></SelectTrigger>
                <SelectContent>
                  {books.map((b) => (
                    <SelectItem key={b.id} value={b.id} disabled={b.available_copies === 0}>
                      {b.title} <span className="ml-2 text-xs text-muted-foreground">({b.available_copies} left)</span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Member</Label>
              <Select value={issueForm.memberId} onValueChange={(v) => setIssueForm({ ...issueForm, memberId: v })}>
                <SelectTrigger><SelectValue placeholder="Select a member" /></SelectTrigger>
                <SelectContent>
                  {members.map((m) => (
                    <SelectItem key={m.id} value={m.id}>{m.name} — {m.email}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Button type="submit" className="w-full" disabled={loading === "issue" || !issueForm.bookId || !issueForm.memberId}>
              {loading === "issue" ? <Spinner /> : <><ArrowRight className="h-4 w-4" /> Issue Book</>}
            </Button>
          </form>
        </Panel>

        <Panel
          icon={<Undo2 className="h-5 w-5" />}
          title="Return a Book"
          description="Mark a borrowed book as returned."
          tone="success"
        >
          <form onSubmit={onReturn} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="returnId">Book ID</Label>
              <Input id="returnId" value={returnId} onChange={(e) => setReturnId(e.target.value.toUpperCase())} placeholder="B-XXXXX" className="font-mono" />
              <p className="text-xs text-muted-foreground">Or pick from currently issued:</p>
              <div className="flex flex-wrap gap-1.5">
                {books.filter((b) => b.available_copies < b.copies).map((b) => (
                  <button
                    type="button"
                    key={b.id}
                    onClick={() => setReturnId(b.id)}
                    className="rounded-full border border-border bg-muted/40 px-2.5 py-1 text-xs hover:bg-accent transition-colors"
                  >
                    <BookMarked className="mr-1 inline h-3 w-3" /> {b.title}
                  </button>
                ))}
              </div>
            </div>
            <Button type="submit" variant="secondary" className="w-full" disabled={loading === "return" || !returnId}>
              {loading === "return" ? <Spinner /> : <><Undo2 className="h-4 w-4" /> Return Book</>}
            </Button>
          </form>
        </Panel>
      </div>
    </Layout>
  );
}

function Spinner() {
  return <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />;
}

function Panel({ icon, title, description, tone, children }: {
  icon: React.ReactNode; title: string; description: string;
  tone: "primary" | "success"; children: React.ReactNode;
}) {
  const grad = tone === "primary"
    ? "from-primary to-primary-glow"
    : "from-[oklch(0.65_0.18_155)] to-[oklch(0.75_0.16_175)]";
  return (
    <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-6">
      <div className={`absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br ${grad} opacity-15`} />
      <div className="relative">
        <div className="mb-4 flex items-center gap-3">
          <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${grad} text-white`}>
            {icon}
          </div>
          <div>
            <h2 className="font-semibold">{title}</h2>
            <p className="text-xs text-muted-foreground">{description}</p>
          </div>
        </div>
        {children}
      </div>
    </div>
  );
}