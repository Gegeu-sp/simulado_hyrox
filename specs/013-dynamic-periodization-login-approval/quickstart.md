# Quickstart Validation Guide: Orquestração Dinâmica de Periodização & Fluxo de Aprovação de Login

**Feature**: `013-dynamic-periodization-login-approval` | **Date**: 2026-12-03  
**Data Model**: [data-model.md](file:///c:/Users/MUSCULAÇÃO/Documents/Artigos/hyrox_simulado/specs/013-dynamic-periodization-login-approval/data-model.md)  
**Contracts**: [periodization-orchestrator.ts](file:///c:/Users/MUSCULAÇÃO/Documents/Artigos/hyrox_simulado/specs/013-dynamic-periodization-login-approval/contracts/periodization-orchestrator.ts) | [login-approval-api.yaml](file:///c:/Users/MUSCULAÇÃO/Documents/Artigos/hyrox_simulado/specs/013-dynamic-periodization-login-approval/contracts/login-approval-api.yaml)

Este guia descreve os cenários executáveis para validar integralmente ambos os módulos após a implementação.

---

## 1. Pré-requisitos de Ambiente

- **Runtime**: Node.js `>= 20` e Firebase CLI (`npx -y firebase-tools@latest`).
- **Infraestrutura Cloud (para disparo real de mensagens)**:
  - Projeto Firebase `hyrox-simulado-26d` habilitado no plano **Firebase Blaze** (necessário para Cloud Functions v2 realizarem chamadas HTTP externas para APIs de E-mail e SMS/WhatsApp).
  - Segredos configurados no Firebase Secret Manager:
    - `RESEND_API_KEY` (ou credenciais SMTP equivalentes) e e-mail remetente verificado;
    - `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_WHATSAPP_FROM` e `TWILIO_SMS_FROM` configurados para envio ao número `+5511947152652` (`(11) 94715-2652`).
- **Desenvolvimento Local**: Firebase Local Emulator Suite (`auth`, `firestore`, `functions`, `hosting`) permite validar todo o fluxo ponta a ponta sem custos antes de ativar credenciais produtivas.

---

## 2. Cenários de Validação — Módulo 1 (Orquestração & Periodização Dinâmica)

1. **Matriz Matemática de Durações (`7` a `365` dias)**:
   - Executar o script de compilação e validação contra as durações `[7, 14, 19, 26, 37, 42, 56, 90, 180, 365]`.
   - **Resultado esperado**: Para 100% dos casos em `PeriodizationMathAudit`:
     - `isValid === true`;
     - `daysDelta === 0` (`sumPhaseDays === totalDays`);
     - `sRpeDelta === 0`, `distanceDelta === 0`, `durationDelta === 0`;
     - No preset `HYROX_26D`, as durações das fases são exatamente `[6, 7, 7, 6]`;
     - No último dia (`dayNum === totalDays`), a sessão é `RACE_DAY` e a fase final possui redução de volume coerente com *Tapering* (~45%–55% da carga de pico).
2. **Sincronização Bidirecional na Interface Web/Mobile**:
   - Na aba **Orquestração / Calendário**, alterar Data Final de `+25` dias para `+41` dias (42 dias / 6 semanas) e conferir atualização imediata da Duração em Semanas (`6 semanas`) e do resumo auditado.
   - Alterar Duração para `8 semanas` (`56 dias`) e confirmar recálculo automático da Data Final e das 4 fases.
   - Tentar informar Data Final anterior à Data de Início ou `< 7` dias e confirmar bloqueio com mensagem de validação inline.
3. **Preservação de Treinos Confirmados**:
   - Confirmar um treino no Dia 1 e em seguida redimensionar o ciclo de `26` para `35` dias.
   - **Resultado esperado**: O sistema exibe alerta de confirmação e preserva o registro confirmado sem perda silenciosa.

---

## 3. Cenários de Validação — Módulo 2 (Fluxo de Aprovação de Login)

1. **Retenção Preventiva + Disparo Multi-Canal**:
   - Autenticar com e-mail e senha válidos de uma conta de usuário comum sem sessão confiável no dispositivo.
   - **Resultado esperado**: A interface entra em **`Pendente de Aprovação`** (`GET /api/auth-approval/status/{requestId}` ativo a cada `2,5s`), exibindo código da solicitação (`HX-XXXX`) e contador regressivo de `15:00`, sem renderizar nenhum dado protegido dos atletas.
   - Simultaneamente, o Administrador recebe notificação no E-mail cadastrado e/ou via SMS/WhatsApp em `(11) 94715-2652` contendo nome, e-mail, data/hora de Brasília, dispositivo e links diretos de **Aprovar** e **Negar**.
2. **Proteção contra Link-Preview & Uso Único com Liberação Automática**:
   - Realizar `GET /api/auth-approval/decide?token=...&action=APPROVE` (simulando bot de pré-visualização do WhatsApp).
   - **Resultado esperado**: A página de confirmação é exibida, mas o status da solicitação permanece `PENDENTE` (nenhum consumo acidental).
   - Confirmar via `POST /api/auth-approval/decide` (clicando no botão da página de confirmação).
   - **Resultado esperado**: Em até `5s`, a tela do usuário aguardando muda automaticamente para autenticada e carrega os dados da conta sem recarregar manualmente a página (`SC-006`).
   - Repetir a chamada com o mesmo token → retorna `409 Conflict` (*Solicitação já processada*).
3. **Negação Imediata & Comandos Rápidos via `(11) 94715-2652`**:
   - Iniciar novo login e enviar `NEGAR HX-XXXX` via webhook assinado (`/api/auth-approval/webhook/message`) ou clicar em **Negar**.
   - **Resultado esperado**: A tela do usuário exibe imediatamente aviso de **Acesso Negado pelo Administrador** e encerra a tentativa.
4. **Expiração, Sessão Confiável & Bypass do Administrador**:
   - Validar expiração após `15 minutos` (`410 Gone` ao tentar decidir após o prazo).
   - Validar que o segundo login no mesmo dispositivo aprovado com confiança (`trustDays = 7`) entra diretamente sem re-aprovação, e que a revogação no painel administrativo bloqueia o próximo acesso até nova aprovação.
   - Validar que o login da conta designada do próprio Administrador acessa diretamente sem auto-bloqueio.
