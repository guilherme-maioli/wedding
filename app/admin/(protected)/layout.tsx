import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { createServerComponentClient } from "@supabase/auth-helpers-nextjs";
import Link from "next/link";

export const metadata = {
  title: "Admin — Jessica & Guilherme",
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = createServerComponentClient({ cookies });
  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (!session) {
    redirect("/admin/login");
  }

  return (
    <div className="min-h-screen bg-stone-50 font-sans">
      <header className="bg-white border-b border-stone-100 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <span className="font-serif text-lg text-stone-700">J & G · Admin</span>
          <nav className="hidden md:flex gap-4">
            <Link href="/admin" className="text-xs tracking-widest uppercase text-stone-400 hover:text-brand">
              Dashboard
            </Link>
            <Link href="/admin/presentes" className="text-xs tracking-widest uppercase text-stone-400 hover:text-brand">
              Presentes
            </Link>
            <Link href="/admin/contribuicoes" className="text-xs tracking-widest uppercase text-stone-400 hover:text-brand">
              Contribuições
            </Link>
            <Link href="/admin/convidados" className="text-xs tracking-widest uppercase text-stone-400 hover:text-brand">
              Convidados
            </Link>
          </nav>
        </div>
        <form action="/api/auth/signout" method="POST">
          <button className="text-xs tracking-widest uppercase text-stone-400 hover:text-red-400">
            Sair
          </button>
        </form>
      </header>
      <main className="p-6 max-w-6xl mx-auto">{children}</main>
    </div>
  );
}
