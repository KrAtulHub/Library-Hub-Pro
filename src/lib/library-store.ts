import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Book = {
  id: string;
  title: string;
  author: string;
  copies: number;
  available_copies: number;
  added_on: string;
};

export type Member = {
  id: string;
  name: string;
  email: string;
  joined_on: string;
};

function genId(prefix: string) {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let s = "";
  for (let i = 0; i < 5; i++) s += chars[Math.floor(Math.random() * chars.length)];
  return `${prefix}-${s}`;
}

type State = {
  books: Book[];
  members: Member[];
  addBook: (b: Omit<Book, "id" | "available_copies" | "added_on">) => Book;
  addMember: (m: Omit<Member, "id" | "joined_on">) => Member;
  issueBook: (bookId: string, memberId: string) => { ok: boolean; message: string };
  returnBook: (bookId: string) => { ok: boolean; message: string };
  deleteBook: (id: string) => void;
  deleteMember: (id: string) => void;
};

const seedBooks: Book[] = [
  { id: "B-VWN6P", title: "Breaking Bad", author: "Atul Kr Prasad", copies: 10, available_copies: 8, added_on: "2026-05-10 18:11:33" },
  { id: "B-USJQ2", title: "Breaking Good", author: "KUNAL", copies: 2, available_copies: 2, added_on: "2026-05-10 18:24:25" },
  { id: "B-A8K2L", title: "The Pragmatic Programmer", author: "Andy Hunt", copies: 5, available_copies: 3, added_on: "2026-04-12 10:00:00" },
  { id: "B-M3N7Q", title: "Clean Code", author: "Robert C. Martin", copies: 7, available_copies: 7, added_on: "2026-03-22 14:30:00" },
  { id: "B-X9P4R", title: "Atomic Habits", author: "James Clear", copies: 4, available_copies: 0, added_on: "2026-02-05 09:15:00" },
];

const seedMembers: Member[] = [
  { id: "M-1UFHD", name: "Kunal", email: "kunal@example.com", joined_on: "2026-05-10 18:22:21" },
  { id: "M-7TYHQ", name: "Aditi Sharma", email: "aditi@example.com", joined_on: "2026-04-18 11:00:00" },
  { id: "M-9KMVB", name: "Rahul Verma", email: "rahul@example.com", joined_on: "2026-03-09 16:45:00" },
];

export const useLibrary = create<State>()(
  persist(
    (set, get) => ({
      books: seedBooks,
      members: seedMembers,
      addBook: (b) => {
        const book: Book = {
          id: genId("B"),
          ...b,
          available_copies: b.copies,
          added_on: new Date().toISOString().replace("T", " ").slice(0, 19),
        };
        set({ books: [book, ...get().books] });
        return book;
      },
      addMember: (m) => {
        const member: Member = {
          id: genId("M"),
          ...m,
          joined_on: new Date().toISOString().replace("T", " ").slice(0, 19),
        };
        set({ members: [member, ...get().members] });
        return member;
      },
      issueBook: (bookId, memberId) => {
        const book = get().books.find((b) => b.id === bookId);
        const member = get().members.find((m) => m.id === memberId);
        if (!book) return { ok: false, message: "Book not found" };
        if (!member) return { ok: false, message: "Member not found" };
        if (book.available_copies <= 0) return { ok: false, message: "No copies available" };
        set({
          books: get().books.map((b) =>
            b.id === bookId ? { ...b, available_copies: b.available_copies - 1 } : b,
          ),
        });
        return { ok: true, message: `"${book.title}" issued to ${member.name}` };
      },
      returnBook: (bookId) => {
        const book = get().books.find((b) => b.id === bookId);
        if (!book) return { ok: false, message: "Book not found" };
        if (book.available_copies >= book.copies)
          return { ok: false, message: "All copies already returned" };
        set({
          books: get().books.map((b) =>
            b.id === bookId ? { ...b, available_copies: b.available_copies + 1 } : b,
          ),
        });
        return { ok: true, message: `"${book.title}" returned successfully` };
      },
      deleteBook: (id) => set({ books: get().books.filter((b) => b.id !== id) }),
      deleteMember: (id) => set({ members: get().members.filter((m) => m.id !== id) }),
    }),
    { name: "library-store" },
  ),
);

export const stats = (books: Book[], members: Member[]) => {
  const totalBooks = books.reduce((s, b) => s + b.copies, 0);
  const available = books.reduce((s, b) => s + b.available_copies, 0);
  const issued = totalBooks - available;
  return { totalBooks, available, issued, totalMembers: members.length };
};