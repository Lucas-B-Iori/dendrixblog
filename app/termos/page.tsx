import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, Todo } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Termos de Uso do Site | Dendrix CRM",
  description: "Regras de uso do site dendrixcrm.com.br, da agenda de demonstração e do quiz de diagnóstico do Dendrix.",
  // TODO(Lucas): trocar para index: true quando o rascunho for aprovado.
  robots: { index: false, follow: true },
  alternates: { canonical: "https://dendrixcrm.com.br/termos/" },
};

const TODO_ITEMS = [
  "Razão social, CNPJ e endereço da empresa.",
  "Comarca do foro (cidade da sede).",
  "Confirmar que a reunião de demonstração/diagnóstico é sem custo.",
  "Link para os termos de uso do sistema (dendrix.app.br) e o acordo de tratamento de dados, se já existirem.",
  "Revisão por advogado(a) antes de publicar; data de vigência.",
];

export default function TermosPage() {
  return (
    <LegalPage title="Termos de Uso do Site" updatedAt="29/11/2026 (rascunho)" todo={TODO_ITEMS}>
      <section>
        <h2>1. Sobre estes termos</h2>
        <p>
          Estes termos valem para o site dendrixcrm.com.br (incluindo o blog e as páginas de campanha), para a agenda de
          demonstração ou diagnóstico e para o quiz de diagnóstico do Dendrix. Ao usar o site, você concorda com eles.
        </p>
        <p>
          O site é mantido por <Todo>razão social</Todo>, CNPJ <Todo>CNPJ</Todo>, com sede em <Todo>endereço</Todo>{" "}
          (“Dendrix”).
        </p>
        <p>
          A contratação e o uso do sistema Dendrix (dendrix.app.br) seguem um contrato próprio, que prevalece sobre
          estes termos naquilo que tratar do sistema. <Todo>link para os termos do sistema</Todo>
        </p>
      </section>

      <section>
        <h2>2. O que o site oferece</h2>
        <p>
          O site apresenta o Dendrix, um sistema de gestão para escritórios de advocacia com um assistente de
          inteligência artificial chamado Mike. Os textos do site e do blog são informativos e{" "}
          <strong>não são consultoria nem parecer jurídico</strong>.
        </p>
        <p>
          As telas mostradas no site usam dados fictícios do ambiente de demonstração, salvo quando indicado de outra
          forma.
        </p>
      </section>

      <section>
        <h2>3. A reunião de demonstração ou diagnóstico</h2>
        <ul>
          <li>
            A reunião é marcada pela agenda da Cal.com e acontece pelo Google Meet. <Todo>confirmar: sem custo</Todo>
          </li>
          <li>Agendar não obriga você a contratar nada.</li>
          <li>
            Você pode usar o caso modelo, com dados fictícios. Se preferir mostrar um caso do seu escritório, a decisão
            sobre o que compartilhar, o sigilo profissional e a base legal para mostrar dados de clientes são de sua
            responsabilidade. Recomendamos usar o caso modelo ou documentos sem dados que identifiquem pessoas.
          </li>
          <li>Para remarcar ou cancelar, use o link que chega no e-mail de confirmação.</li>
        </ul>
      </section>

      <section>
        <h2>4. Inteligência artificial e responsabilidade profissional</h2>
        <p>
          O Mike lê documentos, aponta o que conferir e prepara rascunhos. <strong>Quem confere e decide é o
          advogado.</strong> O que a IA produz pode conter erros e deve ser revisado integralmente antes de qualquer
          uso, em linha com o Estatuto da Advocacia, o Código de Ética e Disciplina da OAB e as recomendações do
          Conselho Federal da OAB sobre o uso de IA. O Dendrix não presta serviços de advocacia e não substitui a
          análise do profissional.
        </p>
      </section>

      <section>
        <h2>5. Uso adequado</h2>
        <p>Ao usar o site, você se compromete a não:</p>
        <ul>
          <li>tentar acessar áreas restritas, sobrecarregar ou atacar o site;</li>
          <li>usar robôs para copiar o conteúdo em massa sem autorização;</li>
          <li>enviar pela agenda, pelo quiz ou pelo WhatsApp conteúdo ilícito ou dados de terceiros sem base legal.</li>
        </ul>
      </section>

      <section>
        <h2>6. Propriedade intelectual</h2>
        <p>
          Marca, textos, imagens, telas e código do site pertencem ao Dendrix ou a seus licenciantes. Você pode citar e
          compartilhar trechos com indicação da fonte; outros usos dependem de autorização.
        </p>
      </section>

      <section>
        <h2>7. Serviços de terceiros</h2>
        <p>
          A agenda (Cal.com), as reuniões (Google Meet), o WhatsApp e as ferramentas de medição (Google Analytics e, com
          o seu consentimento, o Pixel da Meta) são serviços de terceiros, com termos e políticas próprios.
        </p>
      </section>

      <section>
        <h2>8. Responsabilidade</h2>
        <p>
          Trabalhamos para manter o site no ar e as informações corretas, mas o site pode passar por interrupções ou
          conter imprecisões, que corrigiremos assim que identificadas. Nada nestes termos afasta direitos que a lei
          garante a você.
        </p>
      </section>

      <section>
        <h2>9. Privacidade</h2>
        <p>
          O tratamento de dados pessoais está descrito na <Link href="/privacidade">Política de Privacidade</Link>.
        </p>
      </section>

      <section>
        <h2>10. Mudanças, lei aplicável e foro</h2>
        <p>
          Podemos atualizar estes termos; a data da última atualização fica no topo da página. Aplica-se a lei
          brasileira. Fica eleito o foro da comarca de <Todo>cidade/UF</Todo>, ressalvado o foro do domicílio do
          consumidor quando a lei assim determinar.
        </p>
      </section>

      <section>
        <h2>11. Contato</h2>
        <p>
          Dúvidas sobre estes termos: <a href="mailto:privacidade@dendrixcrm.com.br">privacidade@dendrixcrm.com.br</a>{" "}
          <Todo>ou um e-mail de contato geral</Todo>.
        </p>
      </section>
    </LegalPage>
  );
}
