import React, { useMemo, useState } from "react";

/**
 * Landing Page do EstudaGO (React + Tailwind classes)
 * - Você pode colar este componente em qualquer projeto React/Next.
 * - Ajuste links (Google Play / App Store) e textos.
 */
export default function LandingPageEstudaGO() {
  const [openFaq, setOpenFaq] = useState(0);

  const faqs = useMemo(
    () => [
      {
        q: "O que é o EstudaGO?",
        a: "O EstudaGO é um app de preparação para concursos com foco em prática inteligente: treino por tópicos, modo simulado/prova com cronômetro e relatórios para você evoluir com clareza.",
      },
      {
        q: "Tem período de teste?",
        a: "Sim. Você pode testar por 7 dias. Se não for para você, cancele antes do fim do trial.",
      },
      {
        q: "Quanto custa?",
        a: "R$ 23,90/mês (com 7 dias de teste). Você pode cancelar a qualquer momento nas configurações da loja.",
      },
      {
        q: "Funciona offline?",
        a: "Uma parte do conteúdo pode ser usada offline (dependendo do que estiver baixado no app). Em geral, para atualizar questões, estatísticas e sincronizar progresso, é necessário internet.",
      },
      {
        q: "Quais concursos/bancas tem?",
        a: "O foco é cobrir as principais bancas e concursos do Brasil. Você escolhe seu objetivo no app e estuda por temas e questões. (Nesta LP, descreva seu recorte real: INSS, PF/PRF, Tribunais, etc.)",
      },
    ],
    []
  );

  return (
    <div className="min-h-screen bg-white text-zinc-900">
      {/* Top bar */}
      <header className="sticky top-0 z-50 border-b border-zinc-200/70 bg-white/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            {/* Logo placeholder */}
            <div className="h-9 w-9 rounded-xl bg-zinc-900" aria-hidden />
            <div className="leading-tight">
              <div className="text-sm font-semibold tracking-tight">
                Estuda<span className="text-emerald-600">GO</span>
              </div>
              <div className="text-[11px] text-zinc-500">Concurso • Treino • Simulado</div>
            </div>
          </div>

          <nav className="hidden items-center gap-6 text-sm text-zinc-600 md:flex">
            <a className="hover:text-zinc-900" href="#features">
              Recursos
            </a>
            <a className="hover:text-zinc-900" href="#como-funciona">
              Como funciona
            </a>
            <a className="hover:text-zinc-900" href="#preco">
              Preço
            </a>
            <a className="hover:text-zinc-900" href="#faq">
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#cta"
              className="hidden rounded-xl border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-50 md:inline-flex"
            >
              Ver demo
            </a>
            <a
              href="#cta"
              className="inline-flex rounded-xl bg-zinc-900 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-zinc-800"
            >
              Baixar o app
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 opacity-60">
          <div className="absolute -top-24 right-[-120px] h-80 w-80 rounded-full bg-emerald-200 blur-3xl" />
          <div className="absolute -bottom-24 left-[-120px] h-80 w-80 rounded-full bg-sky-200 blur-3xl" />
        </div>

        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-2 md:py-20">
          <div className="relative">
            <p className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/70 px-3 py-1 text-xs font-medium text-zinc-700">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              7 dias grátis • R$ 23,90/mês
            </p>

            <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
              Estude para concursos com <span className="text-emerald-600">ritmo</span>,
              <br className="hidden md:block" />
              <span className="text-zinc-900">clareza</span> e <span className="text-zinc-900">métrica</span>.
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-600 md:text-lg">
              Treine por tópicos, faça simulados inéditos no modo prova (com cronômetro) e acompanhe
              estatísticas que mostram exatamente seus pontos fortes e fracos — para evoluir mais rápido.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href="#cta"
                className="inline-flex items-center justify-center rounded-xl bg-zinc-900 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-zinc-800"
              >
                Começar agora
              </a>
              <a
                href="#features"
                className="inline-flex items-center justify-center rounded-xl border border-zinc-300 bg-white px-5 py-3 text-sm font-semibold text-zinc-900 hover:bg-zinc-50"
              >
                Ver recursos
              </a>
            </div>

            <div className="mt-7 grid grid-cols-3 gap-3 text-center">
              <div className="rounded-2xl border border-zinc-200 bg-white/70 p-3">
                <div className="text-lg font-semibold">Modo Prova</div>
                <div className="text-xs text-zinc-600">cronômetro + blocos</div>
              </div>
              <div className="rounded-2xl border border-zinc-200 bg-white/70 p-3">
                <div className="text-lg font-semibold">Relatórios</div>
                <div className="text-xs text-zinc-600">forças e fraquezas</div>
              </div>
              <div className="rounded-2xl border border-zinc-200 bg-white/70 p-3">
                <div className="text-lg font-semibold">Evolução</div>
                <div className="text-xs text-zinc-600">linha do tempo</div>
              </div>
            </div>
          </div>

          {/* Mockup */}
          <div className="relative">
            <div className="rounded-3xl border border-zinc-200 bg-white shadow-sm">
              <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-4">
                <div className="text-sm font-semibold">Preview do app</div>
                <div className="text-xs text-zinc-500">(substitua por screenshots reais)</div>
              </div>

              <div className="p-5">
                <div className="grid gap-4">
                  <div className="rounded-2xl border border-zinc-200 p-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="text-sm font-semibold">Treino • Português</div>
                        <div className="mt-1 text-xs text-zinc-500">Concordância • Regência • Crase</div>
                      </div>
                      <span className="rounded-full bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-700">
                        + foco
                      </span>
                    </div>
                    <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-zinc-100">
                      <div className="h-full w-[62%] rounded-full bg-emerald-600" />
                    </div>
                    <div className="mt-2 flex items-center justify-between text-xs text-zinc-500">
                      <span>Desempenho</span>
                      <span>62%</span>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-zinc-200 p-4">
                    <div className="flex items-center justify-between">
                      <div className="text-sm font-semibold">Simulado inédito</div>
                      <span className="rounded-full bg-zinc-900 px-2 py-1 text-xs font-semibold text-white">
                        modo prova
                      </span>
                    </div>
                    <div className="mt-2 grid grid-cols-3 gap-2 text-center">
                      <div className="rounded-xl bg-zinc-50 p-2">
                        <div className="text-xs text-zinc-500">Questões</div>
                        <div className="text-sm font-semibold">40</div>
                      </div>
                      <div className="rounded-xl bg-zinc-50 p-2">
                        <div className="text-xs text-zinc-500">Tempo</div>
                        <div className="text-sm font-semibold">60 min</div>
                      </div>
                      <div className="rounded-xl bg-zinc-50 p-2">
                        <div className="text-xs text-zinc-500">Blocos</div>
                        <div className="text-sm font-semibold">4</div>
                      </div>
                    </div>
                    <button className="mt-3 w-full rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700">
                      Iniciar agora
                    </button>
                  </div>

                  <div className="rounded-2xl border border-zinc-200 p-4">
                    <div className="text-sm font-semibold">Relatório rápido</div>
                    <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
                      <div className="rounded-xl bg-zinc-50 p-3">
                        <div className="text-zinc-500">Ponto forte</div>
                        <div className="mt-1 font-semibold">Interpretação</div>
                      </div>
                      <div className="rounded-xl bg-zinc-50 p-3">
                        <div className="text-zinc-500">Ponto fraco</div>
                        <div className="mt-1 font-semibold">Crase</div>
                      </div>
                    </div>
                    <div className="mt-3 text-xs text-zinc-500">
                      Dica: 15 min/dia em “Crase” por 7 dias costuma aumentar sua taxa de acerto.
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-zinc-200 bg-white p-4">
                <div className="text-xs text-zinc-500">Compatível</div>
                <div className="mt-1 text-sm font-semibold">iOS e Android</div>
              </div>
              <div className="rounded-2xl border border-zinc-200 bg-white p-4">
                <div className="text-xs text-zinc-500">Foco</div>
                <div className="mt-1 text-sm font-semibold">Questões + Simulados</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-6xl px-4 py-14 md:py-20">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight">Recursos que viram resultado</h2>
          <p className="mt-3 text-zinc-600">
            O que diferencia o EstudaGO: modo simulado/prova de verdade + estatísticas úteis (não só “números bonitos”).
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            {
              title: "Modo Simulado / Modo Prova",
              desc: "Cronômetro, desempenho por bloco e simulados inéditos (quando disponíveis).",
              tag: "Alta conversão",
            },
            {
              title: "Estatísticas e relatórios",
              desc: "Pontos fortes e fracos por matéria/tópico + evolução ao longo do tempo.",
              tag: "Clareza",
            },
            {
              title: "Treino por tópicos",
              desc: "Escolha o que treinar agora, sem se perder em listas gigantes.",
              tag: "Foco",
            },
            {
              title: "Revisão inteligente",
              desc: "Retorne ao que você errou (e ao que quase acertou) com prioridade.",
              tag: "Eficiência",
            },
            {
              title: "Ranking e gamificação",
              desc: "Evolua com metas e motivação, sem perder o objetivo principal: aprovação.",
              tag: "Constância",
            },
            {
              title: "Sincronização e progresso",
              desc: "Seu histórico fica salvo e acompanha sua jornada.",
              tag: "Continuidade",
            },
          ].map((f) => (
            <div key={f.title} className="rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <div className="text-base font-semibold tracking-tight">{f.title}</div>
                <span className="shrink-0 rounded-full bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-700">
                  {f.tag}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="preco" className="mx-auto max-w-6xl px-4 py-14 md:py-20">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight">Preço simples</h2>
          <p className="mt-3 text-zinc-600">Sem pegadinha: teste 7 dias e veja se faz sentido para sua rotina.</p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-3xl border border-zinc-200 bg-white p-7 shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-lg font-semibold">Mensal</div>
                <div className="mt-1 text-sm text-zinc-600">Ideal para começar hoje</div>
              </div>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">7 dias grátis</span>
            </div>

            <div className="mt-6">
              <div className="text-4xl font-semibold tracking-tight">R$ 23,90</div>
              <div className="mt-1 text-sm text-zinc-500">por mês • cancelamento a qualquer momento</div>
            </div>

            <a href="#cta" className="mt-7 inline-flex w-full items-center justify-center rounded-xl bg-zinc-900 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-zinc-800">Assinar agora</a>
            <div className="mt-3 text-center text-xs text-zinc-500">Ajuste este texto com as políticas reais da sua assinatura.</div>
          </div>

          <div className="rounded-3xl border border-zinc-200 bg-zinc-50 p-7">
            <div className="text-lg font-semibold">Páginas legais</div>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600">
              Linke a Política de Privacidade e Termos aqui.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-zinc-900" href="/privacy">Política de Privacidade</a>
              <a className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-zinc-900" href="/terms">Termos</a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className="border-y border-zinc-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 md:py-20">
          <div className="rounded-3xl border border-zinc-200 bg-zinc-900 p-7 text-white shadow-sm md:p-10">
            <div className="grid gap-8 md:grid-cols-2 md:items-center">
              <div>
                <h2 className="text-3xl font-semibold tracking-tight">Pronto para estudar com direção?</h2>
                <p className="mt-3 text-sm leading-relaxed text-white/80">Comece pelo trial de 7 dias. Se fizer sentido, continue.</p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <a href="#" className="inline-flex items-center justify-center rounded-xl bg-white px-5 py-3 text-sm font-semibold text-zinc-900 hover:bg-zinc-100">Google Play</a>
                  <a href="#" className="inline-flex items-center justify-center rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/15">App Store</a>
                </div>
              </div>
              <div className="rounded-2xl bg-white/10 p-6">
                <div className="text-sm font-semibold">Checklist</div>
                <ul className="mt-3 space-y-2 text-sm text-white/80">
                  <li className="flex gap-2"><span className="mt-0.5 h-2 w-2 rounded-full bg-emerald-400" /> Preço visível + trial</li>
                  <li className="flex gap-2"><span className="mt-0.5 h-2 w-2 rounded-full bg-emerald-400" /> Prints reais</li>
                  <li className="flex gap-2"><span className="mt-0.5 h-2 w-2 rounded-full bg-emerald-400" /> Links das lojas</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-6xl px-4 py-14 md:py-20">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight">Dúvidas frequentes</h2>
          <p className="mt-3 text-zinc-600">Respostas curtas para reduzir fricção na compra.</p>
        </div>

        <div className="mt-8 grid gap-3">
          {faqs.map((f, idx) => {
            const open = openFaq === idx;
            return (
              <button
                key={f.q}
                type="button"
                onClick={() => setOpenFaq(open ? -1 : idx)}
                className="w-full rounded-3xl border border-zinc-200 bg-white p-5 text-left shadow-sm"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="text-base font-semibold">{f.q}</div>
                  <span className="text-xl leading-none text-zinc-400">{open ? "–" : "+"}</span>
                </div>
                {open && <p className="mt-3 text-sm leading-relaxed text-zinc-600">{f.a}</p>}
              </button>
            );
          })}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="text-sm">
              <div className="font-semibold">Estuda<span className="text-emerald-600">GO</span></div>
              <div className="mt-1 text-xs text-zinc-500">© {new Date().getFullYear()} • Todos os direitos reservados</div>
            </div>

            <div className="flex flex-wrap gap-4 text-sm text-zinc-600">
              <a href="/privacy" className="hover:text-zinc-900">Política de Privacidade</a>
              <a href="/terms" className="hover:text-zinc-900">Termos</a>
              <a href="#" className="hover:text-zinc-900">Suporte</a>
              <a href="#" className="hover:text-zinc-900">Contato</a>
            </div>
          </div>

          <div className="mt-6 text-xs text-zinc-500">
            Observação: Template v1. Substitua textos genéricos por informações reais do app.
          </div>
        </div>
      </footer>
    </div>
  );
}
