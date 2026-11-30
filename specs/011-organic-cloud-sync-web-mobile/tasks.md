# Tasks: Feature 011 - Salvamento Orgânico Web ↔ Mobile

- [x] T001 Criar especificação (`spec.md`), plano (`plan.md`) e checklist em `specs/011-organic-cloud-sync-web-mobile/`
- [x] T002 Implementar sanitização `toFirestoreValue` (anti-NaN), snapshot atômico em `buildAthleteSyncSnapshot` e leitura de `?sync=` / `?athlete=` na URL em `src/App.jsx`
- [x] T003 Implementar motor `mergeCloudAndLocalSnapshots` (Pull-Before-Push + mesclagem segura por atleta e por dia confirmado) em `src/App.jsx`
- [x] T004 Implementar Auto-Push orgânico com debounce (`700ms` + flush imediato em `pagehide`/`visibilitychange`) com `keepalive: true` em `src/App.jsx`
- [x] T005 Implementar Auto-Pull reativo ao abrir o app, ao retomar foco/visibilidade (`focus`, `visibilitychange`, `online`) e polling leve a cada 18s em `src/App.jsx`
- [x] T006 Atualizar indicador de status orgânico no cabeçalho, botão de Link Direto p/ Celular e atualizar `public/sw.js` para `hyrox-periodizacao-pwa-v5`
- [x] T007 Compilar `public/index.html`, validar matriz completa + testar sincronização real contra Cloud Firestore e publicar no Firebase Hosting + GitHub
