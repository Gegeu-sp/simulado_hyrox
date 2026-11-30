# Implementation Plan: Login e Cadastro de Usuário por E-mail (React + Tailwind + Firebase Auth)

**Branch**: `012-email-auth-login-signup` | **Date**: 2026-11-30 | **Spec**: [spec.md](file:///c:/Users/MUSCULAÇÃO/Documents/Artigos/hyrox_simulado/specs/012-email-auth-login-signup/spec.md)

## Summary

Implementar uma interface moderna, limpa, acessível e responsiva de **Login, Cadastro e Recuperação de Senha por E-mail** em React 18 + Tailwind CSS (com suporte a tema Claro/Escuro e bordas arredondadas), integrada ao **Firebase Authentication (Email/Password)** e sincronizada organicamente com o **Cloud Firestore** do **HYROX Periodização**:
1. Provisionar `auth.providers.emailPassword = true` em `firebase.json`, garantir Web App SDK config no projeto `hyrox-simulado-26d` e publicar a configuração de Auth.
2. Construir componente completo `HyroxEmailAuthPortal` com:
   - Modos `LOGIN`, `SIGNUP` e `FORGOT_PASSWORD` + modal de **Termos de Uso & Política de Privacidade** + seletor **Tema Claro / Escuro**;
   - Todos os estados visuais (**padrão**, **foco**, **erro por campo**, **carregando** e **sucesso**);
   - Indicador visual de força de senha em 4 níveis + checklist em tempo real;
   - Botões de mostrar/ocultar senha independentes, checkbox *"Lembrar de mim"* (`localStorage` vs `sessionStorage`) e mensagens seguras sem vazamento de enumeração no login.
3. Integrar sessão autenticada ao motor de nuvem (`syncCode` derivado da conta de e-mail autenticada + migração não-destrutiva do progresso local na criação da conta + menu do usuário / botão `"Sair"` ou `"Entrar / Conta"` no cabeçalho).
