import Link from "next/link";
import AdminLoginForm from "@/components/admin-login-form";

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
          Entre com suas credenciais administrativas para acessar o painel da Viplan.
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
            <strong className="text-sm text-[#102b43]">Acesso protegido</strong>
          </div>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            Somente contas autorizadas pela administração poderão acessar o painel.
          </p>
        </div>
        <AdminLoginForm />
        <Link className="mt-7 inline-flex text-sm font-bold text-[#075b91] transition-colors hover:text-[#20b8d2]" href="/">
          <span aria-hidden="true" className="mr-2">←</span>
          Voltar ao site
        </Link>
      </div>
    </section>
  );
}
