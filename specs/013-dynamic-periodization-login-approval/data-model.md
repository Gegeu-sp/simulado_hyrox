# Phase 1 Data Model: Orquestração Dinâmica de Periodização e Controle de Acesso

**Feature**: `013-dynamic-periodization-login-approval` | **Date**: 2026-12-03 | **Spec**: [spec.md](file:///c:/Users/MUSCULAÇÃO/Documents/Artigos/hyrox_simulado/specs/013-dynamic-periodization-login-approval/spec.md)

---

## Módulo 1 — Orquestração e Periodização Dinâmica (Estado do Atleta / Local + Sync)

Persistido localmente sob a chave `hyrox_period_config`, dentro de cada registro em `athletesDatabase` e sincronizado atomicamente em `hyrox_profiles/{syncCode}`.

### 1.1 `PeriodConfig`
| Campo | Tipo | Regras de Validação & Padrões |
|---|---|---|
| `startDate` | `string` (`YYYY-MM-DD`) | Data inicial inclusiva do ciclo (padrão preset: `2026-11-10`). |
| `endDate` | `string` (`YYYY-MM-DD`) | Data final inclusiva do ciclo / Dia Alvo (padrão preset: `2026-12-05`). Deve ser `> startDate`. |
| `totalDays` | `number` (int) | Duração inclusiva em dias (`7 <= totalDays <= 365`). Padrão `26`. |
| `inputMode` | `'DATES' \| 'DAYS' \| 'WEEKS'` | Modo usado na última edição pelo treinador; sincroniza os demais campos automaticamente. |
| `preset` | `'HYROX_26D' \| 'CUSTOM'` | `HYROX_26D` usa exatamente `[6, 7, 7, 6]` preservando o protocolo canônico de 26 dias. |
| `phaseWeights` | `{ base: number, overload: number, specific: number, tapering: number }` | Pesos proporcionais padrão: `{ base: 0.30, overload: 0.30, specific: 0.25, tapering: 0.15 }`. Soma `=== 1.0`. |
| `updatedAt` | `string` (ISO 8601) | Timestamp da última reconfiguração do período. |

### 1.2 `GeneratedPhase` (derivado em memória / `useMemo`)
| Campo | Tipo | Descrição |
|---|---|---|
| `id` | `1 \| 2 \| 3 \| 4` | Ordem sequencial da fase/microciclo. |
| `key` | `'BASE' \| 'OVERLOAD' \| 'SPECIFIC' \| 'TAPERING'` | Identificador canônico da fase. |
| `title` | `string` | Título descritivo em pt-BR (ex.: `Fase 1: Base e Calibração`). |
| `startDate` | `string` (`YYYY-MM-DD`) | Data de início exata dentro do ciclo. |
| `endDate` | `string` (`YYYY-MM-DD`) | Data de término exata dentro do ciclo. |
| `dateRangeLabel` | `string` | Rótulo formatado (`DD/MM a DD/MM (X dias)`). |
| `durationDays` | `number` (int) | Duração alocada pelo Método do Maior Resto (`>= 1`; Fase 4 `>= 2`). |
| `targetPct` | `number` | Percentual alvo configurado (`30`, `30`, `25`, `15`). |
| `actualPct` | `number` | Percentual real calculado (`round(durationDays / totalDays * 1000) / 10`). |
| `volumeRel` | `number` | Fator relativo de volume da fase (`85`, `100`, `75`, `45`). |
| `intensitySpec` | `number` | Fator relativo de intensidade específica (`85`, `95`, `100`, `90`). |
| `focus` | `string` | Diretriz fisiológica da etapa. |
| `color` | `string` | Classe de gradiente cromático da UI. |
| `totals` | `PhaseTotals` | Totais agregados **bottom-up** exclusivamente das sessões da fase (`sessionCount`, `activeDays`, `restDays`, `totalDurationMin`, `totalDistanceKm`, `totalPlannedSRPE`, `avgPlannedRPE`). |

### 1.3 `GeneratedWorkoutDay` (derivado em memória / `useMemo`)
| Campo | Tipo | Descrição |
|---|---|---|
| `dayNum` | `number` (int) | Dia sequencial `1..totalDays`. |
| `date` | `string` (`DD/MM`) | Data formatada para exibição. |
| `isoDate` | `string` (`YYYY-MM-DD`) | Data ISO única no ciclo. |
| `weekday` | `string` | Dia da semana em Português do Brasil (`Segunda-feira`..`Domingo`). |
| `microcycle` | `1 \| 2 \| 3 \| 4` | ID da fase proprietária. |
| `phaseKey` | `'BASE' \| 'OVERLOAD' \| 'SPECIFIC' \| 'TAPERING'` | Chave da fase proprietária. |
| `type` | `string` | Título da sessão (último dia = `DIA ALVO / SIMULADO OFICIAL HYROX`). |
| `category` | `'STRENGTH' \| 'AEROBIC' \| 'COMPROMISED' \| 'ERG_CAPACITY' \| 'SPEED' \| 'SIMULATION' \| 'REST' \| 'RACE_DAY'` | Categoria fisiológica da sessão. |
| `loadIndex` | `number` | Índice de estresse `0..10`. |
| `durationMin` | `number` | Duração planejada em minutos (`0` em descanso absoluto). |
| `plannedDistanceKm` | `number` | Distância de corrida planejada em quilômetros (`km`). |
| `plannedRPE` | `number` | PSE Borg planejada (`0` em descanso, `loadIndex + 9` nos dias ativos). |
| `plannedSRPE` | `number` | Carga interna planejada (`durationMin * plannedRPE` em UA). |
| `volumeDesc` | `string` | Descrição consolidada de volume/duração para UI e PDF 9:16. |
| `targetZone` | `string` | Zona cardiovascular alvo (`Z1` a `Z5` / Força / Descanso). |
| `nutritionType` | `'LOW' \| 'MODERATE' \| 'HIGH' \| 'CARB_LOAD' \| 'RACE_DAY'` | Perfil nutricional do dia para cálculo automático de `g/kg`. |
| `blocks` | `Array<WorkoutBlock>` | Blocos detalhados com cargas `1RM` e `usesRW`. |
| `coachTip` | `string` | Orientação tática da sessão. |

### 1.4 `PeriodizationMathAudit` (derivado em memória / `useMemo`)
| Campo | Tipo | Invariante Exigido |
|---|---|---|
| `isValid` | `boolean` | `true` somente quando todos os deltas são exatamente `0`. |
| `totalDays` / `sumPhaseDays` / `daysDelta` | `number` | `daysDelta === 0` (`sumPhaseDays === totalDays`). |
| `totalSRPE` / `sumPhaseSRPE` / `sRpeDelta` | `number` | `sRpeDelta === 0` (diferença entre soma dos dias e soma das fases). |
| `totalDistanceKm` / `distanceDelta` | `number` | `distanceDelta === 0` (precisão `0.1 km`). |
| `totalDurationMin` / `durationDelta` | `number` | `durationDelta === 0`. |
| `activeDays` / `restDays` | `number` | `activeDays + restDays === totalDays`. |
| `enduranceRatioPct` | `number` | Proporção aeróbica planejada (~75% a 85%, aderente ao modelo 80/20). |
| `taperingVolumeDropPct` | `number` | Redução percentual média de volume na Fase 4 face à Fase 2 (`~45%–55%`). |

---

## Módulo 2 — Fluxo de Aprovação de Login e Controle de Acesso (Cloud Firestore)

### 2.1 Coleção `login_approval_requests/{requestId}`
| Campo | Tipo | Descrição / Regras |
|---|---|---|
| `requestId` | `string` | UUID v4 identificador da tentativa de acesso. |
| `shortCode` | `string` | Código curto alfanumérico (ex.: `HX-4829`) para comandos rápidos `APROVAR HX-4829` / `NEGAR HX-4829`. |
| `uid` | `string` | UID do usuário autenticado via Firebase Auth. |
| `email` | `string` | E-mail normalizado do solicitante. |
| `displayName` | `string` | Nome completo do solicitante. |
| `requestedAt` | `string` (ISO 8601) | Data e hora UTC da tentativa. |
| `requestedAtBrasilia` | `string` | Data e hora formatadas em `America/Sao_Paulo` (ex.: `03/12/2026 15:20:00`). |
| `expiresAt` | `string` (ISO 8601) | `requestedAt + requestTtlMinutes` (padrão: `+15 min`). |
| `deviceSummary` | `string` | Resumo seguro de navegador/SO (ex.: `Chrome • Android`, máx. 80 chars). |
| `ipHash` | `string` | Hash SHA-256 truncado do IP de origem para auditoria sem expor PII bruta. |
| `status` | `'PENDENTE' \| 'APROVADO' \| 'NEGADO' \| 'EXPIRADO' \| 'CANCELADO'` | Estado atual da solicitação. |
| `channelsNotified` | `{ email: ChannelResult, whatsapp: ChannelResult, sms: ChannelResult }` | Registro do status de envio em cada canal (`SENT \| FAILED \| SKIPPED`, timestamp e mensagem de erro se houver). |
| `decision` | `{ action: 'APPROVE' \| 'DENY', decidedAt: string, decidedByChannel: string, trustDaysGranted: number } \| null` | Preenchido atomicamente na decisão final. |
| `trustedSessionId` | `string \| null` | ID da sessão confiável criada caso o Admin conceda confiança ao dispositivo. |

### 2.2 Coleção `login_approval_tokens/{tokenHash}` *(acesso exclusivo servidor via Admin SDK)*
| Campo | Tipo | Descrição / Regras |
|---|---|---|
| `tokenHash` | `string` | SHA-256 em hex do token opaco de 256 bits (nunca armazena o token bruto). |
| `requestId` | `string` | Referência para `login_approval_requests/{requestId}`. |
| `action` | `'APPROVE' \| 'DENY'` | Ação vinculada ao token específico. |
| `expiresAt` | `string` (ISO 8601) | Mesma expiração da solicitação (`+15 min`). |
| `consumedAt` | `string \| null` | Timestamp exato em que o token foi consumido. |
| `invalidatedAt` | `string \| null` | Invalidado automaticamente quando o token par ou a solicitação é finalizada/cancelada. |

### 2.3 Coleção `trusted_sessions/{sessionId}`
| Campo | Tipo | Descrição / Regras |
|---|---|---|
| `sessionId` | `string` | Identificador da sessão confiável aprovada. |
| `uid` | `string` | UID do usuário autorizado. |
| `deviceTokenHash` | `string` | Hash SHA-256 do token de dispositivo confiável armazenado no navegador do usuário aprovado. |
| `deviceSummary` | `string` | Dispositivo aprovado (ex.: `Chrome • Windows`). |
| `createdAt` | `string` (ISO 8601) | Data de emissão da confiança. |
| `expiresAt` | `string` (ISO 8601) | Data limite da confiança (padrão: `+7 dias`). |
| `revokedAt` | `string \| null` | Timestamp de revogação manual imediata pelo Administrador. |
| `grantedByRequestId` | `string` | Rastreio até a solicitação que originou a aprovação. |

### 2.4 Documento `admin_access_config/default`
| Campo | Tipo | Padrão |
|---|---|---|
| `adminUid` | `string` | UID da conta administrativa designada (bypass anti-bloqueio). |
| `adminEmail` | `string` | E-mail cadastrado do Administrador para alertas. |
| `adminPhoneE164` | `string` | `+5511947152652` (`(11) 94715-2652`). |
| `enableEmail` | `boolean` | `true` |
| `enableWhatsapp` | `boolean` | `true` |
| `enableSmsFallback` | `boolean` | `true` |
| `requestTtlMinutes` | `number` | `15` (min `5`, max `60`). |
| `resendCooldownSeconds` | `number` | `60` |
| `defaultTrustDays` | `number` | `7` (0 = apenas sessão única, até 30 dias). |

---

## Diagrama de Transição de Estados (`SolicitacaoAprovacaoLogin`)

```mermaid
stateDiagram-v2
    [*] --> PENDENTE: Credenciais validas sem Sessao Confiavel
    PENDENTE --> APROVADO: Admin confirma token APROVAR ou comando APROVAR codigo
    PENDENTE --> NEGADO: Admin confirma token NEGAR ou comando NEGAR codigo
    PENDENTE --> EXPIRADO: Excede 15 min sem decisao administrativa
    PENDENTE --> CANCELADO: Usuario cancela ou inicia nova tentativa de login
    APROVADO --> [*]
    NEGADO --> [*]
    EXPIRADO --> [*]
    CANCELADO --> [*]
```

---

## Previsão de Segurança em `firestore.rules`

> **Importante**: Durante a etapa `/speckit-implement`, toda modificação em `firestore.rules` será delegada obrigatoriamente ao subagente especialista **`firestore-rules-author`**.

- **`hyrox_profiles/{syncCode}`**: mantido compatível, adicionando suporte opcional validado para `periodConfig` (map com `startDate`, `endDate`, `totalDays`, `inputMode`, `preset`, `phaseWeights`).
- **`login_approval_requests/{requestId}`**: leitura permitida somente ao solicitante autenticado (`request.auth.uid == resource.data.uid`) ou ao Administrador (`isAdmin()`); **criação, atualização e exclusão via cliente estritamente proibidas (`if false`)** — manipuladas exclusivamente via Cloud Functions Admin SDK.
- **`login_approval_tokens/{tokenHash}`**: leitura e escrita via cliente totalmente bloqueadas (`allow read, write: if false`).
- **`trusted_sessions/{sessionId}`** e **`admin_access_config/{docId}`**: escrita via cliente bloqueada (`if false`); leitura restrita ao Administrador (ou próprio `uid` no caso de metadados de `trusted_sessions`).
