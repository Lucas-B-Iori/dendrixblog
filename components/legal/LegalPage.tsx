import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

/** Moldura comum de /privacidade e /termos, com a faixa de rascunho e o TODO do Lucas. */
export function LegalPage({
  title,
  updatedAt,
  todo,
  children,
}: {
  title: string;
  updatedAt: string;
  todo: string[];
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--surface-canvas)] text-[var(--text-primary)]">
      {/* TODO(Lucas): remover esta faixa quando o texto for revisado e aprovado. */}
      <div role="note" className="bg-amber-400 px-4 py-2 text-center text-sm font-semibold text-amber-950">
        Rascunho — revisar antes de publicar
      </div>
      <Navbar />
      <main className="flex-1 py-12 sm:py-16">
        <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-serif text-3xl font-medium sm:text-4xl">{title}</h1>
          <p className="mt-2 text-sm text-[var(--text-tertiary)]">Última atualização: {updatedAt}</p>

          <aside className="mt-6 rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 text-sm">
            <p className="font-semibold">TODO — dados que o Lucas precisa preencher ou confirmar:</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-[var(--text-secondary)]">
              {todo.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </aside>

          <div className="legal-prose mt-10 space-y-8 leading-relaxed text-[var(--text-secondary)] [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:font-medium [&_h2]:text-[var(--text-primary)] [&_h3]:mt-4 [&_h3]:font-semibold [&_h3]:text-[var(--text-primary)] [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5 [&_a]:underline [&_a]:underline-offset-2 [&_strong]:text-[var(--text-primary)] [&_table]:mt-3 [&_table]:w-full [&_table]:text-sm [&_td]:border-t [&_td]:border-[var(--border-subtle)] [&_td]:py-2 [&_td]:pr-3 [&_td]:align-top [&_th]:py-2 [&_th]:pr-3 [&_th]:text-left [&_th]:font-semibold [&_th]:text-[var(--text-primary)]">
            {children}
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}

/** Marca um dado pendente no meio do texto. */
export function Todo({ children }: { children: React.ReactNode }) {
  return (
    <mark className="rounded bg-amber-400/30 px-1 text-[var(--text-primary)]">[TODO: {children}]</mark>
  );
}
