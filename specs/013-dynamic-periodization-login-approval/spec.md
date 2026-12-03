# Feature Specification: Orquestração Dinâmica de Periodização e Fluxo de Aprovação de Login

**Feature Branch**: `013-dynamic-periodization-login-approval`  
**Created**: 2026-12-03  
**Status**: Draft  
**Input**: User description: "Crie a especificação técnica e funcional para as seguintes funcionalidades do sistema: 1. Orquestração e Periodização de Treinamento (definir data início/fim ou duração em semanas/dias, cálculo automatizado proporcional das fases de base, específico, polimento/competitivo e consistência matemática estrita entre fases e tempo total); 2. Fluxo de Aprovação de Login (Controle de Acesso com estado Pendente de Aprovação, notificação imediata ao administrador por e-mail e/ou SMS/WhatsApp para (11) 94715-2652 com links/comandos de uso único para Aprovar/Negar e liberação ou bloqueio automático na tela do usuário)."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Definição de Período e Geração Proporcional das Fases de Periodização (Priority: P1)

Como treinador ou administrador do **HYROX Periodização**, preciso definir o período de preparação informando a **Data de Início e Data Final** — ou a **Data de Início e Duração Total (em semanas ou dias)** — para que o sistema calcule e gere automaticamente a divisão proporcional das fases da periodização (*Base / Calibração*, *Sobrecarga / Pico de Carga*, *Específico / Transições* e *Polimento / Competitivo — Tapering*) ajustada exatamente ao tempo disponível até o Dia Alvo / Competição.

**Why this priority**: Diferentes alunos e calendários competitivos possuem janelas de preparação distintas (por exemplo, 2 semanas, 26 dias padrão, 6 semanas, 12 semanas). Sem geração proporcional automatizada, o treinador precisaria calcular manualmente a transição entre fases, datas e volumes de cada microciclo.

**Independent Test**: Acessar o painel de Orquestração da Periodização, inserir Data de Início e Data Final (ou duração em semanas/dias), confirmar e verificar que todas as 4 fases são criadas sequencialmente sem lacunas nem sobreposições, com a soma exata dos dias igual à duração total e o último dia alocado como Dia Alvo / Competição.

**Acceptance Scenarios**:

1. **Given** um treinador configurando um novo ciclo com Data de Início e Data Final totalizando 42 dias (6 semanas), **When** solicita a geração da periodização, **Then** o sistema divide automaticamente os 42 dias nas fases proporcionais (*Base / Calibração*, *Sobrecarga / Pico de Carga*, *Específico / Transições* e *Polimento / Competitivo*), atribuindo datas exatas de calendário e somando exatamente 42 dias sem lacunas ou sobreposições.
2. **Given** um treinador optando por informar Data de Início e Duração Total em semanas (ex.: 8 semanas = 56 dias), **When** altera o campo de duração, **Then** o sistema calcula automaticamente a Data Final correspondente e recalcula proporcionalmente todas as fases e sessões de treino.
3. **Given** um período curto de preparação (ex.: 14 dias / 2 semanas), **When** o ciclo é gerado, **Then** o sistema adapta as proporções das fases de forma equilibrada, garantindo obrigatoriamente uma janela mínima de *Tapering* antes do Dia Alvo / Competição na data final.
4. **Given** a necessidade de retorno rápido ao modelo clássico, **When** o treinador aciona a predefinição padrão de 26 dias, **Then** o sistema aplica exatamente o ciclo canônico de 26 dias mantendo a estrutura original de 4 microciclos.

---

### User Story 2 - Consistência Matemática Estrita de Volume, Intensidade, Cargas e Sessões (Priority: P1)

Como treinador ou atleta, preciso que todos os cálculos de volume (distância em km e duração em minutos), intensidade (zonas fisiológicas e percentuais de carga de força), carga interna planejada (`sRPE` em Unidades Arbitrárias) e contagem de sessões sejam derivados diretamente das fases geradas e auditados matematicamente, garantindo zero divergência entre cada sessão diária, os subtotais das fases e o total global do período.

**Why this priority**: Divergências de arredondamento ou sessões órfãs comprometem o controle científico de carga (*Endurance-Led, Strength-Protected*), o corte progressivo de volume na fase de *Tapering* e a confiabilidade dos gráficos e planilhas enviadas ao aluno.

**Independent Test**: Alterar a duração de um ciclo (ex.: de 26 dias para 37 dias ou 40 dias) e verificar no resumo de validação matemática do ciclo que a soma dos dias das fases coincide com o total de dias, a soma do volume e da carga planejada das sessões de cada fase coincide exatamente com o subtotal da fase, e a soma das fases coincide exatamente com o total do período.

**Acceptance Scenarios**:

1. **Given** qualquer período válido gerado entre 7 e 365 dias (incluindo números ímpares ou primos, como 19, 26, 37 ou 53 dias), **When** os cálculos do ciclo são executados, **Then** a soma inteira dos dias de todas as fases é estritamente igual ao número total de dias do período (`0` dias de diferença).
2. **Given** as sessões distribuídas ao longo das fases geradas, **When** o treinador confere os totais de distância planejada (km), tempo total (minutos), carga interna (`sRPE`) e quantidade de sessões ativas e de descanso, **Then** a soma de todas as sessões dentro de cada fase iguala exatamente o subtotal exibido na fase, e a soma das fases iguala exatamente o total do ciclo (`0%` de divergência).
3. **Given** um ciclo em andamento alterado de 26 dias para 40 dias, **When** o recálculo é confirmado, **Then** todas as datas do calendário, limites de fase, redução de volume do Polimento (45% a 55% na fase final) e indicadores analíticos são atualizados de forma atômica, sem sessões órfãs ou valores residuais negativos.

---

### User Story 3 - Bloqueio Preventivo ("Pendente de Aprovação") e Notificação Imediata ao Administrador (Priority: P1)

Como administrador do sistema, quero que toda tentativa de login de um usuário com credenciais válidas fique inicialmente retida no estado **"Pendente de Aprovação"** (exceto sessões já confiáveis ou acesso do próprio administrador) e dispare imediatamente uma solicitação para meu e-mail cadastrado e/ou via SMS / WhatsApp para o número **(11) 94715-2652**, contendo os dados da tentativa e ações diretas de aprovação ou negação, para que nenhum terceiro acesse dados dos atletas sem minha autorização explícita.

**Why this priority**: Protege os dados sensíveis de desempenho, cargas e fichas de alunos contra acessos indevidos mesmo quando alguém possua ou descubra uma senha, garantindo controle total de entrada pelo administrador no celular ou e-mail.

**Independent Test**: Realizar uma tentativa de login com credenciais válidas de um usuário não confiável e verificar que o sistema mantém a tela no estado **"Pendente de Aprovação"** (sem exibir dados internos da aplicação) e dispara imediatamente a solicitação contendo nome, e-mail, data e hora exatas e links/comandos de **Aprovar** ou **Negar** para o e-mail do administrador e/ou SMS / WhatsApp `(11) 94715-2652`.

**Acceptance Scenarios**:

1. **Given** um usuário comum inserindo e-mail e senha válidos em um dispositivo sem sessão confiável ativa, **When** submete o login, **Then** o acesso é retido na tela **"Pendente de Aprovação"** sem expor nenhum dado do painel, e o sistema dispara imediatamente a notificação ao administrador via E-mail e/ou SMS / WhatsApp `(11) 94715-2652` com quem está tentando entrar, data e hora exatas e links/comandos únicos de **Aprovar** e **Negar**.
2. **Given** o próprio Administrador realizando login em sua conta administrativa designada, **When** suas credenciais são validadas, **Then** ele não fica preso em auto-aprovação e acessa o sistema diretamente segundo a política administrativa anti-bloqueio.
3. **Given** um usuário entrando a partir de um dispositivo e sessão confiável previamente aprovados e ainda dentro do prazo de validade, **When** suas credenciais são validadas, **Then** o acesso é liberado diretamente sem gerar nova solicitação pendente.

---

### User Story 4 - Decisão do Administrador (Aprovar / Negar) com Liberação ou Bloqueio Automático em Tempo Real (Priority: P1)

Como administrador, quero aprovar ou negar uma tentativa de login diretamente pelo link único ou comando rápido recebido no meu e-mail ou no WhatsApp/SMS `(11) 94715-2652`, de modo que a tela de espera do usuário seja liberada automaticamente após a aprovação ou bloqueada imediatamente após a negação, sem exigir que o usuário recarregue a página manualmente.

**Why this priority**: A utilidade prática do fluxo de aprovação depende de o administrador conseguir responder com um toque pelo celular/e-mail e o usuário receber a resposta automática na tela imediatamente, mantendo tokens estritamente de uso único.

**Independent Test**: Com um usuário aguardando na tela **"Pendente de Aprovação"**, acionar o link/comando único de **Aprovar** como administrador e observar a transição automática para o painel em segundos; repetir com outro login acionando **Negar** e confirmar o bloqueio imediato e a invalidação permanente dos tokens após o primeiro uso.

**Acceptance Scenarios**:

1. **Given** uma solicitação no estado `"Pendente de Aprovação"` e o usuário aguardando na tela de login, **When** o administrador aciona o link seguro de uso único **Aprovar** (ou envia o comando rápido correspondente), **Then** o token é invalidado permanentemente, o pedido passa a `"Aprovado"` e a tela do usuário é liberada automaticamente para o painel principal em poucos segundos sem recarregamento manual.
2. **Given** uma solicitação no estado `"Pendente de Aprovação"` e o usuário aguardando na tela de login, **When** o administrador aciona o link ou comando **Negar**, **Then** o token é invalidado, o pedido passa a `"Negado"` e a tela do usuário exibe imediatamente aviso claro de acesso bloqueado, encerrando a tentativa de login.
3. **Given** uma solicitação já aprovada, negada ou expirada, **When** alguém tenta abrir ou reenviar o mesmo link ou comando de decisão novamente, **Then** o sistema recusa a ação com mensagem informativa de que o token já foi utilizado ou expirou e mantém a decisão original inalterada.

---

### Edge Cases

- **Datas ou duração inválidas na periodização**: Se a Data Final for anterior ou igual à Data de Início, ou se a duração total ficar abaixo de 7 dias ou acima de 365 dias, o sistema bloqueia a geração e exibe validação clara abaixo do campo correspondente.
- **Divisão proporcional com resto fracionário**: Em períodos como 19, 26, 37 ou 53 dias, o método determinístico de distribuição de inteiros (maior resto) garante que nenhuma fase fique com menos de 1 dia e que a soma das fases feche exatamente no total do período.
- **Alteração de período com treinos já registrados pelo aluno**: Quando existem dias já confirmados pelo atleta e o treinador redimensiona as datas ou a duração do ciclo, o sistema exibe alerta de confirmação e preserva os registros históricos já realizados sem perda silenciosa de dados.
- **Ausência de resposta do administrador dentro do prazo (Expiração)**: Se o administrador não responder dentro de 15 minutos (padrão configurável), a solicitação passa automaticamente para `"Expirado"`, ambos os links/comandos são invalidados e o usuário é avisado na tela, podendo iniciar nova tentativa após intervalo mínimo anti-abuso de 60 segundos.
- **Falha em um dos canais de notificação**: Se o envio por SMS / WhatsApp falhar temporariamente, o sistema garante o registro do erro de entrega e mantém o disparo ativo pelo canal secundário (E-mail do administrador), evitando bloqueio silencioso sem aviso.
- **Múltiplas tentativas simultâneas do mesmo usuário**: Se o mesmo usuário iniciar uma nova tentativa enquanto outra estiver pendente, a solicitação anterior é automaticamente cancelada e seus tokens invalidados, mantendo ativa apenas a tentativa mais recente.
- **Duplo clique ou decisão simultânea nos links do administrador**: Se o administrador clicar duas vezes seguidas ou acionar "Aprovar" e logo depois "Negar", prevalece estritamente a primeira decisão registrada (operação idempotente no primeiro consumo do token).
- **Tentativa com link/token adulterado ou desconhecido**: Qualquer tentativa de decisão com token inválido ou manipulado é rejeitada imediatamente e registrada no histórico de auditoria como tentativa inválida.

## Requirements *(mandatory)*

### Functional Requirements

#### Módulo 1 — Orquestração e Periodização de Treinamento

- **FR-001**: O sistema DEVE permitir ao treinador ou administrador configurar o período de preparação informando **Data de Início e Data Final** ou **Data de Início e Duração Total (em dias ou semanas)**, mantendo atualização bidirecional automática entre datas e duração.
- **FR-002**: O sistema DEVE validar os limites do período configurado (Data Final estritamente posterior à Data de Início, duração mínima de 7 dias e máxima de 365 dias) e oferecer seleção rápida para o ciclo canônico de 26 dias.
- **FR-003**: Com base no período informado, o sistema DEVE calcular e gerar automaticamente a divisão proporcional das fases da periodização (*Base / Calibração*, *Sobrecarga / Pico de Carga*, *Específico / Transições* e *Polimento / Competitivo — Tapering*), alocando o último dia como Dia Alvo / Competição.
- **FR-004**: O sistema DEVE assegurar o invariante matemático estrito de duração: a soma exata das durações em dias de todas as fases geradas DEVE igualar a duração total do período configurado (`∑ dias_fase = total_dias`), aplicando distribuição determinística de resíduos inteiros sem lacunas nem sobreposições.
- **FR-005**: O sistema DEVE garantir consistência matemática integral em todos os níveis do plano gerado: volume planejado (distância em km e duração em minutos), carga interna planejada (`sRPE` em UA), distribuição de zonas de intensidade (`Z1` a `Z5`), proporção *Endurance-Led, Strength-Protected* (80/20), redução progressiva de volume na fase de Polimento (~45% a 55%) e contagem de sessões ativas vs. descanso DEVEM fechar exatamente entre sessões diárias, subtotais por fase e total global do período.
- **FR-006**: Sempre que o treinador ou administrador alterar a data inicial, data final ou duração total, o sistema DEVE recalcular de forma atômica todas as datas de calendário, limites de fase, sessões e painéis analíticos, alertando e preservando os registros diários já concluídos pelo atleta.
- **FR-007**: O sistema DEVE apresentar um painel de conferência e validação matemática do ciclo exibindo a linha do tempo proporcional das fases, datas exatas de início e fim de cada etapa, percentual real alocado, total de volume, carga interna acumulada e quantidade de dias ativos e de descanso.

#### Módulo 2 — Fluxo de Aprovação de Login (Controle de Acesso)

- **FR-008**: Sempre que um usuário tentar realizar login com credenciais válidas, o sistema DEVE reter o acesso inicialmente no estado **`Pendente de Aprovação`** sem liberar dados protegidos da aplicação, exceto quando o dispositivo já possuir uma **Sessão Confiável** válida ou tratar-se da conta designada do próprio Administrador (política anti-bloqueio).
- **FR-009**: Ao reter um login no estado **`Pendente de Aprovação`**, o sistema DEVE gerar imediatamente uma solicitação formal contendo: nome completo e e-mail do usuário solicitante, data e hora exatas da tentativa (horário de Brasília), descrição resumida do dispositivo/navegador de origem e código único identificador da solicitação.
- **FR-010**: O sistema DEVE disparar imediatamente a notificação da solicitação de aprovação para o Administrador através do **E-mail cadastrado do administrador** e/ou via **SMS / WhatsApp para o número `(11) 94715-2652`**, permitindo configurar qual(is) canal(is) estão ativos e aplicando fallback automático entre canais em caso de falha de entrega.
- **FR-011**: Cada notificação enviada ao Administrador DEVE conter **links diretos de ação** para **Aprovar** e **Negar** o acesso (associados a tokens seguros, opacos, de alta entropia, de uso único e com prazo de expiração padrão de 15 minutos), além de suportar **comandos rápidos de resposta** (`APROVAR <código>` e `NEGAR <código>`) quando enviada por mensagem.
- **FR-012**: O sistema DEVE garantir uso único e imutabilidade da decisão administrativa: assim que o link ou comando de **Aprovar** ou **Negar** for processado, ambos os tokens daquela solicitação DEVEM ser invalidados imediatamente, impedindo reuso posterior ou inversão de decisão pelo mesmo link.
- **FR-013**: Enquanto aguarda decisão, a tela de login do usuário DEVE exibir claramente o estado **`Pendente de Aprovação`** com atualização automática transparente (em tempo real ou verificação periódica contínua sem recarregar a página manualmente), contagem regressiva até a expiração e opções para cancelar a tentativa ou solicitar reenvio após intervalo mínimo de 60 segundos.
- **FR-014**: Assim que o Administrador aprovar a solicitação, o sistema DEVE liberar automaticamente a tela de login do usuário para o painel autenticado (e, conforme opção escolhida pelo Administrador na aprovação, registrar o dispositivo como **Sessão Confiável** pelo prazo configurado).
- **FR-015**: Assim que o Administrador negar a solicitação (ou caso o prazo expire), o sistema DEVE bloquear imediatamente o acesso na tela do usuário, exibir mensagem clara de acesso negado ou expirado sem expor detalhes internos sensíveis e encerrar a tentativa pendente.
- **FR-016**: O sistema DEVE manter um histórico auditável das solicitações de login (solicitante, data e hora da tentativa, canais notificados, status final — `Pendente`, `Aprovado`, `Negado`, `Expirado` ou `Cancelado` — e data/hora da decisão) visível exclusivamente ao Administrador, além de permitir a revogação imediata de sessões confiáveis ativas.

### Key Entities

- **Período de Preparação (`PeriodoPreparacao`)**: Representa o ciclo configurado pelo treinador; inclui Data de Início, Data Final, duração total em dias e semanas, modo de definição utilizado, predefinição de origem e totais matemáticos consolidados (dias ativos, dias de descanso, volume total e carga total planejada).
- **Fase da Periodização (`FasePeriodizacao`)**: Subdivisão sequencial do período (*Base / Calibração*, *Sobrecarga / Pico de Carga*, *Específico / Transições* ou *Polimento / Competitivo*); inclui ordem, data de início, data final, duração exata em dias, percentual alvo e real, multiplicadores de volume/intensidade e subtotais matemáticos fechados.
- **Sessão de Treino Planejada (`SessaoTreinoPlanejada`)**: Unidade diária vinculada a exatamente uma fase; inclui número do dia, data de calendário, categoria fisiológica (incluindo dias de descanso e Dia Alvo / Competição), zona prescrita, distância/duração planejada e carga interna planejada (`sRPE`).
- **Solicitação de Aprovação de Login (`SolicitacaoAprovacaoLogin`)**: Registro de uma tentativa de acesso aguardando decisão; inclui identificador único, código curto de referência, dados do solicitante (nome, e-mail), data/hora da tentativa, identificação resumida do dispositivo, status (`PENDENTE`, `APROVADO`, `NEGADO`, `EXPIRADO`, `CANCELADO`), prazo de expiração, canais de envio acionados e registro de decisão.
- **Token de Decisão Único (`TokenDecisaoUnico`)**: Credencial opaca de uso único vinculada a uma solicitação específica e restrita a uma única ação (`APROVAR` ou `NEGAR`), com validade limitada e marcação de consumo/invalidação irreversível.
- **Sessão Confiável (`SessaoConfiavel`)**: Autorização temporária opcional concedida pelo Administrador vinculando um usuário aprovado a um dispositivo específico até uma data de expiração, sujeita a revogação a qualquer momento.
- **Configuração de Controle de Acesso do Administrador (`ConfiguracaoControleAcessoAdmin`)**: Define o e-mail cadastrado do administrador, o telefone oficial de SMS/WhatsApp (`(11) 94715-2652`), canais de notificação habilitados, tempo limite de aprovação e política de validade de sessões confiáveis.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% dos períodos de preparação gerados entre 7 e 365 dias apresentam divergência exata de `0` dias entre a soma das durações das fases e o total do período configurado.
- **SC-002**: 100% das métricas planejadas de volume (km e minutos), carga interna (`sRPE`) e contagem de sessões mantêm equivalência exata (`0%` de diferença) entre a soma das sessões diárias, o subtotal de cada fase e o total global do ciclo.
- **SC-003**: O treinador consegue definir as datas ou duração e obter a periodização completa calculada, validada e exibida em menos de 1 segundo após a confirmação dos parâmetros, concluindo o planejamento completo em menos de 30 segundos.
- **SC-004**: 100% das tentativas de login sem sessão confiável prévia permanecem retidas no estado **"Pendente de Aprovação"**, com zero exposição de dados de atletas ou treinos antes da aprovação explícita do Administrador.
- **SC-005**: Pelo menos 95% das notificações de tentativa de acesso são encaminhadas ao Administrador (E-mail e/ou SMS / WhatsApp `(11) 94715-2652`) em até 10 segundos após a submissão de login válido.
- **SC-006**: Após a decisão administrativa de **Aprovar** ou **Negar**, a tela do usuário reflete automaticamente a liberação ou o bloqueio em até 5 segundos, sem necessidade de atualização manual da página.
- **SC-007**: 100% dos links e comandos de aprovação/negação já consumidos ou expirados são bloqueados contra reutilização, mantendo a integridade da primeira decisão registrada.
- **SC-008**: 100% das tentativas de login e decisões administrativas ficam registradas no histórico de auditoria com identificação do solicitante, data/hora e resultado final.

## Assumptions

- **Proporções padrão da periodização**: A distribuição proporcional de referência segue o modelo *Endurance-Led, Strength-Protected* em 4 etapas — Base / Calibração (~30%), Sobrecarga / Pico de Carga (~30%), Específico / Transições (~25%) e Polimento / Competitivo (~15%) — mantendo o ciclo de 26 dias como predefinição canônica de acesso rápido.
- **Conformidade com a Constituição do Projeto**: A expansão do ciclo fixo de 26 dias para duração configurável preserva integralmente as regras oficiais HYROX Singles e o ciclo de 26 dias como predefinição padrão; uma emenda `MINOR` em `.specify/memory/constitution.md` deverá acompanhar a fase de planejamento (`/speckit-plan`).
- **Contato oficial do Administrador**: O número padrão cadastrado para alertas de aprovação via SMS / WhatsApp é `(11) 94715-2652` (`+55 11 94715-2652`), podendo o próprio Administrador ajustar seu e-mail cadastrado e preferências de canal no painel administrativo.
- **Política anti-bloqueio e sessão confiável**: A conta definida como Administrador principal possui liberação direta (não depende de auto-aprovação) para evitar bloqueio permanente do sistema; quando o Administrador aprovar um usuário comum, poderá opcionalmente confiar no dispositivo por 7 dias (padrão configurável) ou liberar apenas o acesso pontual.
- **Prazos de expiração e proteção anti-spam**: Cada solicitação pendente expira em 15 minutos por padrão se não houver resposta; o usuário aguardando pode reenviar uma solicitação no máximo uma vez a cada 60 segundos.
- **Disponibilidade de canais externos**: O disparo real de E-mail e SMS/WhatsApp para `(11) 94715-2652` pressupõe integração com provedores de mensageria e e-mail ativos configurados durante a etapa de planejamento e implantação (`/speckit-plan` / `/speckit-implement`).
