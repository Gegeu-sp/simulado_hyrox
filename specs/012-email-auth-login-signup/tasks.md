# Tasks: Feature 012 - Login e Cadastro de Usuário por E-mail

- [x] T001 Criar especificação (`spec.md`), plano (`plan.md`) e checklist em `specs/012-email-auth-login-signup/`
- [x] T002 Configurar `auth.providers.emailPassword` em `firebase.json`, obter Web App `apiKey` do projeto `hyrox-simulado-26d` e publicar Firebase Auth
- [x] T003 Implementar serviço de autenticação por e-mail (Firebase Identity Toolkit REST: `signUp`, `signInWithPassword`, `sendOobCode` p/ Esqueci minha senha, persistência p/ Lembrar de mim + fallback offline seguro)
- [x] T004 Construir interface responsiva `HyroxEmailAuthScreen` com temas Claro/Escuro, todos os campos, mostrar/ocultar senha, indicador de força de senha, confirmação de senha, Termos de Uso e 5 estados visuais
- [x] T005 Integrar conta autenticada ao `syncCode` orgânico Web ↔ Mobile, barra de perfil/logout no cabeçalho e preservação de compatibilidade com testes automatizados
- [x] T006 Compilar `public/index.html`, validar matriz completa + teste real de Cadastro e Login por E-mail no Firebase Auth, publicar no Firebase Hosting e enviar ao GitHub
