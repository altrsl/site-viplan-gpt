import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Painel administrativo | Viplan",
  description: "Central de gestão do site da Viplan.",
};

const navigationGroups = [
  {
    title: "Principal",
    items: [{ label: "Visão geral", icon: "⌂", active: true }],
  },
  {
    title: "Gestão do site",
    items: [
      { label: "Conteúdo e páginas", icon: "▤", active: false },
      { label: "Imagens e arquivos", icon: "▧", active: false },
      { label: "SEO", icon: "⌕", active: false },
      { label: "Formulários e contatos", icon: "✉", active: false },
    ],
  },
  {
    title: "Desempenho",
    items: [
      { label: "Tráfego e audiência", icon: "◷", active: false },
      { label: "Relatórios", icon: "▥", active: false },
    ],
  },
  {
    title: "Sistema",
    items: [{ label: "Configurações", icon: "⚙", active: false }],
  },
];

const metrics = [
  { label: "Visitantes", helper: "Pessoas que acessaram o site", icon: "◉" },
  { label: "Visualizações de página", helper: "Páginas visualizadas no período", icon: "▤" },
  { label: "Taxa de engajamento", helper: "Interação dos visitantes", icon: "⌁" },
  { label: "Tempo médio", helper: "Duração média das visitas", icon: "◷" },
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
    <section className="admin-dashboard">
      <aside className="admin-sidebar">
        <Link href="/" className="admin-brand" aria-label="Viplan - voltar ao site">
          <span className="admin-brand__symbol">V</span>
          <span className="admin-brand__name">Viplan<span>.</span></span>
        </Link>

        <div className="admin-sidebar__label">Painel de controle</div>
        <nav aria-label="Menu administrativo" className="admin-nav">
          {navigationGroups.map((group) => (
            <div className="admin-nav__group" key={group.title}>
              <p className="admin-nav__heading">{group.title}</p>
              {group.items.map((item) => (
                <div
                  aria-current={item.active ? "page" : undefined}
                  aria-disabled={!item.active}
                  className={item.active ? "admin-nav__item is-active" : "admin-nav__item is-disabled"}
                  key={item.label}
                  title={item.active ? "Página atual" : "Módulo previsto para uma próxima etapa"}
                >
                  <span className="admin-nav__icon" aria-hidden="true">{item.icon}</span>
                  <span>{item.label}</span>
                  {!item.active ? <span className="admin-nav__soon">Em breve</span> : null}
                </div>
              ))}
            </div>
          ))}
        </nav>

        <div className="admin-sidebar__bottom">
          <Link href="/" className="admin-sidebar__link">
            <span aria-hidden="true">↗</span> Visualizar site
          </Link>
          <form action="/admin/logout" method="post">
            <button className="admin-sidebar__logout" type="submit">
              <span aria-hidden="true">⇥</span> Sair do painel
            </button>
          </form>
          <div className="admin-sidebar__version">VIPLAN · ÁREA ADMINISTRATIVA</div>
        </div>
      </aside>

      <div className="admin-main">
        <header className="admin-topbar">
          <div className="admin-breadcrumb">Administração <span>/</span> Visão geral</div>
          <div className="admin-topbar__right">
            <span className="admin-access"><i /> Acesso autorizado</span>
            <span className="admin-avatar" aria-label="Administrador">A</span>
          </div>
        </header>

        <div className="admin-content">
          <div className="admin-page-heading">
            <div>
              <p className="admin-kicker">VIPLAN – VIDROS TEMPERADOS</p>
              <h1>Visão geral</h1>
              <p>Acompanhe o desempenho e gerencie a presença digital da Viplan.</p>
            </div>
            <Link className="admin-view-site" href="/">Abrir site publicado <span aria-hidden="true">↗</span></Link>
          </div>

          <section className="admin-section" aria-labelledby="analytics-title">
            <div className="admin-section__heading">
              <div>
                <h2 id="analytics-title">Desempenho do site</h2>
                <p>Indicadores de audiência e comportamento dos visitantes.</p>
              </div>
              <span className="admin-period">Últimos 30 dias</span>
            </div>

            <div className="admin-metrics">
              {metrics.map((metric) => (
                <article className="admin-metric" key={metric.label}>
                  <div className="admin-metric__top">
                    <span>{metric.label}</span>
                    <span className="admin-metric__icon" aria-hidden="true">{metric.icon}</span>
                  </div>
                  <div className="admin-metric__value">—</div>
                  <div className="admin-metric__footer">
                    <span className="admin-status-dot" />
                    Aguardando integração
                  </div>
                  <p>{metric.helper}</p>
                </article>
              ))}
            </div>

            <div className="admin-analytics-grid">
              <article className="admin-panel admin-chart-panel">
                <div className="admin-panel__heading">
                  <div>
                    <h3>Acessos ao longo do tempo</h3>
                    <p>Visão diária de visitantes e visualizações.</p>
                  </div>
                  <span className="admin-panel__tag">Google Analytics</span>
                </div>
                <div className="admin-chart-empty">
                  <div className="admin-chart-empty__symbol" aria-hidden="true">⌁</div>
                  <strong>Dados de audiência ainda não conectados</strong>
                  <p>Conectaremos o Google Analytics para exibir os acessos reais, sem estimativas ou números fictícios.</p>
                </div>
              </article>

              <article className="admin-panel admin-insights-panel">
                <div className="admin-panel__heading">
                  <div>
                    <h3>Origem dos visitantes</h3>
                    <p>De onde vem o público do site.</p>
                  </div>
                </div>
                <div className="admin-source-empty">
                  <span className="admin-source-empty__ring" aria-hidden="true">◎</span>
                  <strong>Aguardando dados</strong>
                  <p>As fontes de acesso aparecerão aqui após a integração de analytics.</p>
                </div>
              </article>
            </div>
          </section>

          <section className="admin-section admin-management" aria-labelledby="management-title">
            <div className="admin-section__heading">
              <div>
                <h2 id="management-title">Gestão do site</h2>
                <p>Ferramentas administrativas previstas para as próximas entregas.</p>
              </div>
            </div>
            <div className="admin-tools-grid">
              <article className="admin-tool-card">
                <span className="admin-tool-card__icon">▤</span>
                <div><h3>Conteúdo e páginas</h3><p>Atualizar textos, títulos e informações institucionais.</p></div>
                <span className="admin-tool-card__state">Em desenvolvimento</span>
              </article>
              <article className="admin-tool-card">
                <span className="admin-tool-card__icon">▧</span>
                <div><h3>Imagens e arquivos</h3><p>Enviar, substituir e organizar fotos e materiais do site.</p></div>
                <span className="admin-tool-card__state">Em desenvolvimento</span>
              </article>
              <article className="admin-tool-card">
                <span className="admin-tool-card__icon">⌕</span>
                <div><h3>SEO e visibilidade</h3><p>Gerenciar títulos, descrições e informações para buscadores.</p></div>
                <span className="admin-tool-card__state">Planejado</span>
              </article>
              <article className="admin-tool-card">
                <span className="admin-tool-card__icon">✉</span>
                <div><h3>Formulários e contatos</h3><p>Acompanhar mensagens e solicitações enviadas pelo site.</p></div>
                <span className="admin-tool-card__state">Planejado</span>
              </article>
            </div>
          </section>

          <footer className="admin-content-footer">
            <span>Viplan – Vidros Temperados</span>
            <span>Painel administrativo · Acesso restrito</span>
          </footer>
        </div>
      </div>
    </section>
  );
}
