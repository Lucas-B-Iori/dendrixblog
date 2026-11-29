import type { Metadata, Viewport } from "next";
import { CookieConsentBanner } from "@/components/consent/CookieConsent";
import { AgendaEmbed, CtaToAgenda, LandingTracking } from "@/components/landing/LandingClient";

/**
 * Landing de campanha (Meta Ads, Fase 0) — 1 objetivo: agendar a reunião de diagnóstico.
 * Sem menu e sem rodapé de links (só privacidade e termos). Fora do sitemap e com noindex.
 * Regras de copy: skill dendrix-ads-politica (sem números de ganho, sem "100%", sem
 * promessa de tempo/resultado, sem escassez, sem preço, sem depoimento).
 */

// Duração e nome conferidos na página pública da agenda em 29/11/2026:
// "Reunião Diagnostico", 30 min, Google Meet, com Lucas Iori.
// Se o evento mudar (ex.: para 15 min), trocar aqui.
const MEETING_MINUTES = 30;
const MEETING_NAME = "reunião de diagnóstico";

export const metadata: Metadata = {
  title: "Conheça o Mike | Dendrix",
  description:
    "O Mike lê a publicação e o PDF, aponta o que conferir e prepara o rascunho. Quem confere e decide é você.",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://dendrixcrm.com.br/mike/" },
};

export const viewport: Viewport = {
  themeColor: "#FBFBFA",
};

const DEMO_LABEL = "Demonstração – dados fictícios";

const PROOFS = [
  {
    src: "/images/mike/mike-le-pdf.webp",
    width: 710,
    height: 545,
    title: "Lê o PDF",
    text: "Você envia o PDF e pergunta do seu jeito. O Mike lê e responde apontando as cláusulas de onde tirou cada ponto.",
    alt: "Tela do Mike respondendo sobre os riscos de um contrato em PDF, citando as cláusulas 7ª e 8ª.",
  },
  {
    src: "/images/mike/mike-aponta.webp",
    width: 1020,
    height: 292,
    title: "Aponta o que conferir",
    text: "Chegou uma publicação: o Mike sugere a peça e separa os prazos que esperam a sua conferência. Nenhum prazo vale antes de você confirmar.",
    alt: "Cartão 'Mike sugere' com a sugestão de preparar uma manifestação e o aviso de três prazos esperando conferência.",
  },
  {
    src: "/images/mike/mike-rascunho.webp",
    width: 755,
    height: 362,
    title: "Prepara o rascunho",
    text: "O rascunho chega marcado “a conferir”. Nada é enviado nem protocolado. Antes de usar, você confere prazo, partes, valores e citações.",
    alt: "Rascunho do Mike para uma manifestação, marcado 'a conferir', com processo, publicação, prazo provável e peça sugerida.",
  },
];

const STEPS = [
  {
    title: "Você escolhe o horário",
    text: "Na agenda logo abaixo. O convite com o link do Google Meet chega no seu e-mail.",
  },
  {
    title: `${MEETING_MINUTES} minutos, tela compartilhada`,
    text: "Traga uma publicação ou um PDF de um caso seu, ou use o caso modelo, com dados fictícios. Se trouxer um caso real, mostre só o que você pode compartilhar.",
  },
  {
    title: "Quem atende é o Lucas Iori, do Dendrix",
    text: "Você vê o Mike trabalhando no caso e tira as suas dúvidas. Contratar ou não é decisão sua, depois.",
  },
];

const OBJECTIONS = [
  {
    q: "A IA substitui o advogado?",
    a: "Não. O Mike lê, organiza e prepara um rascunho. A análise, a revisão e a assinatura são suas. Tudo o que ele prepara vem marcado para conferência, e ele não protocola nem envia nada sozinho.",
  },
  {
    q: "É seguro? E a LGPD?",
    a: "Os dados ficam em servidores no Brasil (São Paulo), separados por escritório, com registro de quem acessou o quê. Dados pessoais como e-mail e telefone são protegidos antes de ir para a IA, e o conteúdo dos seus casos não é usado para treinar modelos de IA. Na reunião, se preferir, use só o caso modelo.",
  },
  {
    q: "Preciso instalar alguma coisa?",
    a: "Não. O Dendrix funciona no navegador, no computador ou no celular. Se quiser, dá para instalá-lo como aplicativo pelo próprio navegador.",
  },
];

export default function MikeLandingPage() {
  return (
    <div
      className="min-h-screen bg-[#FBFBFA] text-[#0F172A] font-sans"
      style={{ colorScheme: "light" }}
    >
      <LandingTracking proofsId="provas" />

      {/* Topo: só a marca, sem link e sem menu */}
      <header className="mx-auto flex max-w-5xl items-center gap-2.5 px-4 pt-5 sm:px-6">
        <img src="/icon-96x96.png" alt="" width={28} height={28} className="h-7 w-7 rounded-lg" />
        <span className="font-serif text-xl font-medium tracking-tight">Dendrix</span>
      </header>

      <main>
        {/* (a) Mesma ideia dos anúncios */}
        <section className="mx-auto max-w-3xl px-4 pb-12 pt-10 sm:px-6 sm:pt-16">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F2B48]">
            Para quem advoga sozinho
          </p>
          <h1 className="mt-3 font-serif text-[2rem] leading-[1.15] font-medium sm:text-5xl">
            A publicação chegou, o PDF é longo e quem lê tudo é você.
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-[#334155] sm:text-xl">
            O Mike é o assistente de IA do Dendrix.{" "}
            <strong className="font-semibold text-[#0F172A]">
              O Mike lê, aponta o que conferir e prepara o rascunho.
            </strong>
          </p>
          <p className="mt-6 border-l-2 border-[#0F2B48] pl-4 font-serif text-xl italic text-[#0F172A] sm:text-2xl">
            O Mike prepara. Quem confere e decide é você.
          </p>
          <div className="mt-8">
            <CtaToAgenda className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-[#0F2B48] px-6 text-base font-semibold text-white shadow-sm transition-colors hover:bg-[#0A1C30] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2B48] focus-visible:ring-offset-2 sm:w-auto">
              Escolher um horário
            </CtaToAgenda>
            <p className="mt-3 text-sm text-[#475569]">
              {MEETING_MINUTES} minutos pelo Google Meet. Traga um caso seu ou use o caso modelo.
            </p>
          </div>
        </section>

        {/* (b) 3 provas: telas reais do tenant de demonstração */}
        <section id="provas" className="border-y border-[#E5E7EB] bg-white">
          <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
            <h2 className="font-serif text-2xl font-medium sm:text-3xl">Três telas do Mike, como estão hoje no Dendrix</h2>
            <div className="mt-8 space-y-10">
              {PROOFS.map((proof, i) => (
                <figure key={proof.src} className="grid gap-4 md:grid-cols-[1fr_1.4fr] md:items-start md:gap-8">
                  <figcaption>
                    <p className="font-mono text-xs text-[#64748B]">{String(i + 1).padStart(2, "0")}</p>
                    <h3 className="mt-1 text-lg font-semibold">{proof.title}</h3>
                    <p className="mt-2 leading-relaxed text-[#334155]">{proof.text}</p>
                  </figcaption>
                  <div className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#FBFBFA] shadow-[0_1px_3px_rgba(15,23,42,0.06)]">
                    <p className="border-b border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-[11px] font-medium text-[#475569]">
                      {DEMO_LABEL}
                    </p>
                    <img
                      src={proof.src}
                      width={proof.width}
                      height={proof.height}
                      alt={proof.alt}
                      loading="lazy"
                      decoding="async"
                      className="block h-auto w-full"
                    />
                  </div>
                </figure>
              ))}
            </div>
            <p className="mt-10 text-center font-serif text-xl italic">O Mike prepara. Quem confere e decide é você.</p>
          </div>
        </section>

        {/* (c) O que acontece depois */}
        <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
          <h2 className="font-serif text-2xl font-medium sm:text-3xl">O que acontece depois que você agenda</h2>
          <ol className="mt-6 space-y-5">
            {STEPS.map((step, i) => (
              <li key={step.title} className="flex gap-4">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0F2B48] text-sm font-semibold text-white">
                  {i + 1}
                </span>
                <div>
                  <p className="font-semibold">{step.title}</p>
                  <p className="mt-1 leading-relaxed text-[#334155]">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* (d) 3 objeções */}
        <section className="border-t border-[#E5E7EB] bg-white">
          <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
            <h2 className="font-serif text-2xl font-medium sm:text-3xl">Três perguntas antes de agendar</h2>
            <dl className="mt-6 space-y-6">
              {OBJECTIONS.map((item) => (
                <div key={item.q}>
                  <dt className="font-semibold">{item.q}</dt>
                  <dd className="mt-1.5 leading-relaxed text-[#334155]">{item.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* (e) Agenda Cal.com com script oficial */}
        <section id="agenda" className="scroll-mt-4 border-t border-[#E5E7EB]">
          <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
            <h2 className="font-serif text-2xl font-medium sm:text-3xl">Escolha um horário</h2>
            <p className="mt-2 text-[#334155]">
              {MEETING_NAME.charAt(0).toUpperCase() + MEETING_NAME.slice(1)} · {MEETING_MINUTES} min · Google Meet
            </p>
            <div className="mt-6">
              <AgendaEmbed />
            </div>
          </div>
        </section>
      </main>

      {/* Rodapé: só privacidade e termos */}
      <footer className="border-t border-[#E5E7EB] px-4 pb-28 pt-8 text-sm text-[#64748B] sm:px-6">
        <div className="mx-auto flex max-w-5xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Dendrix. O Dendrix apoia o trabalho do advogado; a decisão é sempre do profissional.</p>
          <nav aria-label="Documentos legais" className="flex gap-4">
            <a href="/privacidade/" target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-[#0F172A]">
              Privacidade
            </a>
            <a href="/termos/" target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-[#0F172A]">
              Termos
            </a>
          </nav>
        </div>
      </footer>

      <CookieConsentBanner />
    </div>
  );
}
