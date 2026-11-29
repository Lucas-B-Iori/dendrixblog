# FASE0-NOTAS.md — Meta Ads, Fase 0 (29/11/2026)

O que entrou na branch `fase0-lp-campanha`, decisões tomadas no caminho e o que fica para o Lucas decidir.
**Nada aqui foi publicado.** A home não foi alterada (só ganhou os links de Privacidade e Termos no rodapé).

---

## 1. O que entrou

| Item | Onde |
|---|---|
| Landing de 1 objetivo `/mike/` (noindex, fora do sitemap, sem menu, rodapé só com Privacidade/Termos) | `app/mike/page.tsx`, `components/landing/*` |
| 3 provas = quadros das gravações do tenant de demonstração `vasconcelos-prado`, rotuladas "Demonstração – dados fictícios"; número de processo (formato CNJ) borrado | `public/images/mike/*.webp` (126 KB no total) |
| Agenda Cal.com com o script oficial (`embed.js`), namespace `diagnostico`, altura automática (sem rolagem dentro da rolagem), carregada só perto da tela | `components/landing/CalInlineEmbed.tsx` |
| Meta Pixel `1031192133035262`, só depois do "Aceitar" | `lib/meta-pixel.ts` |
| Eventos `PageView`, `ViewContent`, `Lead`, `Schedule` com `eventID` único + espelho no GA4 | `lib/landing-tracking.ts` |
| `utm_*` e `fbclid` lidos da URL, guardados no sessionStorage, enviados nos eventos e repassados à agenda | `lib/attribution.ts` |
| Aviso de cookies (aceitar/recusar, mesmo peso) reutilizável + controle na Política | `lib/consent.ts`, `components/consent/CookieConsent.tsx` |
| `/privacidade/` e `/termos/` (rascunho, faixa no topo, TODO do Lucas, noindex) | `app/privacidade`, `app/termos`, `components/legal/LegalPage.tsx` |
| Links Privacidade/Termos no rodapé do site | `components/layout/Footer.tsx` |

## 2. Rastreamento

| Meta (padrão) | Quando | GA4 (espelho) | eventID |
|---|---|---|---|
| `PageView` | carregou a landing | `page_view` (já nativo do gtag) | `pageview.<ts>.<uuid>` |
| `ViewContent` | a seção `#provas` entrou na tela (1x) | `lp_view_proofs` | `viewcontent.<ts>.<uuid>` |
| `Lead` | 1º entre: clique no CTA **ou** primeiro clique dentro da agenda (1x por visita) | `lp_start_booking` | `lead.<ts>.<uuid>` |
| `Schedule` | Cal.com `bookingSuccessfulV2` | `generate_lead` (mesmo nome que o site já usa para "agendou") | `schedule.<uid da reserva>` (pronto para dedupe com a API de Conversões) |

Todos levam `landing=mike` + `utm_source/medium/campaign/content/term` + `fbclid` (quando houver).
O Pixel tem `disablePushState` ligado: o clique no CTA muda a URL para `#agenda` e, sem isso, a Meta contaria um segundo `PageView` automático.

**Consentimento:** antes da escolha, os eventos da Meta ficam numa fila em memória (só daquela página). "Aceitar" carrega o Pixel e envia a fila; "Recusar" descarta. Recusar depois de aceitar chama `fbq('consent','revoke')`.

**Ver os eventos no console em produção:** abrir `/mike/?debug_tracking=1` (em dev os logs `[Dendrix LP]` aparecem sempre).

### Modo de teste da agenda (dry run) — não cria reunião
1. Abrir `https://dendrixcrm.com.br/mike/?cal_dry_run=1&utm_source=teste` (no Gerenciador de Eventos → Testar eventos, com o Pixel Helper ligado).
2. A landing mostra a faixa "Modo de teste da agenda" e a Cal.com mostra "Você está fazendo um agendamento de teste" (o parâmetro vira `cal.isBookingDryRun=true` no iframe).
3. Escolher horário e confirmar. A Cal.com dispara `dryRunBookingSuccessfulV2` (sem `uid`) e a landing envia `Schedule` com `dry_run=true`.
4. Conferir `Schedule` no Testar eventos e `generate_lead` no GA4 DebugView.

Atenção: o `Schedule` do dry run vai para o Pixel de verdade (com `dry_run=true`). Fazer poucos testes ou filtrar por esse parâmetro.

## 3. Decisão sobre o GA4 e o consentimento

- **O GA4 (`G-CRTQ6G6YTX`) continua carregando para todos, como hoje.** O aviso de cookies controla só o Pixel da Meta (marketing). Motivo: o pedido foi não bloquear o GA4 se ele não for opcional hoje, e hoje ele não é. A Política de Privacidade cita o GA4 com base no legítimo interesse (art. 7º, IX), marcada como TODO para confirmar.
- **Para o Lucas decidir:** se o GA4 também deve depender do aceite (leitura mais conservadora do guia de cookies da ANPD). Se sim, dá para usar o mesmo `lib/consent.ts` (Consent Mode do Google com `analytics_storage` negado até aceitar).
- A agenda da Cal.com carrega sem depender do aviso: é o serviço que a pessoa veio usar. A Política avisa que ela pode usar cookies próprios.

## 4. Achados que pedem decisão

1. **A agenda diz 30 min, o pedido dizia 15.** A página pública `cal.com/lucas-iori-ve0qhy/diagnostico` (conferida em 29/11) mostra "Reunião Diagnostico · 30 min · Google Meet · com Lucas Iori". A landing segue a agenda ("Reunião de diagnóstico · 30 min") para não prometer uma coisa e entregar outra. Se o evento passar a ter 15 min, trocar `MEETING_MINUTES` em `app/mike/page.tsx`. Vale também corrigir o nome do evento para "Reunião de diagnóstico" (sem acento hoje).
2. **"Quem atende é o Lucas Iori, do Dendrix."** A agenda já mostra o nome dele. A regra "Lucas não aparece" é dos anúncios; confirmar se pode ficar na landing.
3. **Afirmações de segurança na objeção "É seguro?":** servidores em São Paulo, separação por escritório, registro de acesso, e-mail/telefone protegidos antes da IA (bíblia §12 e §22) e "o conteúdo dos seus casos não é usado para treinar modelos" (DEC-016). Confirmar a última com os contratos dos provedores.
4. **`Lead` no clique do CTA.** Segue o pedido ("abriu/clicou para agendar"), mas é um sinal fraco para otimizar campanha (clique ≈ curiosidade). Se a campanha otimizar por `Lead`, considerar disparar só na interação com a agenda.
5. **Quem pula as provas pelo CTA** pode não gerar `ViewContent` (a rolagem suave passa pela seção, mas nem sempre o observador pega). É o comportamento esperado: `ViewContent` = viu as provas.
6. **Pixel ID versionado** (`lib/meta-pixel.ts`, com troca por `NEXT_PUBLIC_META_PIXEL_ID`). O ID é público em qualquer página com Pixel; se preferir fora do git, é só definir a variável e apagar o padrão.
7. **O que não foi testado de ponta a ponta:** a confirmação de um horário dentro da Cal.com (mesmo em dry run) exige preencher e enviar o formulário da Cal.com; não fiz isso. Testei o caminho do evento disparando o mesmo `CustomEvent` que o `embed.js` dispara (`CAL:diagnostico:dryRunBookingSuccessfulV2`) e confirmei o `Schedule` saindo para a Meta com `eventID` e UTMs. Falta o Lucas fazer o passo 3 do dry run acima.

## 5. Promessas da home que conflitam com a política de anúncios

Fonte das regras: skills `dendrix-ads-politica` (itens 2, 9, 16, 17, 18) e `dendrix-ads-funil` §1 item 4. **Nada disso foi alterado** — é para o Lucas decidir. Linhas conferidas em 29/11/2026.

### Promessa absoluta / resultado garantido (prioridade 1)
| arquivo:linha | texto atual | sugestão |
|---|---|---|
| `components/hero/Skiper6Hero.tsx:349-352` | contador "0" / "Prazos perdidos" | remover (ou "Publicações" / "lidas todo dia útil") |
| `components/hero/Skiper6Hero.tsx:83` | "…prazos fatais com cálculo tempestivo e zero perdas." | "Lê as publicações todo dia útil e sugere o prazo para você conferir." |
| `components/hero/Skiper6Hero.tsx:70` | "…e nunca alucina." | "Prepara a minuta citando as folhas dos autos, para você conferir cada trecho." |
| `components/showcase/SpotlightFrames.tsx:66-67` | "0" / "prazos perdidos sob a esteira Dendrix" | "DJEN" / "publicações lidas todo dia útil" |
| `components/showcase/SpotlightFrames.tsx:59` | "Tempestividade Absoluta" | "Prazos à vista" |
| `components/showcase/SpotlightFrames.tsx:48` | "Zero alucinação: cada citação é confrontada com a base oficial" | "Cada citação vem com a fonte, para você conferir antes de usar" |
| `components/showcase/SpotlightFrames.tsx:50-51` | "100%" / "precedentes verificados antes da citação" | "Fonte" / "link do precedente para conferir" |
| `components/showcase/SpotlightFrames.tsx:43` | "Precisão Jurídica" | "Minuta com fonte" |
| `components/showcase/SmoothScrollSlider.tsx:30` | "Conferência: 100% Válida" | "Conferência: pendente do advogado" |
| `components/showcase/SmoothScrollSlider.tsx:73` | "OCR 100% Concluído" | "Leitura concluída" |
| `components/showcase/SmoothScrollSlider.tsx:57` | "Tempestividade Auditada" | "Prazo sugerido: confira" |
| `components/showcase/HoverRevealList.tsx:27, 57` | "100% dos Temas" / "Brasil Inteiro" | remover |
| `components/showcase/ProductCockpit.tsx:746` | "…para baixa no Serasa em 48h." | "O Mike sugere avaliar ação declaratória com pedido de tutela. A decisão é sua." |
| `components/sections/ClosingCtaSection.tsx:36` | "…e ganhe horas de estratégia." | "Processo, prazos e minuta no mesmo lugar. Quem confere e decide é você." |
| `components/sections/RedatorSection.tsx:96` | "Você não perde tempo formatando preâmbulos…" | "Endereçamento e qualificação vêm da ficha do processo, para você revisar." |

### Números e velocidades sem base (prioridade 1)
| arquivo:linha | texto atual | sugestão |
|---|---|---|
| `components/hero/Skiper6Hero.tsx:44` | "…milhares de folhas em menos de 8 segundos." | "Lê autos em PDF, inclusive escaneados, e marca a folha de cada trecho." |
| `components/hero/Skiper6Hero.tsx:333-344` | contadores "10412+ Autos indexados" e "< 8s Leitura por volume" | remover |
| `components/showcase/SpotlightFrames.tsx:25, 34-35` | "1.200 páginas em 8 segundos…" / "8s tempo médio" | "Lê autos longos e mostra a folha de cada trecho." |
| `components/showcase/SmoothScrollSlider.tsx:72, 76, 78` | "842 páginas em 8 segundos" / "7.8 segundos" (diverge do 1.200 acima) | tirar o tempo |
| `components/showcase/ProductCockpit.tsx:476` | "Conformidade com a tese: 98%" | remover |
| `components/showcase/HoverRevealList.tsx:24, 34, 54, 64` | "< 1.2s", "< 850ms", "< 1.5s", "< 1.0s" | remover |
| `components/showcase/ProductCockpit.tsx:349-352, 512` | "142", "R$ 4.2M sob gestão", "2.518", "R$ 1.042.850" | manter só com selo "dados fictícios" no painel; tirar "R$ 4.2M sob gestão" |

### Superlativos e segurança a confirmar (prioridade 2)
| arquivo:linha | texto atual | sugestão |
|---|---|---|
| `components/showcase/AppleFeatureCard.tsx:62, 64` | "Arquitetura de Segurança Máxima." / "…nunca treinam IA pública." | "Segurança e sigilo. Seus autos não são usados para treinar IA de terceiros." |
| `components/showcase/AppleFeatureCard.tsx:74, 124` | "Backup Georredundante", "chaves rotacionadas a cada 90 dias" | manter só se confirmado |
| `components/showcase/SpotlightFrames.tsx:73, 82-83` | "Isolamento absoluto… padrão bancário" / "conformidade total" | "Dados separados por escritório e criptografados." / "práticas alinhadas à LGPD" |
| `components/layout/Footer.tsx:47` | "Zero Retenção para Treino de IA" | "Seus dados não treinam modelos de terceiros" (confirmar) |
| `app/page.tsx:24, 31` e `app/layout.tsx:37, 58, 75` | "…à melhor estratégia jurídica." | "…no mesmo lugar, com a fonte de cada informação à vista." |

### Funcionalidade que não existe / exagerada (prioridade 2)
| arquivo:linha | texto atual | sugestão |
|---|---|---|
| `components/showcase/SpotlightFrames.tsx:62`, `SmoothScrollSlider.tsx:56`, `HoverRevealList.tsx:43` | "às 06h00" / "Varredura 06h00" | "todo dia útil" |
| `components/showcase/SpotlightFrames.tsx:64` | "Alertas escalonados para o advogado responsável e sócio" (sugere dupla conferência) | "Alerta de prazo para o responsável pelo processo" |
| `components/showcase/RoundCarousel3D.tsx:355, 413` | "Módulo Ativo" (por área) | remover |
| `components/showcase/RoundCarousel3D.tsx:69, 79` | "cálculo de tempo especial, RMI…" / "Apuração automática de horas extras" | "Organiza vínculos e documentos para você conferir" |
| `components/showcase/HoverRevealList.tsx:52, 65` | integração com e-SAJ/Projudi e "portais de peticionamento" | confirmar; se não existir, remover (sugere que protocola) |
| `components/showcase/ProductCockpit.tsx:308, 1284` | "Copilot Jurídico" | "Mike" (message match com os anúncios) |

### Dados simulados sem rótulo visível no celular (prioridade 2)
O selo "Dados demonstrativos" usa `hidden sm:/md:inline-block` e some no celular em: `components/hero/HeroSplitScreen.tsx:44`, `components/sections/MesaJuridicaSection.tsx:100`, `components/sections/RedatorSection.tsx:46`, `components/sections/PrazosSection.tsx:80`. Deixar visível sempre. Também: `ProductCockpit.tsx:185` diz "Ambiente de Produção" numa tela simulada; `ProductCockpit.tsx:250, 1060` mostra "Iori Advocacia" / "OAB/SP 412.890 • Dr. Lucas Iori".

### Erros técnicos achados no caminho
- "Art. 34, VII do CED-OAB" (`CockpitSection.tsx:77`, `SpotlightFrames.tsx:75`, `AppleFeatureCard.tsx:58`): o art. 34 é do Estatuto da OAB (Lei 8.906/94), não do Código de Ética.
- "Súmulas vinculantes" atribuídas a STJ/TST (`SpotlightFrames.tsx:46`, `HoverRevealList.tsx:25`): só o STF edita súmula vinculante.
- O mesmo AgInt do STJ aparece com dados diferentes em `ProductCockpit.tsx:965-972` e `SmoothScrollSlider.tsx:39-46`.
