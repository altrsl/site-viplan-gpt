import Link from "next/link";

export const metadata = {
  title: "Acesso administrativo",
  description: "Área restrita de administração da Viplan.",
};

export default function AdminLoginPage() {
  return (
    <section className="site-shell flex min-h-[620px] items-center justify-center py-20">
      <div className="w-full max-w-[480px] rounded-[6px_34px_6px_34px] border border-slate-200 bg-white p-8 shadow-[0_24px_70px_rgba(16,43,67,.09)] sm:p-11">
        <span className="eyebrow">Área restrita</span>
        <h1 className="mt-6 text-4xl font-semibold tracking-[-.06em] text-[#102b43]">
          Acesso do administrador
        </h1>
        <p className="mt-4 text-sm leading-7 text-slate-500">
          Esta área é exclusiva para a administração do site da Viplan.
          Entre com suas credenciais administrativas para continuar.
        </p>

        <div className="mt-8 rounded-2xl border border-[#d9edf1] bg-[#f3fafb] p-5">
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-[#075b91] shadow-sm" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="1.7">
                <rect x="5" y="10" width="14" height="10" rx="2" />
                <path d="M8 10V7a4 4 0 1 1 8 0v3" />
                <path d="M12 14v2" />
              </svg>
            </span>
            <strong className="text-sm text-[#102b43]">Autenticação em preparação</strong>
          </div>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            A conexão segura com o Supabase será configurada na próxima etapa.
            Até lá, o formulário de acesso permanece desativado.
          </p>
        </div>

        <form className="mt-8 space-y-5" aria-label="Formulário de acesso administrativo">
          <label className="block text-sm font-semibold text-[#29465d]">
            E-mail administrativo
            <input
              autoComplete="username"
              className="mt-2 block w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-400"
              disabled
              placeholder="admin@viplan.com.br"
              type="email"
            />
          </label>
          <label className="block text-sm font-semibold text-[#29465d]">
            Senha
            <input
              autoComplete="current-password"
              className="mt-2 block w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-400"
              disabled
              placeholder="••••••••••••"
              type="password"
            />
          </label>
          <button
            className="flex min-h-[52px] w-full cursor-not-allowed items-center justify-center rounded-full bg-slate-300 px-6 text-sm font-bold text-white"
            disabled
            type="button"
          >
            Entrar no painel
          </button>
        </form>

        <Link className="mt-7 inline-flex text-sm font-bold text-[#075b91] transition-colors hover:text-[#20b8d2]" href="/">
          <span aria-hidden="true" className="mr-2">←</span>
          Voltar ao site
        </Link>
      </div>
    </section>
  );
}
