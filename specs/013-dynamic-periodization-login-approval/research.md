# Phase 0 Research: Orquestração Dinâmica de Periodização e Fluxo de Aprovação de Login

**Feature**: `013-dynamic-periodization-login-approval` | **Date**: 2026-12-03 | **Spec**: [spec.md](file:///c:/Users/MUSCULAÇÃO/Documents/Artigos/hyrox_simulado/specs/013-dynamic-periodization-login-approval/spec.md)

Este documento consolida todas as decisões arquiteturais, algoritmos matemáticos e escolhas de infraestrutura para os dois módulos da feature `013`.

---

## 1. Motor de Alocação Proporcional de Fases (Método do Maior Resto — Largest Remainder)

- **Decision**: Adotar alocação proporcional em 4 fases estruturais do modelo *Endurance-Led, Strength-Protected* com pesos-alvo padrão **`BASE` (30%)**, **`OVERLOAD` (30%)**, **`SPECIFIC` (25%)** e **`TAPERING` (15%)**, preservando o ciclo canônico de 26 dias como preset exato `HYROX_26D` (`[6, 7, 7, 6]`). Para qualquer duração arbitrária $N \in [7, 365]$, aplicar piso mínimo de `1` dia por fase (e mínimo de `2` dias na Fase 4 para garantir pelo menos 1 dia de polimento + o Dia Alvo / Competição no dia $N$), distribuindo os dias restantes pelo **Método do Maior Resto (*Largest Remainder / Hamilton*)** com ordem determinística de desempate: `OVERLOAD > BASE > SPECIFIC > TAPERING`, assegurando $\sum_{i=1}^{4} \text{dias}_i \equiv N$.
- **Rationale**: Elimina integralmente desvios de arredondamento em períodos ímpares ou primos (ex.: 19, 26, 37, 53 dias), garante determinismo absoluto (mesmas datas sempre produzem exatamente a mesma divisão) e mantém fidelidade total ao ciclo clássico de 26 dias quando selecionado.
- **Alternatives considered**: Arredondamento simples (`Math.round`) por fase com absorção da sobra na última etapa (rejeitado porque encolhe ou infla artificialmente a janela crítica de *Tapering*, violando a consistência fisiológica em ciclos curtos como 14 dias).

---

## 2. Consistência Matemática Bottom-Up e Geração de Sessões Dinâmicas

- **Decision**: Manter `CANONICAL_WORKOUT_DAYS_26D` como biblioteca canônica de templates fisiológicos e gerar dinamicamente `activeWorkouts` (`1..N`) aplicando cadência 6:1 (*Endurance-Led, Strength-Protected*: dia de descanso a cada 7.º dia, nunca coincidindo com o Dia Alvo final $N$), escalonando duração e distância pelo fator `volumeRel` da fase (`85%` Base, `100%` Sobrecarga, `75%` Específico, `45%` Polimento — corte de ~55% na etapa final). Todos os subtotais por fase e totais globais do ciclo são calculados exclusivamente por agregação **bottom-up** (`∑ sessões da fase = subtotal da fase`; `∑ subtotais das fases = total do ciclo`), auditados continuamente por `validatePeriodizationMath()`. Quando houver registros confirmados (`completedDays` / `dayLogs`) antes de um redimensionamento, o sistema exibe alerta de confirmação e preserva o histórico em `archivedLogs` sem perda silenciosa.
- **Rationale**: Usar as sessões geradas como fonte única de verdade garante invariante estrito de `0%` de divergência entre calendário de 7..365 dias, os 7 gráficos analíticos, a ficha 9:16 em PDF e o Banco de Dados de Alunos.
- **Alternatives considered**: Calcular resumos de fase por fórmulas macro independentes das sessões diárias (rejeitado por introduzir divergências entre soma dos dias individuais e os cartões de resumo por microciclo).

---

## 3. Arquitetura do Fluxo de Aprovação de Login (Backend Serverless via Firebase Cloud Functions v2)

- **Decision**: Implementar uma API HTTPS dedicada em `functions/` (Cloud Functions for Firebase v2, Node.js 20) roteada sob `/api/auth-approval/*` por meio de `rewrites` em `firebase.json` Hosting, utilizando o **Firebase Admin SDK** para verificar `idToken` do Firebase Authentication, gravar solicitações no Cloud Firestore e executar decisões em transações atômicas.
- **Rationale**: O controle de acesso não pode residir apenas no cliente web porque qualquer navegador poderia inspecionar segredos de mensageria ou alterar diretamente o status da sua própria solicitação. A camada Cloud Functions v2 garante isolamento completo de credenciais de E-mail/SMS/WhatsApp, validação criptográfica de identidade e bloqueio server-side real antes de liberar a sessão.
- **Alternatives considered**: Orquestração 100% client-side gravando diretamente no Firestore via REST (rejeitado por vulnerabilidade crítica de segurança e exposição inevitável de chaves de API de envio no código-fonte público do navegador).

---

## 4. Integração Multi-Canal de Notificações ao Administrador (E-mail + SMS/WhatsApp `(11) 94715-2652`)

- **Decision**: Implementar um despachante paralelo assíncrono (`Promise.allSettled`) em Cloud Functions com chaves armazenadas no **Firebase Secret Manager** (`defineSecret`):
  - **Canal E-mail**: Integração via **Resend API** (com fallback configurável para SendGrid/SMTP via Nodemailer) enviando e-mail HTML responsivo ao endereço cadastrado do Administrador com botões diretos de **Aprovar** e **Negar**.
  - **Canal SMS / WhatsApp**: Integração via **Twilio Programmable Messaging API** (envio via WhatsApp Business para `whatsapp:+5511947152652` com fallback automático imediato para SMS para `+5511947152652` caso a entrega WhatsApp retorne erro/indisponibilidade, ou Meta WhatsApp Cloud API equivalente), incluindo webhook assinado (`X-Twilio-Signature`) para receber comandos rápidos `APROVAR <código>` e `NEGAR <código>`.
  - **Redundância e Auditoria**: Cada tentativa grava `channelsNotified` com status individual (`SENT`, `FAILED`, `SKIPPED`) na solicitação para rastreabilidade completa e redundância automática entre E-mail e SMS/WhatsApp.
- **Rationale**: Atende integralmente ao requisito de notificar em até 10 segundos por E-mail e/ou SMS/WhatsApp no número `(11) 94715-2652`, preservando entrega mesmo em caso de indisponibilidade pontual de um dos canais.
- **Alternatives considered**: Links `wa.me` abertos no navegador do solicitante (rejeitado porque depende de o invasor clicar para avisar o administrador); disparo apenas por e-mail (não atende ao requisito explícito de SMS/WhatsApp para `(11) 94715-2652`).

---

## 5. Segurança dos Tokens de Uso Único e Proteção contra Link-Preview Bots

- **Decision**: Gerar dois tokens opacos de alta entropia por solicitação (256 bits via `crypto.randomBytes(32).toString('base64url')`), armazenando **exclusivamente o hash SHA-256** (`login_approval_tokens/{tokenHash}`) no Cloud Firestore com `expiresAt` de 15 minutos. O fluxo de clique do link direto adota arquitetura em duas etapas **GET → POST**:
  1. `GET /api/auth-approval/decide?token=...&action=...` apenas valida sintaticamente/consulta sem consumir o token e renderiza uma página HTML leve e segura exibindo quem solicitou, data/hora (Brasília) e o botão de confirmação (**Confirmar Aprovação** / **Confirmar Negação** + opção de dispositivo confiável por 7 dias);
  2. `POST /api/auth-approval/decide` executa uma transação Firestore (`runTransaction`) que consome atomicamente o token escolhido, marca ambos os tokens (`APPROVE` e `DENY`) daquela solicitação como invalidados (`consumedAt` / `invalidatedAt`) e grava a decisão imutável (regra estrita *first-decision-wins*).
- **Rationale**: Clientes de WhatsApp, iMessage, Slack e scanners corporativos de e-mail (ex.: Outlook SafeLinks / Gmail Image-Link Proxies) realizam requisições `GET` automáticas para gerar pré-visualizações de links. Consumir o token diretamente em `GET` causaria aprovações ou bloqueios acidentais antes de o Administrador tocar no link. A confirmação via `POST` garante uso único real, zero falsos disparos por bots e idempotência transacional.
- **Alternatives considered**: Consumo direto via requisição `GET` ao abrir o link (rejeitado pelo alto risco de consumo prematuro por link-preview crawlers de WhatsApp/E-mail).

---

## 6. Atualização Automática na Tela de Espera e Pré-Requisito de Billing Firebase

- **Decision**:
  - **Sincronização na Tela do Usuário**: Enquanto a tela exibe **"Pendente de Aprovação"**, `HyroxEmailAuthScreen` consulta `GET /api/auth-approval/status/{requestId}` a cada `2,5 segundos` (com contagem regressiva visual de 15 minutos, parada imediata ao mudar para `APROVADO`, `NEGADO`, `EXPIRADO` ou `CANCELADO`, e emissão opcional de token de sessão confiável por 7 dias). Isso cumpre o SLA `SC-006` (`≤ 5s`) sem adicionar peso ao bundle client-side React UMD.
  - **Requisito de Infraestrutura e Fallback de Desenvolvimento**: Chamadas de saída de Cloud Functions v2 para APIs externas (Resend, Twilio WhatsApp/SMS) exigem que o projeto `hyrox-simulado-26d` esteja no plano **Firebase Blaze (Pay-as-you-go)** (com cota gratuita mensal generosa para baixo volume) e com os segredos configurados no Secret Manager. O plano arquitetural também inclui modo de aprovação direta no Painel do Administrador dentro da própria aplicação + Firebase Local Emulator Suite para testes completos antes da virada para produção.
- **Rationale**: Mantém o frontend leve e rápido (`< 100ms` de boot), compatível com o modelo PWA offline-first existente (via Sessão Confiável para usuários já aprovados), e garante transparência total quanto à dependência externa de mensageria.
- **Alternatives considered**: Subir servidor WebSocket dedicado externo em VPS/Cloud Run separado (rejeitado por introduzir custo fixo de infraestrutura e complexidade operacional desnecessária frente ao Firebase Hosting + Functions v2).
