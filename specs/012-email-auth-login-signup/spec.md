# Feature Specification: Interface Moderna e Responsiva de Login e Cadastro de Usuário por E-mail

**Feature Branch**: `012-email-auth-login-signup`  
**Created**: 2026-11-30  
**Status**: Ready for Implementation  
**Input**: User description: "Crie uma interface moderna e responsiva de Login e Cadastro de Usuário por e-mail..."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Autenticação por E-mail e Senha (Tela de Login Moderna e Acessível) (Priority: P1)

Como atleta ou treinador acessando o **HYROX Periodização** na Web ou no Celular, quero fazer login com meu e-mail e senha em uma interface moderna, limpa e responsiva (com alternância de tema Escuro/Claro, botão de mostrar/ocultar senha, checkbox *"Lembrar de mim"*, link *"Esqueci minha senha"* e estado de carregamento no botão *"Entrar"*), para acessar minha periodização e meus atletas salvos automaticamente em qualquer dispositivo.

**Why this priority**: Permite identificar o usuário por conta de e-mail real, sincronizando automaticamente seus resultados Web ↔ Mobile sob o identificador único (`uid` / canal seguro da conta) e respeitando a persistência de sessão escolhida (*Lembrar de mim* em `localStorage` vs. sessão temporária em `sessionStorage`).

**Independent Test**:
1. Abrir a tela de Login e verificar campos visíveis com `<label>`, `type="email"` (`autoComplete="email"`), `type="password"` (`autoComplete="current-password"`), botão mostrar/ocultar senha, checkbox *"Lembrar de mim"* e link *"Esqueci minha senha"*.
2. Testar validação de campo vazio / e-mail inválido e tentativa com credenciais incorretas (exibindo feedback seguro genérico sem expor se o e-mail existe).
3. Realizar login válido, visualizar estados de *loading* → *sucesso* e entrar na aplicação com perfil e nuvem sincronizados ao usuário.

---

### User Story 2 - Cadastro de Novo Usuário com Medidor de Força de Senha e Termos (Priority: P1)

Como novo usuário, quero criar minha conta preenchendo Nome Completo, E-mail, Senha (com indicador visual em tempo real de força da senha e confirmação de senha) e aceite dos Termos de Uso e Política de Privacidade, com mensagens claras de erro abaixo de cada campo e estado de carregamento no botão *"Criar conta"*.

**Why this priority**: Garante onboarding seguro com senhas fortes, validação individualizada por campo (incluindo detecção de e-mail já cadastrado) e vinculação imediata do nome do atleta/treinador ao perfil sincronizado na nuvem.

**Independent Test**:
1. Alternar da tela de Login para Cadastro pelo link dedicado.
2. Digitar senhas progressivamente mais fortes e verificar a barra visual de 4 níveis (*Muito fraca*, *Fraca*, *Boa*, *Forte*) e os critérios atendidos.
3. Testar senhas divergentes, senha curta, e-mail inválido, falta de aceite dos Termos e e-mail duplicado, validando mensagens específicas abaixo de cada campo.
4. Concluir o cadastro com sucesso e verificar redirecionamento autenticado.

---

### User Story 3 - Recuperação de Senha ("Esqueci minha senha"), Alternância Tema Claro/Escuro e Acessibilidade (Priority: P2)

Como usuário, quero poder recuperar/redefinir minha senha pelo link *"Esqueci minha senha"*, alternar entre visual *Dark Mode* e *Light Mode* limpo/minimalista com bordas arredondadas, navegar integralmente via teclado (`Tab`, `Shift+Tab`, `Enter`, `Escape`) com alto contraste e visualizar os Termos de Uso / Política de Privacidade antes do aceite.

**Independent Test**: Acionar *"Esqueci minha senha"*, informar um e-mail válido e receber confirmação de envio/instruções sem expor dados sensíveis; testar navegação por teclado e foco visível em todos os controles.

---

## Requirements *(mandatory)*

### Stack & Estilo Visual
- **Stack**: React 18 + Tailwind CSS + Firebase Authentication (Email/Password REST/SDK com fallback offline criptografado via SHA-256).
- **Estilo Visual**: Clean, minimalista, bordas arredondadas (`rounded-2xl` / `rounded-xl`), micro-interações suaves e suporte a **Tema Escuro (*Pro Dark*) e Tema Claro (*Clean Light*)** com alternador visível.

### Requisitos da Tela de Login
- **FR-001**: Campo de E-mail (`type="email"`, `autoComplete="email"`) e Senha (`type="password"`, `autoComplete="current-password"`) com botão acessível de mostrar/ocultar senha (`aria-label`).
- **FR-002**: Checkbox `"Lembrar de mim"` (controla persistência duradoura em `localStorage` vs. `sessionStorage`) e link `"Esqueci minha senha"` funcional.
- **FR-003**: Botão principal `"Entrar"` com spinner/estado de carregamento (`loading`), desabilitado durante submissão, e link claro para alternar para a tela de Cadastro.

### Requisitos da Tela de Cadastro
- **FR-004**: Campos de Nome Completo (`autoComplete="name"`), E-mail (`type="email"`, `autoComplete="email"`), Senha (`autoComplete="new-password"`) com **indicador visual de força em 4 barras + critérios** e Confirmação de Senha com mostrar/ocultar.
- **FR-005**: Checkbox obrigatório de aceite dos **Termos de Uso** e **Política de Privacidade** (com modal de leitura rápida dos termos).
- **FR-006**: Botão principal `"Criar conta"` com estado de carregamento (`loading`) e link claro para voltar à tela de Login.

### UX, Segurança, Acessibilidade e Estados
- **FR-007**: Mensagens de erro claras e específicas posicionadas imediatamente abaixo de cada campo (`role="alert"`, `aria-invalid`, `aria-describedby`), cobrindo: nome incompleto, e-mail inválido, senha curta/fraca, confirmação divergente, e-mail já cadastrado e termos não aceitos.
- **FR-008**: Feedback visual seguro na autenticação falha (`"E-mail ou senha incorretos. Verifique suas credenciais e tente novamente."`) sem revelar se o e-mail existe ou não.
- **FR-009**: Todos os 5 estados de interface explicitamente representados: **padrão**, **foco** (`focus-visible:ring-2`), **erro** (borda/ícone/texto semântico), **carregando** (spinner + bloqueio de duplo clique) e **sucesso** (banner/check animado de confirmação).
- **FR-010**: Integração orgânica com o **HYROX Periodização**: ao autenticar, vincula automaticamente o `syncCode` exclusivo da conta do usuário (`user-<uid>`) para que Web e Mobile carreguem exatamente os mesmos dados salvos por e-mail, exibindo o usuário logado e botão `"Sair"` no cabeçalho (além de opção de acesso rápido local caso esteja sem internet no ginásio).

## Success Criteria *(mandatory)*

- **SC-001**: Cadastro e Login funcionam ponta a ponta em Web e Mobile, sincronizando automaticamente os dados do atleta vinculado ao e-mail autenticado.
- **SC-002**: 100% dos campos possuem `<label htmlFor>` visível, navegação por teclado funcional, contraste adequado em ambos os temas (Claro/Escuro) e validação individual abaixo de cada campo.
- **SC-003**: Compilação limpa (0 erros V8) + 100% de aprovação nos testes automatizados e deploy no Firebase Hosting + GitHub.
