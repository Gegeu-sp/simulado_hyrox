# Implementation Plan: Salvamento Orgânico e Sincronização Automática Web ↔ Mobile

**Branch**: `011-organic-cloud-sync-web-mobile` | **Date**: 2026-11-30 | **Spec**: [spec.md](file:///c:/Users/MUSCULAÇÃO/Documents/Artigos/hyrox_simulado/specs/011-organic-cloud-sync-web-mobile/spec.md)

## Summary

Implementar um motor orgânico de sincronização bidirecional automática com o **Cloud Firestore** para que todo salvamento realizado na Web ou no Mobile reflita automaticamente em todos os aparelhos do mesmo atleta sem depender de sincronização manual:
1. **Pull-Before-Push Bootstrap**: Hidratação automática da nuvem ao abrir o site, bloqueando qualquer envio automático antes da leitura inicial para proteger contra sobrescrita por navegadores limpos.
2. **Smart Non-Destructive Athlete & Day Merge**: Mesclagem segura entre dados locais pré-existentes e nuvem no primeiro pareamento, unificando o mesmo atleta por `id`/nome normalizado e preservando todos os dias confirmados, seguida de replicação fiel baseada em `updatedAt`.
3. **Auto-Push Orgânico (`keepalive: true`)**: Salvamento automático na nuvem a cada alteração de treino, zona, velocidade, peso, 1RM ou ficha de atleta (imediato em confirmações + debounce de 900ms em digitação).
4. **Auto-Pull em Foco / Desbloqueio / Reconexão / Polling Leve (18s)**: Atualização automática da tela no celular ou PC sempre que outro aparelho salvar novos resultados.
5. **Link Direto (`?sync=...&athlete=...`) & PWA Service Worker `v5`**: Garante atualização imediata do cache mobile e abertura direta no perfil exato do atleta.
