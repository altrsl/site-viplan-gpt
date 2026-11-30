import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Painel administrativo | Viplan",
  description: "Área administrativa do site da Viplan.",
};

export default async function AdminPage() {
  const supabase = await createClient();
  const { data: claimsData } = await supabase.auth.getClaims();
  const userId = claimsData?.claims?.sub;

  if (!userId) {
    redirect("/admin/login");
  }

  const { data: adminRecord, error } = await supabase
    .from("admin_users")
    .select("user_id")
    .eq("user_id", userId)
    .maybeSingle();

  if (error || !adminRecord) {
    return (
      <section className="site-shell flex min-h-[620px] items-center justify-center py-20">
        <div className="w-full max-w-[560px] rounded-[6px_34px_6px_34px] border border-slate-200 bg-white p-8 shadow-[0_24px_70px_rgba(16,43,67,.09)] sm:p-11">
          <span className="eyebrow">Acesso restrito</span>
          <h1 className="mt-6 text-3xl font-semibold tracking-[-.05em] text-[#102b43]">
            Esta conta não é administradora
          </h1>
          <p className="mt-4 text-sm leading-7 text-slate-500">
            A conta está autenticada, mas não possui autorização para acessar a administração do site.
          </p>
          <form action="/admin/logout" method="post" className="mt-7">
            <button className="rounded-full bg-[#075b91] px-6 py-3 text-sm font-bold text-white" type="submit">
              Sair
            </button>
          </form>
        </div>
      </section>
    );
  }

  return (
    <section className="site-shell min-h-[620px] py-16">
      <div className="rounded-[6px_34px_6px_34px] border border-slate-200 bg-white p-8 shadow-[0_24px_70px_rgba(16,43,67,.07)] sm:p-11">
        <span className="eyebrow">Viplan – Vidros Temperados</span>
        <h1 className="mt-5 text-4xl font-semibold tracking-[-.06em] text-[#102b43]">
          Painel administrativo
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-500">
          Acesso autorizado. A estrutura de gerenciamento de textos e imagens será desenvolvida na próxima etapa.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link className="rounded-full bg-[#075b91] px-6 py-3 text-sm font-bold text-white" href="/">
            Visualizar site
          </Link>
          <form action="/admin/logout" method="post">
            <button className="rounded-full border border-slate-200 px-6 py-3 text-sm font-bold text-[#29465d]" type="submit">
              Sair do painel
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
