import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, Todo } from "@/components/legal/LegalPage";
import { ConsentControls } from "@/components/consent/CookieConsent";

export const metadata: Metadata = {
  title: "Política de Privacidade | Dendrix CRM",
  description:
    "Como o Dendrix trata dados pessoais no site, na agenda de demonstração, no quiz de diagnóstico e no WhatsApp, conforme a LGPD.",
  // TODO(Lucas): trocar para index: true quando o rascunho for aprovado.
  robots: { index: false, follow: true },
  alternates: { canonical: "https://dendrixcrm.com.br/privacidade/" },
};

const TODO_ITEMS = [
  "Razão social, CNPJ e endereço do controlador (a empresa dona do Dendrix).",
  "Nome do encarregado pelo tratamento de dados (DPO), se for alguém além do e-mail privacidade@dendrixcrm.com.br.",
  "Confirmar que privacidade@dendrixcrm.com.br existe e é lido.",
  "Domínio definitivo do quiz de diagnóstico (hoje quiz-dendrix.vercel.app).",
  "Prazos de retenção: contatos comerciais (sugestão: 24 meses após o último contato) e retenção configurada no GA4.",
  "Se a demonstração é gravada (sugestão: não gravar; se gravar, avisar e pedir autorização no início).",
  "Revisão por advogado(a) de proteção de dados antes de publicar; data de vigência.",
];

export default function PrivacidadePage() {
  return (
    <LegalPage title="Política de Privacidade" updatedAt="29/11/2026 (rascunho)" todo={TODO_ITEMS}>
      <section>
        <h2>1. Quem somos</h2>
        <p>
          Esta política explica como o <strong>Dendrix</strong> trata dados pessoais, de acordo com a Lei Geral de
          Proteção de Dados (Lei nº 13.709/2018, a “LGPD”).
        </p>
        <p>
          Controlador: <Todo>razão social</Todo>, inscrita no CNPJ sob o nº <Todo>CNPJ</Todo>, com sede em{" "}
          <Todo>endereço</Todo> (“Dendrix”, “nós”).
        </p>
        <p>
          Encarregado pelo tratamento de dados (DPO): <Todo>nome</Todo>, pelo e-mail{" "}
          <a href="mailto:privacidade@dendrixcrm.com.br">privacidade@dendrixcrm.com.br</a>.
        </p>
      </section>

      <section>
        <h2>2. Onde esta política vale</h2>
        <ul>
          <li>No site dendrixcrm.com.br, incluindo o blog e as páginas de campanha (por exemplo, /mike).</li>
          <li>Na agenda de demonstração ou diagnóstico, feita pela Cal.com e embutida no site.</li>
          <li>
            No quiz de diagnóstico do Dendrix (<Todo>domínio definitivo; hoje quiz-dendrix.vercel.app</Todo>).
          </li>
          <li>Nas conversas com o Dendrix pelo WhatsApp e na reunião de demonstração pelo Google Meet.</li>
        </ul>
        <p>
          Os dados que um escritório cadastra <strong>dentro do sistema Dendrix</strong> (dendrix.app.br), como
          clientes e processos, seguem o contrato de uso do sistema. Nesses dados, o escritório é o controlador e o
          Dendrix atua como operador. <Todo>link para os termos de uso do sistema e o acordo de tratamento de dados</Todo>
        </p>
      </section>

      <section>
        <h2>3. Quais dados coletamos</h2>
        <h3>Quando você navega no site</h3>
        <ul>
          <li>
            Dados de navegação medidos pelo Google Analytics 4: páginas vistas, cliques em botões do site, origem da
            visita, tipo de aparelho e navegador, cidade aproximada e identificadores de cookie.
          </li>
          <li>
            Parâmetros de campanha na URL (utm_source, utm_medium, utm_campaign, utm_content, utm_term e fbclid). Nas
            páginas de campanha, eles ficam guardados no seu navegador durante a visita (sessionStorage) e são enviados
            junto com os eventos de medição.
          </li>
          <li>
            <strong>Somente se você aceitar</strong>, o Pixel da Meta, nas páginas de campanha: eventos como “viu a
            página”, “viu as telas do produto”, “abriu a agenda” e “agendou”, com endereço IP, navegador, cookies da
            Meta (_fbp, _fbc) e os parâmetros de campanha.
          </li>
          <li>A sua escolha sobre cookies, guardada no seu navegador (localStorage).</li>
        </ul>
        <h3>Quando você agenda uma reunião</h3>
        <ul>
          <li>
            Nome, e-mail, as respostas que a agenda pedir, o horário escolhido e os parâmetros de campanha da visita.
            A agenda é operada pela Cal.com.
          </li>
        </ul>
        <h3>Quando você responde ao quiz de diagnóstico</h3>
        <ul>
          <li>
            As respostas do quiz (por exemplo, como o escritório está organizado e o que mais toma tempo), o resultado
            e os parâmetros de campanha. Se você clicar para falar no WhatsApp, a mensagem leva o resumo do diagnóstico.
          </li>
        </ul>
        <h3>Quando você fala com a gente pelo WhatsApp ou na reunião</h3>
        <ul>
          <li>Número de telefone, nome do perfil, as mensagens trocadas e o que você contar sobre o seu escritório.</li>
          <li>
            Na reunião pelo Google Meet, nome e e-mail dos participantes. <Todo>a reunião é gravada? sugestão: não</Todo>
          </li>
        </ul>
        <p>
          Não pedimos dados sensíveis (art. 5º, II, da LGPD). Se você levar um caso de cliente para a demonstração,
          prefira o caso modelo, com dados fictícios, ou mostre apenas o que você pode compartilhar.
        </p>
      </section>

      <section>
        <h2>4. Para que usamos e com qual base legal</h2>
        <ul>
          <li>
            <strong>Agendar e realizar a demonstração, responder contatos e enviar proposta</strong>: procedimentos
            preliminares a um contrato, a seu pedido (art. 7º, V).
          </li>
          <li>
            <strong>Medir o uso do site com o Google Analytics</strong>: legítimo interesse do Dendrix em entender quais
            páginas funcionam (art. 7º, IX). <Todo>confirmar esta base ou passar o GA4 a depender de consentimento</Todo>
          </li>
          <li>
            <strong>Medir anúncios e formar públicos com o Pixel da Meta</strong>: consentimento (art. 7º, I). Sem o seu
            aceite, o Pixel não é carregado.
          </li>
          <li>
            <strong>Retomar o contato depois da demonstração</strong> (por exemplo, perguntar se ficou alguma dúvida):
            legítimo interesse (art. 7º, IX), com opção de pedir para não ser mais contatado.
          </li>
          <li>
            <strong>Segurança do site e prevenção de abuso</strong>: legítimo interesse (art. 7º, IX).
          </li>
          <li>
            <strong>Cumprir obrigações legais e defender direitos</strong>: art. 7º, II e VI.
          </li>
        </ul>
        <p>Não vendemos dados pessoais.</p>
      </section>

      <section id="cookies">
        <h2>5. Cookies e tecnologias parecidas</h2>
        <ul>
          <li>
            <strong>Necessários</strong>: a sua escolha sobre cookies e a preferência de tema (claro ou escuro),
            guardadas no seu navegador.
          </li>
          <li>
            <strong>Medição (Google Analytics 4)</strong>: cookies _ga e _ga_*, usados em todo o site.
          </li>
          <li>
            <strong>Marketing (Pixel da Meta)</strong>: cookies _fbp e _fbc, só nas páginas de campanha e só depois de
            você clicar em “Aceitar”.
          </li>
          <li>
            <strong>Agenda (Cal.com)</strong>: a agenda embutida é uma página da Cal.com dentro do nosso site e pode usar
            cookies próprios para funcionar.
          </li>
        </ul>
        <p>Você pode mudar a sua escolha sobre o Pixel da Meta a qualquer momento:</p>
        <div className="mt-3">
          <ConsentControls />
        </div>
        <p>Também é possível apagar ou bloquear cookies nas configurações do seu navegador.</p>
      </section>

      <section>
        <h2>6. Com quem compartilhamos</h2>
        <ul>
          <li>
            <strong>Meta Platforms</strong> (Pixel da Meta, com o seu consentimento; WhatsApp, quando você nos chama).
          </li>
          <li>
            <strong>Google</strong> (Google Analytics 4; Google Meet e Google Agenda para a reunião).
          </li>
          <li>
            <strong>Cal.com</strong> (agenda de reuniões).
          </li>
          <li>
            <strong>Cloudflare</strong> (hospedagem e entrega do site) e <strong>Vercel</strong> (hospedagem do quiz).
          </li>
          <li>Autoridades públicas, quando a lei ou uma ordem judicial exigir.</li>
        </ul>
        <p>
          Esses fornecedores tratam os dados conforme os próprios termos e políticas e, quando agem em nosso nome,
          seguindo as nossas instruções.
        </p>
      </section>

      <section>
        <h2>7. Transferência internacional</h2>
        <p>
          Meta, Google, Cal.com, Cloudflare e Vercel podem processar dados fora do Brasil, inclusive nos Estados Unidos.
          Essas transferências se apoiam nas hipóteses do art. 33 da LGPD, como cláusulas contratuais dos fornecedores.{" "}
          <Todo>confirmar o instrumento de cada fornecedor</Todo>
        </p>
      </section>

      <section>
        <h2>8. Por quanto tempo guardamos</h2>
        <ul>
          <li>
            Dados de agendamento, quiz e conversas comerciais: enquanto houver negociação e até{" "}
            <Todo>24 meses</Todo> depois do último contato, salvo obrigação legal de guardar por mais tempo.
          </li>
          <li>
            Google Analytics 4: pelo prazo configurado na ferramenta (<Todo>2 ou 14 meses</Todo>).
          </li>
          <li>Pixel da Meta: conforme as regras da Meta para dados de eventos.</li>
          <li>Parâmetros de campanha no navegador: até você fechar a aba.</li>
          <li>Escolha sobre cookies: até você mudá-la ou limpar os dados do navegador.</li>
        </ul>
      </section>

      <section>
        <h2>9. Seus direitos</h2>
        <p>Pela LGPD (art. 18), você pode pedir a qualquer momento:</p>
        <ul>
          <li>confirmação de que tratamos dados seus e acesso a eles;</li>
          <li>correção de dados incompletos, inexatos ou desatualizados;</li>
          <li>anonimização, bloqueio ou eliminação de dados desnecessários ou tratados em desconformidade;</li>
          <li>portabilidade dos dados a outro fornecedor;</li>
          <li>eliminação dos dados tratados com base no seu consentimento;</li>
          <li>informação sobre com quem compartilhamos os seus dados;</li>
          <li>informação sobre a possibilidade de não consentir e as consequências disso;</li>
          <li>revogação do consentimento;</li>
          <li>oposição a tratamento feito com base em outra hipótese legal, se houver descumprimento da LGPD.</li>
        </ul>
        <p>
          Para exercer qualquer direito, escreva para{" "}
          <a href="mailto:privacidade@dendrixcrm.com.br">privacidade@dendrixcrm.com.br</a>. Podemos pedir uma
          confirmação de identidade. Respondemos em até 15 dias. Você também pode peticionar à Autoridade Nacional de
          Proteção de Dados (ANPD).
        </p>
      </section>

      <section>
        <h2>10. Segurança</h2>
        <p>
          Adotamos medidas técnicas e administrativas para proteger os dados, como conexão criptografada e acesso
          restrito. Os detalhes do sistema estão em{" "}
          <Link href="/seguranca">Segurança e LGPD</Link>. Nenhum sistema é imune a incidentes; se ocorrer um incidente
          que possa gerar risco ou dano relevante, comunicaremos você e a ANPD, como prevê a lei.
        </p>
      </section>

      <section>
        <h2>11. Crianças e adolescentes</h2>
        <p>
          O site e a demonstração são destinados a profissionais do Direito. Não coletamos intencionalmente dados de
          menores de 18 anos.
        </p>
      </section>

      <section>
        <h2>12. Mudanças nesta política</h2>
        <p>
          Podemos atualizar esta política. A data da última atualização fica no topo da página. Mudanças relevantes
          serão destacadas no site.
        </p>
      </section>

      <section>
        <h2>13. Contato</h2>
        <p>
          Dúvidas sobre privacidade: <a href="mailto:privacidade@dendrixcrm.com.br">privacidade@dendrixcrm.com.br</a>.
          Veja também os <Link href="/termos">Termos de Uso do site</Link>.
        </p>
      </section>
    </LegalPage>
  );
}
