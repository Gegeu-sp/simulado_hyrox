# Feature Specification: Salvamento Orgânico e Sincronização Automática em Tempo Real Web ↔ Mobile

**Feature Branch**: `011-organic-cloud-sync-web-mobile`  
**Created**: 2026-11-30  
**Status**: Ready for Implementation  
**Input**: User description: "Preciso que o salvamento precisa acontecer em todos os lugares tanto web quanto mobile e não é isso que está acontecendo então quando eu abro o meu no celular não aparece os resultados salvos que está sendo acontecido quando é salvo em outro lugar então o que aparecer em um do mesmo atleta precisa aparecer em todos tá precisa ver aí uma parte orgânica de para que o salvamento aconteça tá"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Salvamento Orgânico Automático na Nuvem em Qualquer Alteração (Web & Mobile) (Priority: P1)

Como treinador ou atleta utilizando o **HYROX Periodização** no computador (Web) ou no celular (Mobile PWA), preciso que toda alteração ou resultado salvo de um atleta (conclusão de treino, velocidade/zona usada, RPE, 1RMs, peso, pace GRP, cadastro ou edição de atletas no banco de dados) seja salvo automaticamente não apenas no navegador local, mas também na nuvem (**Cloud Firestore**), sem precisar clicar manualmente em botões de sincronização.

**Why this priority**: Anteriormente, o auto-save gravava apenas no `localStorage` isolado de cada navegador/aparelho. Como o envio para o Cloud Firestore exigia ação manual, os dados salvos no PC nunca chegavam automaticamente ao celular e vice-versa.

**Independent Test**: Abrir o site no navegador Web, confirmar os dados de um dia de treino (ou alterar peso/1RM/zona de corrida de um atleta) e verificar que o indicador de nuvem no topo muda automaticamente para **"☁️ Sincronizado (Web & Mobile)"** em menos de 1,5 segundo, persistindo o documento atualizado no Cloud Firestore.

---

### User Story 2 - Hidratação Automática ao Abrir no Celular ou Retomar Foco, Sem Sobrescrever Dados Reais (Priority: P1)

Como utilizador abrindo o aplicativo no celular (ou em outro navegador/computador), preciso que o sistema busque automaticamente os resultados mais recentes na nuvem logo ao abrir (antes de qualquer gravação automática), bem como ao desbloquear a tela / voltar para a aba (`visibilitychange`, `focus`, `online`) e periodicamente em segundo plano, exibindo exatamente os mesmos resultados do mesmo atleta em todos os aparelhos.

**Why this priority**: Se um aparelho novo (com `localStorage` vazio) enviasse dados antes de baixar da nuvem, apagaria o progresso salvo no outro dispositivo. O motor orgânico deve hidratar primeiro da nuvem, mesclar de forma inteligente por atleta e por dia confirmado, e manter todos os dispositivos espelhados continuamente.

**Independent Test**:
1. Salvar resultados do atleta no navegador A (Web).
2. Abrir `https://hyrox-simulado-26d.web.app` em um contexto limpo simulando o celular (navegador B sem `localStorage`).
3. Verificar que, sem clicar em nenhum botão, os treinos concluídos, velocidades, zonas, 1RMs e fichas de atletas aparecem automaticamente no navegador B em conformidade total com o navegador A.

---

### User Story 3 - Identidade Unificada por Atleta e Link Direto para Celular / WhatsApp (Priority: P2)

Como treinador ou atleta, quero que o canal padrão funcione organicamente de imediato entre Web e Mobile, que registros do mesmo atleta criados em dispositivos diferentes sejam unificados sem perda de treinos confirmados, e que exista um botão rápido de **Link Direto Sincronizado (`?sync=...&athlete=...`)** para abrir exatamente a mesma ficha no celular com 1 toque.

**Independent Test**: Clicar em copiar/compartilhar link direto para celular ou abrir a URL padrão e verificar que o `syncCode` e o `activeAthleteId` sincronizam o mesmo atleta instantaneamente.

---

## Requirements *(mandatory)*

- **FR-001 (Hidratação Inicial Segura — Pull Before Push)**: Ao iniciar a aplicação em qualquer dispositivo (Web ou Mobile), o sistema DEVE consultar primeiro o documento `hyrox_profiles/{syncCode}` no Cloud Firestore antes de liberar o auto-push, impedindo que um navegador recém-aberto sobrescreva dados reais salvos na nuvem.
- **FR-002 (Mesclagem Inteligente Não-Destrutiva por Atleta e por Dia)**: Na sincronização inicial e em reconexões offline→online, o sistema DEVE mesclar os registros de atletas (por `id` e nome normalizado) preservando treinos confirmados (`completedDays` e `dayLogs` com `confirmedAt`) quando um dispositivo já possuía dados locais prévios ainda não enviados, e aplicando fielmente o estado mais recente (`updatedAt`) nas atualizações subsequentes.
- **FR-003 (Auto-Push Orgânico com Debounce + Envio Imediato em Ações Críticas)**: Qualquer alteração em `completedDays`, `dayLogs`, `divisionKey`, `athleteWeight`, `goalPace`, `runningZonesKmh`, `oneRMs`, `customPcts`, `roxzoneTargetSec`, `fractionationProfile`, `activeAthleteId` ou `athletesDatabase` DEVE disparar salvamento automático no Cloud Firestore (imediato ao clicar em confirmar/salvar treino ou criar/editar atleta, e com debounce de ~900ms em edições contínuas, utilizando `keepalive: true`).
- **FR-004 (Sincronização Reativa em Tempo Real entre Telas)**: O sistema DEVE escutar `visibilitychange`, `focus`, `online` e executar verificação leve periódica (a cada 15–20s enquanto visível) para puxar automaticamente alterações salvas em outro dispositivo quando `cloud.updatedAt > lastAppliedUpdatedAt`.
- **FR-005 (Atomicidade de `athletesDatabase` no Snapshot & Sanitização Numérica)**: `buildAthleteSyncSnapshot` DEVE injetar os dados atuais do atleta ativo dentro do array `athletesDatabase` no momento exato da serialização e sanitizar quaisquer valores `NaN`/`Infinity` em `toFirestoreValue` para garantir zero falhas HTTP 400/403.
- **FR-006 (Indicador Visual Orgânico no Topo + Suporte a `?sync=` e `?athlete=` na URL + Atualização PWA `v5`)**: Exibir no cabeçalho o status em tempo real da nuvem (`Sincronizando...`, `Salvo Web & Mobile`, `Offline - Guardado Local`), suportar parâmetros de URL para abertura direta no celular e atualizar o cache do Service Worker (`public/sw.js`) para `v5`.

## Success Criteria *(mandatory)*

- **SC-001**: Resultados salvos na Web aparecem automaticamente ao abrir o app no Mobile (e vice-versa) em até 2 segundos, com zero cliques manuais necessários.
- **SC-002**: Abrir o app em um celular novo com `localStorage` zerado restaura 100% dos dados da nuvem e nunca apaga dados existentes no Cloud Firestore.
- **SC-003**: Teste ponta a ponta real contra o endpoint Cloud Firestore (`hyrox-simulado-26d`) confirma gravação (`PATCH`) e leitura (`GET`) HTTP 200 com paridade total de dados do atleta.
