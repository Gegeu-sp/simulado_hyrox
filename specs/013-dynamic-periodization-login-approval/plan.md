# Implementation Plan: Orquestração Dinâmica de Periodização e Fluxo de Aprovação de Login

**Branch**: `013-dynamic-periodization-login-approval` | **Date**: 2026-12-03 | **Spec**: [spec.md](file:///c:/Users/MUSCULAÇÃO/Documents/Artigos/hyrox_simulado/specs/013-dynamic-periodization-login-approval/spec.md)

**Input**: Feature specification from `/specs/013-dynamic-periodization-login-approval/spec.md`

## Summary

Arquitetar dois pilares evolutivos no **HYROX Periodização**:
1. **Orquestração e Periodização Dinâmica (`7` a `365` dias)**: Substituir a dependência exclusiva do array fixo de 26 dias por um motor determinístico de geração proporcional em 4 fases (*Base / Calibração* 30%, *Sobrecarga / Pico* 30%, *Específico* 25%, *Polimento / Competitivo* 15%) usando o **Método do Maior Resto**, mantendo o ciclo canônico de 26 dias como preset `HYROX_26D` e garantindo consistência matemática *bottom-up* (`0` dias e `0%` de divergência entre sessões, fases e total do ciclo).
2. **Fluxo de Aprovação de Login e Controle de Acesso**: Introduzir retenção preventiva em estado **`Pendente de Aprovação`** via backend serverless em **Firebase Cloud Functions v2** (`/api/auth-approval/*`), disparando notificações simultâneas ao Administrador por **E-mail** (Resend/SMTP) e **SMS / WhatsApp para `(11) 94715-2652`** (Twilio / Meta WhatsApp API) com links **GET → POST** de uso único (protegidos contra link-preview bots por tokens SHA-256) e atualização automática transparente na tela de espera do usuário em `<= 3s`.

## Technical Context

**Language/Version**: Frontend em JavaScript ES2022+ (React 18 pré-compilado para JS nativo sem `@babel/standalone`); Backend serverless em Node.js 20 (Firebase Cloud Functions v2)  
**Primary Dependencies**: React 18 UMD, Tailwind CSS via CDN, Lucide SVG inline; Backend com `firebase-functions/v2`, `firebase-admin`, cliente REST Resend/SMTP para E-mail e Twilio Messaging API para WhatsApp/SMS (`+5511947152652`)  
**Storage**: `localStorage` (`hyrox_period_config` e fallback offline), Cloud Firestore (`hyrox_profiles/{syncCode}`, `login_approval_requests`, `login_approval_tokens`, `trusted_sessions`, `admin_access_config`) e Firebase Authentication  
**Testing**: Script de compilação V8 (`build_production_html.js`) expandido com matriz matemática de periodização (`7..365` dias) + suíte de integração em Node.js / Firebase Emulator Suite para fluxo completo de aprovação, uso único e expiração  
**Target Platform**: Web & Mobile PWA (`https://hyrox-simulado-26d.web.app`), compatível com desktop, Android e iOS  
**Project Type**: Aplicação Web PWA client-side pré-compilada + backend serverless Firebase Cloud Functions v2 sob `/api/auth-approval/*`  
**Performance Goals**: Recálculo e auditoria de periodização dinâmica em `< 20ms`; disparo de notificações ao Administrador em `< 10s`; atualização automática da tela pendente em `<= 3s` após decisão  
**Constraints**: Zero aumento excessivo no bundle HTML; chaves secretas de E-mail/SMS/WhatsApp isoladas exclusivamente no Firebase Secret Manager; envio externo via Cloud Functions v2 requer plano **Firebase Blaze** em produção (com fallback de emulador/aprovação in-app durante homologação)  
**Scale/Scope**: Ciclos de `7` a `365` dias, até 50 perfis por banco de conta e fluxo seguro de controle de acesso por usuário/dispositivo

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

### Avaliação Pré e Pós-Design frente a `.specify/memory/constitution.md` (v1.0.0)

- **I. Fidelidade Científica e Regulamentar HYROX (INVIOLÁVEL)**: **CONFORME (com Emenda `MINOR` planejada `1.0.0 → 1.1.0`)**.
  - A Constituição v1.0.0 menciona o ciclo canônico de 26 dias (`10/11 a 05/12`). O preset `HYROX_26D` preserva 100% literalmente a estrutura original `[6, 7, 7, 6]` e as regras oficiais HYROX Singles 2026/27, enquanto a expansão para `7..365` dias mantém intacta a proporção *Endurance-Led, Strength-Protected* (6:1) e o corte de volume de ~55% no *Tapering*. Na etapa de `/speckit-implement`, uma emenda `MINOR` documentará o suporte a períodos configuráveis mantendo o ciclo de 26 dias como predefinição canônica.
- **II. Prescrição Dinâmica e Individualizada**: **PASS**. As sessões geradas dinamicamente mantêm o cálculo em tempo real por `1RM`, `GRP`, zonas `Z1–Z5` e nutrição `g/kg`.
- **III. Arquitetura Offline-First e Persistência Local Imediata**: **PASS (com justificativa de segurança para novos logins)**.
  - O módulo de periodização dinâmica opera 100% *offline-first* no navegador após autenticado. Para o módulo de Controle de Acesso, logins novos/não confiáveis exigem validação online do Administrador por princípio de segurança; uma vez aprovado como **Sessão Confiável** (padrão 7 dias), o atleta mantém acesso offline na academia normalmente.
- **IV. Monitorização de Carga Interna (sRPE) e Prontidão Fisiológica**: **PASS**. A agregação *bottom-up* garante precisão exata de `sRPE` em todas as durações configuradas.
- **V. Interface Tática de Alta Legibilidade e Usabilidade em Treino**: **PASS**. A interface de orquestração, calendário, auditoria matemática e tela de espera seguem o *Pro Dark Mode*, alto contraste e terminologia estritamente em Português do Brasil (`rounds`, `esteira`, `quadril`, `celular`).

## Project Structure

### Documentation (this feature)

```text
specs/013-dynamic-periodization-login-approval/
├── plan.md                                  # Este arquivo (output /speckit-plan)
├── research.md                              # Decisões arquiteturais (Phase 0)
├── data-model.md                            # Entidades e estados (Phase 1)
├── quickstart.md                            # Guia de validação ponta a ponta (Phase 1)
└── contracts/
    ├── periodization-orchestrator.ts        # Contrato do motor matemático de periodização
    └── login-approval-api.yaml              # Especificação OpenAPI 3.1 da API de aprovação
```

### Source Code (repository root)

```text
src/
└── App.jsx                                  # Motor de Periodização Dinâmica + UI Orquestrador + Tela Pendente/Admin Aprovação

functions/                                   # Novo módulo Firebase Cloud Functions v2 (Node.js 20)
├── package.json
└── src/
    ├── index.js                             # Endpoints /api/auth-approval/* (request, status, cancel, decide, webhook, admin)
    ├── approvalService.js                   # Geração de tokens SHA-256 e transações atômicas Firestore
    └── notificationService.js               # Disparo paralelo E-mail (Resend/SMTP) + SMS/WhatsApp (+5511947152652)

public/
├── index.html                               # Bundle pré-compilado de produção
├── sw.js                                    # Service Worker PWA (network-first para / e bypass para /api/*)
├── manifest.json
└── icon.svg

firebase.json                                # Hosting rewrites (/api/auth-approval/** -> function) + functions config
firestore.rules                              # Regras atualizadas via subagente obrigatório firestore-rules-author
```

**Structure Decision**: Manter o frontend monolítico leve em `src/App.jsx` (pré-compilado para `public/index.html`) para preservar boot `< 100ms`, adicionando exclusivamente o diretório `functions/` em Node.js 20 no mesmo projeto Firebase (`hyrox-simulado-26d`) para isolar com segurança tokens de uso único e credenciais de E-mail/WhatsApp/SMS.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| Generalização do ciclo fixo de 26 dias para duração configurável (`7..365` dias) | Usuário (treinador/administrador) precisa definir livremente data inicial/final ou duração em semanas mantendo consistência matemática exata | Manter 26 dias fixos não atende ao requisito funcional `FR-001` a `FR-007` de orquestração dinâmica por período |
| Adição de backend serverless em `functions/` (Cloud Functions v2) e validação online em novos logins | Exigido para ocultar chaves de API (E-mail e SMS/WhatsApp `(11) 94715-2652`), validar tokens de uso único sem adulteração pelo cliente e impedir auto-aprovação no navegador | Fluxo apenas no cliente exporia segredos no HTML público e permitiria qualquer usuário gravar `status: APROVADO` no Firestore |
