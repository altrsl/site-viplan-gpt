import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Painel administrativo | Viplan",
  description: "Área administrativa do site da Viplan.",
};

const menuItems = [
  { label: "Visão geral", detail: "Resumo do painel", active: true },
  { label: "Conteúdo do site", detail: "Textos e seções", active: false },
  { label: "Imagens", detail: "Fotos e banners", active: false },
  { label: "Biblioteca de mídia", detail: "Arquivos enviados", active: false },
];

export default async function AdminPage() {
  const supabase = await createClient();
  const { data: claimsData } = await supabase.auth.getClaims();
  const userId = claimsData?.claims?.sub;

  if (!userId) redirect("/admin/login");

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
    <section className="admin-dashboard min-h-[760px] bg-[#f3f7f9]">
      <div className="flex min-h-[760px] flex-col md:flex-row">
        <aside className="w-full shrink-0 border-b border-[#e2eaf0] bg-white p-5 md:min-h-[760px] md:w-[270px] md:border-b-0 md:border-r md:p-7">
          <Link href="/" className="inline-flex items-center gap-3" aria-label="Viplan - voltar ao site">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#e9f7fa] text-lg font-black text-[#075b91]">V</span>
            <span className="text-xl font-black tracking-[-.06em] text-[#102b43]">Viplan<span className="text-[#20b8d2]">.</span></span>
          </Link>
          <div className="mt-10">
            <p className="px-3 text-[10px] font-extrabold uppercase tracking-[.18em] text-slate-400">Administração</p>
            <nav aria-label="Menu administrativo" className="mt-3 grid gap-1">
              {menuItems.map((item) => (
                <div
                  key={item.label}
                  aria-current={item.active ? "page" : undefined}
                  aria-disabled={!item.active}
                  className={`flex items-center justify-between rounded-xl px-3 py-3 ${item.active ? "bg-[#eaf6fa] text-[#075b91]" : "text-slate-400"}`}
                  title={item.active ? item.detail : "Disponível em uma próxima etapa"}
                >
                  <span className="text-sm font-bold">{item.label}</span>
                  {!item.active ? <span className="rounded-full bg-slate-100 px-2 py-1 text-[9px] font-bold uppercase tracking-wide text-slate-400">Em breve</span> : null}
                </div>
              ))}
            </nav>
          </div>
          <div className="mt-10 border-t border-slate-100 pt-5">
            <Link href="/" className="flex items-center gap-2 px-3 py-2 text-sm font-semibold text-slate-500 transition hover:text-[#075b91]">
              <span aria-hidden="true">↗</span> Visualizar site
            </Link>
            <form action="/admin/logout" method="post" className="mt-1">
              <button className="w-full rounded-xl px-3 py-2 text-left text-sm font-semibold text-slate-500 transition hover:bg-red-50 hover:text-red-600" type="submit">
                Sair do painel
              </button>
            </form>
          </div>
        </aside>

        <div className="min-w-0 flex-1 px-5 py-8 md:px-10 md:py-10">
          <header className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.16em] text-[#20a9c2]">Viplan – Vidros Temperados</p>
              <h1 className="mt-2 text-3xl font-semibold tracking-[-.055em] text-[#102b43] md:text-4xl">Painel administrativo</h1>
              <p className="mt-2 text-sm text-slate-500">Gerencie as informações e imagens do site em um só lugar.</p>
            </div>
            <span className="rounded-full border border-[#dce9ee] bg-white px-4 py-2 text-xs font-bold text-[#397087]">Acesso autorizado</span>
          </header>

          <div className="mt-9 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <article className="rounded-2xl border border-[#e3ebef] bg-white p-6 shadow-[0_8px_28px_rgba(16,43,67,.035)]">
              <span className="text-xs font-bold uppercase tracking-[.12em] text-slate-400">Próxima ferramenta</span>
              <h2 className="mt-3 text-lg font-bold text-[#102b43]">Conteúdo do site</h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">Editar textos, títulos e informações das páginas sem precisar alterar código.</p>
              <span className="mt-5 inline-flex rounded-full bg-[#f1f5f7] px-3 py-1.5 text-[11px] font-bold text-slate-500">Em desenvolvimento</span>
            </article>
            <article className="rounded-2xl border border-[#e3ebef] bg-white p-6 shadow-[0_8px_28px_rgba(16,43,67,.035)]">
              <span className="text-xs font-bold uppercase tracking-[.12em] text-slate-400">Próxima ferramenta</span>
              <h2 className="mt-3 text-lg font-bold text-[#102b43]">Imagens e arquivos</h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">Enviar fotos, substituir imagens e organizar os arquivos usados no site.</p>
              <span className="mt-5 inline-flex rounded-full bg-[#f1f5f7] px-3 py-1.5 text-[11px] font-bold text-slate-500">Em desenvolvimento</span>
            </article>
            <article className="rounded-2xl border border-[#e3ebef] bg-white p-6 shadow-[0_8px_28px_rgba(16,43,67,.035)]">
              <span className="text-xs font-bold uppercase tracking-[.12em] text-slate-400">Atalho</span>
              <h2 className="mt-3 text-lg font-bold text-[#102b43]">Site publicado</h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">Acesse a versão pública para conferir como as alterações aparecem para os visitantes.</p>
              <Link href="/" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#075b91] hover:text-[#20b8d2]">Abrir site <span aria-hidden="true">↗</span></Link>
            </article>
          </div>

          <div className="mt-6 rounded-2xl border border-[#dcecf0] bg-[#f7fcfd] p-6">
            <h2 className="text-sm font-bold text-[#102b43]">Estrutura inicial do painel</h2>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">
              O acesso e a área restrita estão ativos. As ferramentas de edição serão habilitadas em seguida, começando pelo gerenciamento de imagens e conteúdo do site. Os itens marcados como “Em breve” ainda não executam alterações.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
