---

description: "Lista acionável de tarefas de implementação para Orquestração Dinâmica de Periodização e Fluxo de Aprovação de Login"
---

# Tasks: Orquestração Dinâmica de Periodização e Fluxo de Aprovação de Login

**Input**: Design documents from `/specs/013-dynamic-periodization-login-approval/`  
**Prerequisites**: [plan.md](file:///c:/Users/MUSCULAÇÃO/Documents/Artigos/hyrox_simulado/specs/013-dynamic-periodization-login-approval/plan.md) (required), [spec.md](file:///c:/Users/MUSCULAÇÃO/Documents/Artigos/hyrox_simulado/specs/013-dynamic-periodization-login-approval/spec.md) (required), [research.md](file:///c:/Users/MUSCULAÇÃO/Documents/Artigos/hyrox_simulado/specs/013-dynamic-periodization-login-approval/research.md), [data-model.md](file:///c:/Users/MUSCULAÇÃO/Documents/Artigos/hyrox_simulado/specs/013-dynamic-periodization-login-approval/data-model.md), `contracts/`, [quickstart.md](file:///c:/Users/MUSCULAÇÃO/Documents/Artigos/hyrox_simulado/specs/013-dynamic-periodization-login-approval/quickstart.md)

**Tests**: Verificações automatizadas explícitas estão incluídas conforme solicitado no `quickstart.md` e no critério de consistência matemática da especificação (`7..365` dias, `0` divergências e validação ponta a ponta da API de aprovação).

**Organization**: Tarefas organizadas por História de Usuário (User Story) para permitir implementação e validação independentes.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Pode ser executada em paralelo (arquivos distintos, sem dependência de tarefa pendente)
- **[Story]**: História de Usuário correspondente (`US1`, `US2`, `US3`, `US4`) — presente apenas nas fases das User Stories
- Todos os itens incluem os caminhos exatos dos arquivos de destino

## Path Conventions

- **Frontend PWA pré-compilado**: `src/App.jsx` → `public/index.html` e `hyrox_26_day_tactical_periodization_tracker.html`
- **Backend Serverless (Cloud Functions v2)**: `functions/package.json` e `functions/src/`
- **Infraestrutura e Segurança Firebase**: `firebase.json`, `firestore.rules` e `public/sw.js`

---

## Phase 1: Setup (Infraestrutura Compartilhada)

**Purpose**: Governança constitucional, inicialização do módulo Cloud Functions v2 e roteamento/cache Hosting + PWA

- [X]  Registrar emenda MINOR (`1.0.0 → 1.1.0`) em `.specify/memory/constitution.md` formalizando suporte a ciclos de preparação configuráveis (`7 <= totalDays <= 365`) preservando o ciclo canônico de `26` dias (`HYROX_26D`) e documentando a validação online obrigatória para logins não confiáveis
- [X]  Inicializar o módulo backend serverless em `functions/package.json` (Node.js `20`, `firebase-functions` v2, `firebase-admin`, clientes HTTP para Resend/SMTP e Twilio WhatsApp/SMS)
- [X]  [P] Atualizar `firebase.json` adicionando a configuração `functions` e o rewrite `/api/auth-approval/**` para a Cloud Function mantendo cabeçalhos `no-cache` e `auth.providers.emailPassword`
- [X]  [P] Atualizar `public/sw.js` para ignorar rotas `/api/*` no cache offline (evitando interceptação de chamadas de aprovação) e incrementar o cache PWA para `hyrox-periodizacao-pwa-v7`

---

## Phase 2: Foundational (Pré-requisitos Bloqueantes)

**Purpose**: Segurança no Firestore, constantes canônicas de periodização e serviços criptográficos/mensageria compartilhados no backend

**⚠️ CRITICAL**: Nenhuma User Story deve iniciar antes da conclusão desta fase.

- [X]  Delegar ao subagente especialista obrigatório `firestore-rules-author` a atualização de `firestore.rules` adicionando campo opcional `periodConfig` em `hyrox_profiles/{syncCode}` e definindo acesso restrito em `login_approval_requests/{requestId}` (leitura apenas pelo próprio `uid` ou Admin, escrita cliente `if false`), `login_approval_tokens/{tokenHash}` (`allow read, write: if false`), `trusted_sessions/{sessionId}` e `admin_access_config/{docId}`
- [X]  [P] Definir constantes canônicas `DEFAULT_PERIOD_CONFIG` (`startDate: '2026-11-10'`, `endDate: '2026-12-05'`, `totalDays: 26`, `preset: 'HYROX_26D'`, `phaseWeights: { base: 0.30, overload: 0.30, specific: 0.25, tapering: 0.15 }`), `CANONICAL_MICROCYCLES_26D`, `CANONICAL_WORKOUT_DAYS_26D` e persistência `hyrox_period_config` em `src/App.jsx`
- [X]  [P] Criar `functions/src/approvalService.js` implementando verificação de Firebase Auth `idToken` via Admin SDK, geração de tokens opacos de 256 bits (`crypto.randomBytes(32).toString('base64url')`), persistência exclusiva de hash SHA-256 em hex, geração de `shortCode` (`HX-XXXX`) e formatação no fuso `America/Sao_Paulo` (`DD/MM/YYYY HH:mm:ss`)
- [X]  [P] Criar `functions/src/notificationService.js` implementando orquestração paralela (`Promise.allSettled`) com segredos `defineSecret` para E-mail do Administrador (Resend/SMTP) e WhatsApp/SMS para `+5511947152652` (Twilio WhatsApp Business com fallback automático para SMS), registrando `channelsNotified` (`SENT | FAILED | SKIPPED`)

**Checkpoint**: Base de segurança, modelos e serviços prontos — User Stories `US1`, `US2`, `US3` e `US4` podem avançar.

---

## Phase 3: User Story 1 - Definição de Período e Geração Proporcional das Fases de Periodização (Priority: P1) 🎯 MVP

**Goal**: Permitir que o treinador defina Data de Início e Data Final (ou duração em semanas/dias entre `7` e `365` dias) gerando automaticamente as 4 fases proporcionais e todas as sessões diárias até o Dia Alvo / Competição.

**Independent Test**: Abrir o painel de Orquestração na aba `CALENDAR`, informar períodos de `14`, `26`, `42` e `56` dias (alternando entre datas, dias e semanas) e verificar geração sequencial sem lacunas nem sobreposições com `∑ dias_fase === totalDays` e `RACE_DAY` no último dia.

### Implementation for User Story 1

- [X]  [US1] Implementar `calculateInclusiveDays` e `allocatePhaseDaysLargestRemainder` em `src/App.jsx` conforme `specs/013-dynamic-periodization-login-approval/contracts/periodization-orchestrator.ts` (validação `7 <= totalDays <= 365`, `endDate > startDate`, preset `HYROX_26D` `[6, 7, 7, 6]`, piso `>= 1` dia por fase e `>= 2` dias na Fase 4 `TAPERING`, desempate determinístico `OVERLOAD > BASE > SPECIFIC > TAPERING`)
- [X]  [US1] Implementar `generateDynamicPeriodization(config)` em `src/App.jsx` produzindo `GeneratedPhase[]` (`BASE`, `OVERLOAD`, `SPECIFIC`, `TAPERING` com `volumeRel` `85/100/75/45` e `intensitySpec` `85/95/100/90`) e `GeneratedWorkoutDay[]` (`1..totalDays` com `isoDate`, `date`, `weekday` em pt-BR, cadência 6:1 de descanso sem cair no dia final, escalonamento de volume e `RACE_DAY` no dia `totalDays`)
- [X]  [US1] Substituir referências diretas a `MICROCYCLES` e `WORKOUT_DAYS` por `activeMicrocycles` e `activeWorkouts` (`useMemo`) em `src/App.jsx` garantindo funcionamento dinâmico nas 7 abas (`TODAY`, `CALENDAR`, `STRENGTH_RM`, `LOAD`, `STRATEGY`, `NUTRITION`, `DATABASE`), em `renderWorkoutPoster9x16ToCanvas` e em `getDailyWorkoutParetoCandidates`
- [X]  [US1] Construir a interface **Orquestrador de Periodização** na aba `CALENDAR` em `src/App.jsx` com sincronização bidirecional (`DATES`, `DAYS`, `WEEKS`), validação inline (`7..365` dias e `endDate > startDate`), botão de predefinição rápida **Ciclo Clássico 26 Dias** e barra proporcional das 4 fases
- [X]  [US1] Integrar `periodConfig` no Auto-Save de `athletesDatabase`, em `handleSelectActiveAthlete`, `buildAthleteSyncSnapshot` e `applyAthleteSyncSnapshot` em `src/App.jsx`

**Checkpoint**: User Story 1 funcional e testável de forma independente no frontend.

---

## Phase 4: User Story 2 - Consistência Matemática Estrita de Volume, Intensidade, Cargas e Sessões (Priority: P1)

**Goal**: Assegurar agregação *bottom-up* com `0` dias e `0%` de divergência entre sessões diárias, subtotais por fase e total do ciclo, preservando históricos já confirmados pelo aluno em recálculos.

**Independent Test**: Alterar durações (`19`, `26`, `37`, `40`, `90`, `365` dias) e conferir no painel de auditoria matemática que `daysDelta === 0`, `sRpeDelta === 0`, `distanceDelta === 0`, `durationDelta === 0` e que treinos confirmados não são perdidos ao redimensionar o ciclo.

### Implementation for User Story 2

- [X]  [US2] Implementar agregação *bottom-up* `PhaseTotals` (`sessionCount`, `activeDays`, `restDays`, `totalDurationMin`, `totalDistanceKm`, `totalPlannedSRPE`, `avgPlannedRPE`) e a função `validatePeriodizationMath` em `src/App.jsx` validando os invariantes `daysDelta === 0`, `sRpeDelta === 0`, `distanceDelta === 0`, `durationDelta === 0`, `enduranceRatioPct` e `taperingVolumeDropPct` (`~45%–55%`)
- [X]  [US2] Renderizar o painel **Auditoria Matemática do Ciclo** na aba `CALENDAR` e resumo na aba `LOAD` em `src/App.jsx` exibindo tabela por fase (dias, `%` alvo vs. `%` real, km, minutos, `sRPE` em UA, dias ativos vs. descanso) e selo de conformidade `0% Divergência`
- [X]  [US2] Implementar proteção de treinos confirmados em `src/App.jsx` exibindo alerta de confirmação ao redimensionar `periodConfig` quando existirem registros em `completedDays` / `dayLogs` e salvando os dias fora do novo intervalo em `archivedLogs` sem perda silenciosa
- [X]  [US2] Adicionar bateria de validação automatizada da matriz `[7, 14, 19, 26, 37, 42, 56, 90, 180, 365]` dias no script de compilação/verificação em `build_production_html.js` garantindo `audit.isValid === true` e `0` divergências em 100% dos casos

**Checkpoint**: Orquestração e consistência matemática (`US1` + `US2`) 100% validadas e auditadas.

---

## Phase 5: User Story 3 - Bloqueio Preventivo ("Pendente de Aprovação") e Notificação Imediata ao Administrador (Priority: P1)

**Goal**: Reter logins com credenciais válidas no estado `PENDENTE` (respeitando bypass do `adminUid` e `trusted_sessions` válidas) e disparar imediatamente notificação por E-mail e/ou SMS/WhatsApp `(11) 94715-2652` com links/comandos de uso único.

**Independent Test**: Efetuar login com conta de usuário comum sem sessão confiável, verificar retenção imediata na tela `Pendente de Aprovação` (sem vazar dados internos) e confirmar criação da solicitação no Firestore e disparo para E-mail e/ou `+5511947152652` com código `HX-XXXX`.

### Implementation for User Story 3

- [X]  [US3] Implementar `POST /api/auth-approval/request` e `POST /api/auth-approval/cancel/:requestId` em `functions/src/index.js` conforme `specs/013-dynamic-periodization-login-approval/contracts/login-approval-api.yaml` (bypass `adminUid`, verificação de `trustedDeviceToken` em `trusted_sessions`, cancelamento de pendências anteriores do mesmo `uid`, cooldown `60s` retornando `429`, TTL configurável padrão `15 min` em `login_approval_requests` e gravação de pares de hash SHA-256 em `login_approval_tokens`)
- [X]  [US3] Implementar formatação e disparo das mensagens de aprovação em `functions/src/notificationService.js` contendo `displayName`, `email`, `requestedAtBrasilia`, `deviceSummary` (máx. `80` chars), `shortCode` (`HX-XXXX`), links diretos **Aprovar** / **Negar** (`/api/auth-approval/decide?token=...`) e comandos rápidos (`APROVAR HX-XXXX` / `NEGAR HX-XXXX`) para o E-mail do Administrador e WhatsApp/SMS `+5511947152652`
- [X]  [US3] Integrar a barreira preventiva de acesso em `HyroxEmailAuthScreen` e `handleAuthenticatedSuccess` em `src/App.jsx` chamando `POST /api/auth-approval/request` com `idToken`, `deviceSummary` e `trustedDeviceToken` salvo, retendo o usuário fora do painel principal até receber `ADMIN_BYPASS`, `TRUSTED_SESSION` ou aprovação confirmada
- [X]  [US3] Construir a visualização **`Pendente de Aprovação`** dentro de `HyroxEmailAuthScreen` em `src/App.jsx` exibindo código `HX-XXXX`, canais notificados (`email`, `whatsapp`, `sms`), contador regressivo em tempo real (`15:00`), botão **Cancelar Solicitação** e botão **Reenviar Solicitação** com bloqueio de `60s`
- [X]  [US3] Implementar os endpoints administrativos `GET /api/auth-approval/admin/audit`, `PUT /api/auth-approval/admin/config` (validação `requestTtlMinutes` `5..60`, `defaultTrustDays` `0..30`, `adminEmail`, `adminPhoneE164: '+5511947152652'`) e `POST /api/auth-approval/admin/revoke-session` em `functions/src/index.js` restritos exclusivamente ao `adminUid`

**Checkpoint**: User Story 3 retém acessos não confiáveis e notifica o Administrador com segurança.

---

## Phase 6: User Story 4 - Decisão do Administrador (Aprovar / Negar) com Liberação ou Bloqueio Automático em Tempo Real (Priority: P1)

**Goal**: Permitir que o Administrador aprove ou negue via link único (`GET -> POST`, imune a *link-preview bots*), comando rápido `(11) 94715-2652` ou painel interno, liberando ou bloqueando automaticamente a tela do usuário em `<= 5s`.

**Independent Test**: Com um login aguardando na tela `Pendente de Aprovação`, testar aprovação (link único + comando `APROVAR HX-XXXX`) observando liberação automática em `<= 5s`, testar negação observando bloqueio imediato, e validar rejeição `409 Conflict` ao tentar reutilizar o mesmo token.

### Implementation for User Story 4

- [X]  [US4] Implementar `GET /api/auth-approval/decide` em `functions/src/index.js` validando presença e estado preliminar sem consumir o token (proteção contra crawlers de pré-visualização de WhatsApp e e-mail) e retornando página HTML responsiva com resumo do solicitante, seletor de `trustDays` (`0` ou `7` dias) e formulário/fetch `POST`
- [X]  [US4] Implementar `POST /api/auth-approval/decide` em `functions/src/index.js` executando transação atômica `runTransaction` que rejeita token inválido (`403`), expirado (`410`) ou já consumido/imutável (`409`), consome o token utilizado, invalida o token oposto da mesma solicitação, atualiza `status` para `APROVADO` ou `NEGADO` e cria documento em `trusted_sessions` quando `trustDays > 0`
- [X]  [US4] Implementar `POST /api/auth-approval/webhook/message` em `functions/src/index.js` validando assinatura `X-Twilio-Signature` e remetente autorizado (`adminPhoneE164` `+5511947152652`) para interpretar comandos `APROVAR <código>` e `NEGAR <código>` reutilizando a mesma transação atômica de decisão
- [X]  [US4] Implementar `GET /api/auth-approval/status/:requestId` em `functions/src/index.js` (transicionando solicitações vencidas para `EXPIRADO` e emitindo `trustedDeviceToken` uma única vez ao aprovar) e conectar atualização automática a cada `2,5s` na tela `Pendente de Aprovação` em `src/App.jsx` para entrar automaticamente no painel em `APROVADO` ou exibir bloqueio imediato em `NEGADO` / `EXPIRADO`
- [X]  [US4] Construir o **Painel de Controle de Acesso do Administrador** (aba/seção exclusiva quando `uid === adminUid`) em `src/App.jsx` para aprovar/negar pedidos pendentes diretamente no site, configurar e-mail e número `+5511947152652` / canais, visualizar histórico auditável (`PENDENTE`, `APROVADO`, `NEGADO`, `EXPIRADO`, `CANCELADO`) e revogar sessões confiáveis ativas

**Checkpoint**: Todo o ciclo de controle de acesso, notificação multi-canal e liberação automática operacional ponta a ponta.

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Compilação final de produção, validação ponta a ponta, documentação e deploy completo

- [X]  Compilar `public/index.html` e `hyrox_26_day_tactical_periodization_tracker.html` a partir de `src/App.jsx`, garantindo 0 erros de sintaxe V8, terminologia 100% PT-BR e aprovação integral da matriz ampliada (`7..365` dias × 4 divisões × 7 abas × 7 gráficos)
- [X]  Executar todos os cenários de validação ponta a ponta descritos em `specs/013-dynamic-periodization-login-approval/quickstart.md` (Firebase Emulator Suite / homologação, proteção `GET` preview, reuso `409`, expiração `410`, comando rápido `+5511947152652` e liberação automática `<= 5s`)
- [X]  [P] Atualizar `README.md` documentando a Orquestração Dinâmica de Periodização (`7..365` dias) e o Fluxo de Aprovação de Login Multi-Canal no histórico de versões
- [ ] T031 Publicar `hosting`, `firestore:rules` e `functions` (com segredos configurados no Firebase Secret Manager para E-mail e Twilio WhatsApp/SMS `(11) 94715-2652`) no projeto `hyrox-simulado-26d` e realizar commit + push para o GitHub (`origin main`)

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: Sem dependências — inicia imediatamente.
- **Foundational (Phase 2)**: Depende de `T002` e `T003` (Phase 1) — BLOQUEIA todas as User Stories.
- **User Stories (Phases 3–6)**: Todas dependem da conclusão da Phase 2:
  - **Trilha A — Periodização Dinâmica (`US1` → `US2`)**: `US1` (Phase 3) fornece a geração proporcional para a auditoria *bottom-up* de `US2` (Phase 4).
  - **Trilha B — Aprovação de Login (`US3` → `US4`)**: `US3` (Phase 5) gera solicitações e disparos; `US4` (Phase 6) consome tokens de decisão e libera/bloqueia a sessão em tempo real.
  - As Trilhas A (`US1`/`US2`) e B (`US3`/`US4`) são totalmente independentes entre si e podem ser desenvolvidas em paralelo após a Phase 2.
- **Polish (Phase 7)**: Depende da conclusão das Trilhas A e B desejadas.

### Within Each User Story

- Contratos e funções puras (`T009`, `T010`, `T014`) antes da integração de interface (`T011`, `T012`, `T015`).
- Serviços e endpoints de criação/disparo (`T018`, `T019`) antes da retenção e tela de espera no cliente (`T020`, `T021`).
- Endpoints de decisão e status (`T023`–`T026`) com transações atômicas antes do painel administrativo in-app (`T027`).

### Parallel Opportunities

- **Setup**: `T003` (`firebase.json`) e `T004` (`public/sw.js`) podem rodar em paralelo após/junto com `T002`.
- **Foundational**: `T005` (`firestore.rules` via `firestore-rules-author`), `T006` (`src/App.jsx`), `T007` (`functions/src/approvalService.js`) e `T008` (`functions/src/notificationService.js`) atuam em arquivos distintos e podem ser executadas em paralelo.
- **Entre Trilhas**: Após Phase 2, um desenvolvedor pode trabalhar em `US1`/`US2` (`src/App.jsx`) enquanto outro desenvolve o backend de `US3`/`US4` (`functions/src/*`).

---

## Parallel Example: Foundational + Trilha B Backend

```text
# Em paralelo na Phase 2 (arquivos distintos):
Task: "T005 Delegar firestore.rules ao subagente firestore-rules-author"
Task: "T006 [P] Definir constantes canônicas DEFAULT_PERIOD_CONFIG em src/App.jsx"
Task: "T007 [P] Criar functions/src/approvalService.js (tokens SHA-256 + Admin SDK)"
Task: "T008 [P] Criar functions/src/notificationService.js (E-mail + WhatsApp/SMS +5511947152652)"
```

---

## Implementation Strategy

### MVP First (Entrega Incremental Recomendada)

1. Concluir **Phase 1 (Setup)** + **Phase 2 (Foundational)**.
2. **Incremento MVP 1 (Trilha A — Periodização Dinâmica)**: Concluir **Phase 3 (`US1`) + Phase 4 (`US2`)** para habilitar imediatamente períodos flexíveis de `7..365` dias com validação matemática `0%` de divergência.
3. **Incremento MVP 2 (Trilha B — Controle de Acesso)**: Concluir **Phase 5 (`US3`) + Phase 6 (`US4`)** para ativar retenção `"Pendente de Aprovação"`, notificação por E-mail + WhatsApp/SMS `(11) 94715-2652`, aprovação por link/comando único e liberação automática em tempo real.
4. Concluir **Phase 7 (Polish, Quickstart E2E, Deploy Firebase & GitHub)**.

---

## Notes

- Todas as alterações em `firestore.rules` DEVEM ser delegadas ao subagente `firestore-rules-author` (`T005`).
- O envio real em produção para E-mail e SMS/WhatsApp `(11) 94715-2652` requer o projeto `hyrox-simulado-26d` no plano Firebase Blaze com segredos configurados via Secret Manager (`T031`).
- Validação em homologação local pode ser executada integralmente via Firebase Emulator Suite + Painel do Administrador antes da publicação em produção (`T029`).
