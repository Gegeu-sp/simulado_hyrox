# 🏋️‍♂️ HYROX Periodização • Plataforma Tática, Pareto 80/20 & Analytics (Web & Mobile PWA)

<p align="left">
  <a href="https://hyrox-simulado-26d.web.app" target="_blank">
    <img src="https://img.shields.io/badge/Live_Demo-Firebase_Hosting-FFCA28?style=for-the-badge&logo=firebase&logoColor=black" alt="Firebase Hosting" />
  </a>
  <img src="https://img.shields.io/badge/PWA-Web_%26_Mobile_Offline-22D3EE?style=for-the-badge&logo=pwa&logoColor=black" alt="PWA Web & Mobile" />
  <img src="https://img.shields.io/badge/React-18.3.1-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 18" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-Pro_Dark_Mode-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Tática-Pareto_80%2F20-FACC15?style=for-the-badge" alt="Pareto 80/20" />
  <img src="https://img.shields.io/badge/Status-Em_Produção-34D399?style=for-the-badge" alt="Status" />
</p>

> **Aplicação Web & Mobile (PWA)**: [https://hyrox-simulado-26d.web.app](https://hyrox-simulado-26d.web.app)  
> **Repositório Oficial**: [https://github.com/Gegeu-sp/simulado_hyrox](https://github.com/Gegeu-sp/simulado_hyrox)

---

## 🎯 Sobre o Projeto

O **HYROX Periodização** é uma aplicação progressiva (*Progressive Web App* — Web e Mobile *Offline-First*) desenvolvida para o controlo científico, prescrição individualizada por **1RM**, gestão de carga interna (**sRPE**) e otimização tática pelo **Princípio de Pareto (Regra 80/20)** rumo ao Simulado Oficial de HYROX (ciclo de 26 dias distribuído em 4 microciclos).

A plataforma opera sob o modelo fisiológico ***Endurance-Led, Strength-Protected*** (6 sessões por semana), garantindo que o motor aeróbico e a corrida comprometida (*Compromised Running*) recebam ~80% do foco energético enquanto os 20% de trabalho de força composta protegem o Sistema Nervoso Central (SNC) nas estações pesadas da prova.

---

## 📊 Suite Completa de 7 Gráficos Analíticos & Diagrama de Pareto

A aba **Analytics & Gráficos (7)** implementa um motor vetorial interativo em *Pro Dark Mode* organizado em quatro pilares analíticos:

### 1. Evolução de Desempenho e Carga (Sobrecarga Progressiva)
- **Gráfico de Linha (*Line Chart*)**: Analisa a progressão temporal ao longo dos 26 dias com alternância instantânea entre **Carga Interna (`sRPE` Planeada vs. Realizada em UA)**, **Intensidade de Força (`% 1RM`)** e **Ritmo de Corrida (`Pace /km`)**.
- **Gráfico de Área (*Area Chart*)**: Exibe o **Volume Total de Treino Acumulado** por agrupamento muscular e sistema energético (*Motor Aeróbico/Corrida*, *Cadeia Anterior/Quadríceps*, *Cadeia Posterior/Anca*, *Superior Push/Pull* e *Core & Grip*).

### 2. Distribuição e Composição do Treino
- **Gráfico de Barras Empilhadas (*Stacked Bar Chart*)**: Compara os 4 Microciclos (`M1 Calibração`, `M2 Pico de Carga`, `M3 Especificidade/Transições`, `M4 Tapering`) alternando entre **Séries Semanais por Grupo Muscular** e **Minutos em Zonas de Frequência Cardíaca (`Z1` a `Z5`)**.
- **Gráfico de Radar / Teia (*Radar Chart*)**: Avaliação multidimensional do atleta em 5 eixos (**Força**, **Resistência**, **Mobilidade**, **Potência** e **Velocidade** de `0` a `100%`) sobreposta ao polígono de referência da divisão oficial (`Women Open`, `Men Open`, `Women Pro`, `Men Pro`).

### 3. Correlação e Métricas de Recuperação (Prevenção de Overtraining)
- **Gráfico de Dispersão (*Scatter Plot*)**: Cruza a **Carga Externa (Volume/Stress)** com a **Carga Interna (PSE / Escala de Borg `6–20`)**, isolando visualmente a zona de alerta de fadiga desproporcional.
- **Gráfico Combinado (*Barra Vertical + Linha*)**: Cruza o **Volume Diário de Treino (Barras)** com o **Índice de Prontidão / Recuperação & VFC Estimada (Linha `0–100%`)**, demonstrando a supercompensação fisiológica até ao dia da prova.

### 4. Diagrama de Pareto (80/20) para Eficiência de Exercícios
- **Eixo X (Barras Ordenadas Decrescentemente)**: Os 10 segmentos do HYROX (`Corrida 8x1km`, `Sled Push`, `Wall Balls`, `Sandbag Lunges`, `Roxzone 16x`, `Sled Pull`, `Burpee Broad Jumps`, `Farmer's Carry`, `Rowing`, `SkiErg`).
- **Eixo Y Direito (Linha Acumulada `0% → 100%` + Corte `80%`)**: Isola automaticamente quais exercícios consomem **80% da fadiga acumulada ou do tempo perdido em prova**, gerando um diagnóstico técnico prioritário personalizado para o atleta.

---

## ⚡ Funcionalidades Táticas e Operacionais

- **Prescrição Dinâmica por 1RM & Calculadora de Epley**: Cálculo automático em quilogramas (`kg`) para todos os blocos de força (`Back Squat`, `Front Squat`, `RDL`, `Trap Bar Deadlift`, `Bulgarian Split Squat`, `Walking Lunges`, `Goblet Squat`, `Push Press`, `Remada Curvada`) com percentagens editáveis.
- **Diagnóstico do Piso de Força (*Strength Floor*)**: Cruzamento dos 1RMs do atleta com as cargas oficiais da divisão selecionada nas 5 estações pesadas.
- **Simulador Cirúrgico da Roxzone (16 Transições)**: Cálculo do tempo total de transição vs. Top 10% Elite (`05:21`) e protocolo comportamental dos **3 Passos**.
- **Planeador de Fracionamento Preventivo (*Anti-Falha*)**: 3 perfis selecionáveis (`Conservador 80/20`, `Tático Equilibrado`, `Densidade Avançada`) para *Sandbag Lunges (100m)* e *Wall Balls (100 reps)*.
- **Ergonomia Mobile para Ginásio**:
  - **Barra de Navegação Inferior Fixa** para operação com uma só mão em smartphones;
  - **Screen Wake Lock API** mantendo o ecrã ligado automaticamente enquanto o **Cronómetro EMOM & Roxzone** está ativo;
  - **Sincronização Web ↔ Mobile** via *Cloud Firestore* (`hyrox_profiles/{syncCode}`) e exportação/importação instantânea de backup `.JSON`.

---

## 📝 Histórico de Atualizações (Changelog)

Todas as atualizações estruturais e evolutivas do projeto são registradas abaixo:

- **v2.2.0 (Atual) — Orquestrador de Periodização Dinâmica (`7`–`365` Dias) & Fluxo Preventivo de Aprovação de Login (`013-dynamic-periodization-login-approval`)**:
  - **Orquestração Bidirecional & Divisão Proporcional em 4 Fases (`Base 30%`, `Sobrecarga 30%`, `Específico 25%`, `Polimento/Tapering 15%`)**: Permite configurar qualquer ciclo entre `7` e `365` dias por **Data de Início + Data Final** ou por **Duração em Dias/Semanas** (com preset de 1 clique para o ciclo canônico de **26 dias** `[6, 7, 7, 6]`), utilizando *Largest Remainder Method* determinístico e auditoria matemática *bottom-up* estrita (`Δ Dias = 0`, `Δ sRPE = 0`, `Δ Distância = 0`) com preservação automática de logs antigos em `archivedLogs`;
  - **Gate Preventivo de Aprovação de Login (Controle de Acesso)**: Intercepta logins válidos antes de expor dados protegidos, notificando imediatamente o Administrador por **E-mail (`Resend`)** e/ou **WhatsApp/SMS para `(11) 94715-2652` (`Twilio`)** com nome, e-mail, horário de Brasília, dispositivo, código curto `HX-XXXX`, comandos rápidos (`APROVAR HX-XXXX` / `NEGAR HX-XXXX`) e links de uso único protegidos por hash SHA-256 (`TTL 15 min`, confirmação `GET → POST` anti-crawler);
  - **Tela de Espera Automática & Painel de Controle de Acesso**: Polling automático a cada `2,5s` para liberar ou bloquear instantaneamente a sessão do usuário (com suporte a sessões confiáveis `trusted_sessions`) e painel administrativo na aba **Banco de Dados & Comparar**;
  - **Pré-requisito de Produção para Cloud Functions**: O endpoint `/api/auth-approval/**` em `functions/` requer atualização do projeto Firebase para o plano **Blaze (Pay-as-you-go)** e segredos configurados (`RESEND_API_KEY`, `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_WHATSAPP_FROM`, `TWILIO_SMS_FROM`).
- **v2.1.0 — Interface Moderna de Login, Cadastro e Recuperação de Senha por E-mail (`012-email-auth-login-signup`)**:
  - **Autenticação Oficial por E-mail (`Firebase Authentication` + Fallback Offline SHA-256)**: Telas responsivas de **Login**, **Cadastro** e **Esqueci minha senha** em React 18 + Tailwind CSS com alternância entre **Tema Escuro (*Pro Dark*)** e **Tema Claro (*Clean Light*)**;
  - **Tela de Login Completa**: E-mail (`type="email"`, `autoComplete="email"`), Senha (`type="password"` com mostrar/ocultar), checkbox **"Lembrar de mim"** (`localStorage` vs. `sessionStorage`), link **"Esqueci minha senha"** (envio real de e-mail de redefinição), botão **"Entrar"** com estado *loading* e feedback seguro anti-enumeração;
  - **Tela de Cadastro Completa**: Nome completo, E-mail (com validação de duplicidade `EMAIL_EXISTS`), Senha com **medidor visual de força em 4 barras + checklist em tempo real**, Confirmação de senha, modal e aceite dos **Termos de Uso & Política de Privacidade (LGPD)** e botão **"Criar conta"** com estado *loading*;
  - **Sincronização Pessoal por Conta**: Ao entrar com o mesmo e-mail na Web e no Celular, o `syncCode` exclusivo da conta (`acct-<uid>`) hidrata automaticamente todos os treinos e fichas do usuário no Cloud Firestore.
- **v2.0.0 — Salvamento Orgânico Automático & Sincronização em Tempo Real Web ↔ Mobile (`011-organic-cloud-sync-web-mobile`)**:
  - **Auto-Save Orgânico na Nuvem (`Cloud Firestore` + `keepalive: true`)**: Toda confirmação de treino, velocidade/zona de corrida, 1RM, peso, pace GRP ou alteração no Banco de Dados de Alunos sobe automaticamente para a nuvem em `< 1s` sem necessidade de cliques manuais;
  - **Hidratação Automática *Pull-Before-Push* no Celular & PC**: Ao abrir o aplicativo em qualquer navegador ou smartphone, o sistema busca primeiro os resultados mais recentes na nuvem antes de liberar gravações automáticas, garantindo que um celular recém-aberto exiba imediatamente os dados reais salvos em outro lugar sem jamais sobrescrevê-los;
  - **Mesclagem Inteligente por Atleta & Atualização ao Vivo em Segundo Plano**: Unifica resultados do mesmo atleta por `id`/nome normalizado, preserva todos os dias confirmados (`confirmedAt`) e sincroniza automaticamente ao desbloquear a tela (`visibilitychange`, `focus`, `online`) e a cada `18s`;
  - **Link Direto para Celular (`?sync=...&athlete=...`) & PWA Service Worker `v5`**: Botão com 1 toque para abrir exatamente a mesma ficha do atleta no smartphone e limpeza automática de caches antigos.
- **v1.9.0 — Auditoria Integral, Regras Firestore e Correção dos Botões do Banco de Dados (`010-database-buttons-real-data-audit`)**:
  - **Correção das Regras do Cloud Firestore (`firestore.rules`)**: Inclusão dos campos `runningZonesKmh`, `analyticsScope`, `activeAthleteId` e `athletesDatabase` na allowlist com validação rigorosa de tipos e limites, desbloqueando o botão **"Guardar Todo o Banco na Nuvem (Firestore)"**;
  - **Feedback Inline & Ações na Tabela *Registros Guardados no Banco de Dados***: Todos os botões (`Guardar na Nuvem`, `Exportar Banco (.JSON)`, `Importar (.JSON)`, `Abrir Ficha`, `Perfil A`, `Perfil B` e `Remover`) agora exibem confirmação visual imediata junto à tabela;
  - **Proteção de Snapshots Históricos & Isolamento de Perfis**: Impede que o *Auto-Save* sobrescreva fotografias históricas (`SNAPSHOT`) quando abertas para visualização e evita vazamento de `customPcts` ao alternar entre atletas;
  - **Paridade 100% com Dados Reais Confirmados**: Unificação da regra de contabilização entre os KPIs do cabeçalho (`stats`), a tabela do Banco de Dados (`computeRecordSummaryMetrics`) e os 7 Gráficos (`analyticsData`), removendo bônus artificiais em perfis zerados (`0/26` dias).
- **v1.8.0 — Gráfico e Análise de Pareto (80/20) Dinâmico por Dia de Treino (`009-daily-workout-pareto-analysis`)**:
  - **Decomposição Dinâmica e Específica para Cada um dos 26 Dias de Treino**: O Gráfico de Pareto na aba *Analytics & Gráficos (7)* agora analisa os blocos, exercícios de força (`1RMs`), ergômetros, corrida prescrita e cargas oficiais da sessão diária selecionada (Dia 1 a Dia 26), permitindo otimizar a eficiência de cada treino individual;
  - **Controles Interativos Integrados**:
    - **Seletor de Escopo**: Alternância com 1 clique entre **"Treino do Dia (Dia X)"** (padrão) e **"Simulado Oficial Completo (Prova 8x1km + 8 Estações)"**;
    - **Seletor Rápido de Dia**: Menu dropdown embutido no cabeçalho do gráfico com data e título da sessão para navegar instantaneamente entre qualquer um dos 26 dias sem sair da aba de Analytics;
    - **Alternância de Métrica**: Análise por **"Fadiga / Carga Interna da Sessão"** (intensidade metabólica ponderada) vs. **"Tempo Gasto no Treino (s)"**;
  - **Curva Acumulada, Limiar 80% e Fechamento Matemático Rigoroso em 100.0%**: Ordenação decrescente das barras (`★ Vital 80%` em degradê dourado/vermelho vs. `20% Restante` em azul/ardósia), traçado contínuo ciano da porcentagem acumulada (`0% → 100%`) e linha tracejada indicadora do corte de 80%;
  - **Cartão Informativo para Dias de Descanso (Dias 6, 13, 20 e 24)**: Prescrição do sono profundo, reposição de glicogênio e hidratação celular como os fatores vitais de supercompensação do SNC;
  - **Diagnóstico Tático da Sessão**: Exibição dos cards de orientação prioritária com dicas técnicas preventivas e foco anti-desperdício de energia para cada exercício vital do treino.
- **v1.7.0 — Padronização Integral da Terminologia Técnica em Português do Brasil (`008-ptbr-terminology-standardization`)**:
  - **Adequação Oficial aos Padrões das Academias e Treinamento Funcional no Brasil**: Substituição de 100% dos termos lusitanos europeus por termos técnicos nacionais consagrados:
    - `"Rondas" / "Ronda"` → **`"Rounds" / "Round"`** (ex.: *5 Rounds*, *Round 1*, *entre rounds*);
    - `"Passadeira"` → **`"Esteira"`**;
    - `"Anca"` → **`"Quadril"`** (*mobilidade de quadril, extensão de quadril*);
    - `"Libertação miofascial"` → **`"Liberação miofascial"`**;
    - `"Controlo"` → **`"Controle"`**;
    - `"Perceção"` → **`"Percepção"`**;
    - `"Paragens"` → **`"Paradas"`**;
    - `"Viragens"` → **`"Viradas"`**;
    - `"Pousar no solo"` → **`"Soltar no chão"`**;
    - `"Ergómetros"` → **`"Ergômetros"`**;
    - `"Glicogénio"` → **`"Glicogênio"`**;
    - `"Hidratos de carbono"` → **`"Carboidratos"`**;
    - `"Telemóvel" / "Ecrã"` → **`"Celular" / "Tela"`**;
    - `"Ficheiro"` → **`"Arquivo"`**;
    - `"Partilhar"` → **`"Compartilhar"`**.
- **v1.6.0 — Gerador de PDF & Poster Vertical 9:16 do Treino do Dia para Envio Mobile / WhatsApp (`007-workout-pdf-9-16`)**:
  - **Exportação Nativa de PDF em Formato 9:16 (`540pt × 960pt` / `1080×1920 HD`)**: Novo botão **"📄 PDF 9:16 • Enviar Treino"** na aba *Treino do Dia* com pré-visualização ao vivo em proporção vertical 9:16 e download imediato do arquivo `.pdf` (`HYROX_Dia_XX_Aluno_9x16.pdf`) sem margens brancas;
  - **Ficha Completa e Sincronizada no Poster 9:16**: Inclui Nome do Aluno/Atleta ativo, Divisão Oficial, Peso Corporal, Zona de Corrida Prescrita (`Z1`–`Z5` em `km/h` e `/km`), Diretiva Tática Pareto 80/20, todos os Blocos da Sessão com cargas exatas calculadas pelos `1RMs` (`kg`), Pesos Oficiais da Prova, Nutrição Diária e assinatura profissional;
  - **Compartilhamento Rápido para WhatsApp / Celular & Flyer PNG HD**: Suporte integrado a `navigator.share` (envio direto do arquivo `.pdf` no celular), resumo estruturado para WhatsApp, download em `.PNG` HD (`1080×1920`) e impressão vetorial `@page { size: 108mm 192mm }`.
- **v1.5.0 — Banco de Dados de Alunos & Atletas, Snapshots Históricos & Comparador Lado a Lado (`006-athlete-database-comparison`)**:
  - **Banco de Dados Persistente de Alunos & Atletas (`athletesDatabase`)**: Cadastro de múltiplos alunos/atletas com fichas individualizadas (Divisão, Peso Corporal, Pace GRP, Zonas de Corrida `Z1`–`Z5` em `km/h`, 1RMs dos 9 exercícios, Diário de 26 dias e Observações do Treinador), guardado automaticamente em `localStorage`, *Cloud Firestore* (`hyrox_profiles/{syncCode}`) e arquivos `.JSON`;
  - **Seletor Rápido no Cabeçalho & Fotografia Histórica (*Snapshots Antes vs. Depois*)**: Alternância com 1 clique entre alunos guardados e botão para congelar *Snapshots* datados (ex: *Avaliação Inicial Semana 1* vs. *Semana 4*) para acompanhar a evolução longitudinal do mesmo atleta;
  - **Comparador Analítico Lado a Lado (`Perfil A vs. Perfil B`)**: Nova aba **Banco de Dados & Comparar** com **Gráfico de Radar Duplo Sobreposto (5 Capacidades)**, tabela comparativa das **5 Zonas de Corrida (`Z1` a `Z5` em `km/h` e `/km`)** e tabela comparativa de **Força Máxima (`1RM` absoluto em `kg` e relativo `kg/kg`)** com cálculo automático de diferenciais ($\Delta$).
- **v1.4.0 — Zonas de Corrida Editáveis (`km/h` ↔ `min/km`), Registro Diário de Velocidade Usada & Fidelidade 100% aos Dados Salvos nos 7 Gráficos (`005-real-data-zones-sync`)**:
  - **Matriz Editável das 5 Zonas de Corrida (`Z1` a `Z5`)**: Edição direta da velocidade (`km/h`) e pace (`min/km`) de cada zona com conversão bidirecional instantânea (`km/h = 3600 / paceSec`) e sincronização com o *Goal Race Pace (GRP)* no cabeçalho, no Treino do Dia e na aba *Analytics & Gráficos (7)*;
  - **Registo e Confirmação Diária de Corrida e Carga (`dayLogs`)**: Seleção da **Zona Executada (`Z1`–`Z5`)**, **Velocidade Usada (`km/h`)**, **Pace Real (`/km`)** e **Distância (`km`)** em cada sessão, com botão explícito **"✓ Salvar & Confirmar Dados do Dia"**;
  - **Fidelidade 100% aos Dados Salvos & Confirmados nos 7 Gráficos**: Eliminação de matrizes estáticas na composição de microciclos (Gráfico 2A) e acumulação muscular (Gráfico 1B), adição da métrica **Velocidade (`km/h`)** no Gráfico 1A (*Line Chart*) e seletor interativo entre **`✓ Apenas Dados Salvos & Confirmados (Fidedigno)`** e **`Confirmados + Planeado (26 Dias)`**.
- **v1.3.2 — Correção de Inicialização, Pré-Compilação JS Nativa & Auto-Recuperação de Cache PWA (`004-fix-startup-reliability`)**:
  - Correção do erro de inicialização (`ReferenceError: Cannot access 'formatTimer' before initialization` / *Temporal Dead Zone*) durante o cálculo síncrono do motor analítico;
  - Pré-compilação integral do código JSX para JavaScript nativo (`React.createElement`), eliminando 100% da dependência de `@babel/standalone` em tempo de execução e reduzindo o tempo de arranque para `< 100ms`;
  - Implementação de redundância tripla síncrona de CDNs (`jsDelivr` → `unpkg` → `Cloudflare cdnjs`), `HyroxErrorBoundary`, leitura defensiva de `localStorage` (`safeGetItem`/`safeGetJSON`) e auto-limpeza de caches antigos (`hyrox-periodizacao-pwa-v4`, estritamente *same-origin*).
- **v1.3.1 — Renomeação Oficial, Estabilização UMD/PWA & Integração GitHub**:
  - Alteração do título oficial da aplicação para **HYROX Periodização**;
  - Substituição do carregador ESM por *runtime* React 18 UMD + ícones SVG vetoriais nativos embutidos, eliminando conflitos de instâncias em CDN e garantindo abertura imediata tanto no Firebase Hosting quanto localmente (`file://`);
  - Atualização do Service Worker (`hyrox-periodizacao-pwa-v3`) para estratégia *Network-First* com fallback *Offline*;
  - Criação do `README.md` oficial com badges Shields.io e publicação no repositório GitHub.
- **v1.3.0 — Layout Profissional *Pro Dark Mode* & Suite de 7 Gráficos Analíticos (`003-pro-dark-analytics-charts`)**:
  - Implementação da Faixa Executiva de Telemetria (4 KPIs alinhados no topo para Web e Mobile);
  - Implementação dos 7 gráficos SVG interativos: *Gráfico de Linha*, *Gráfico de Área*, *Gráfico de Barras Empilhadas*, *Gráfico de Radar (5 Eixos)*, *Gráfico de Dispersão (Scatter Plot)*, *Gráfico Combinado (Barra + Linha de Prontidão/VFC)* e *Diagrama de Pareto 80/20 de Eficiência de Exercícios*.
- **v1.2.0 — Aplicação Web & Mobile PWA no Firebase (`002-firebase-web-mobile-pwa`)**:
  - Configuração do Firebase Hosting (`public/index.html`, `public/manifest.json`, `public/sw.js`, `public/icon.svg`) e regras de segurança do Cloud Firestore (`firestore.rules`);
  - Adição da Barra de Navegação Inferior Mobile, *Screen Wake Lock API* no cronómetro e modal de sincronização Web ↔ Mobile.
- **v1.1.0 — Motor Tático de Pareto 80/20 (`001-pareto-80-20-tactics`)**:
  - Implementação das 4 Frentes de Pareto: Auditoria 80/20 do Motor Aeróbico, Diagnóstico do Piso de Força (*Strength Floor*), Simulador da Roxzone (16 passagens) e Planeador de Fracionamento Preventivo.
- **v1.0.0 — Fundação & Constituição do Projeto**:
  - Estruturação dos 26 dias (4 microciclos), calculadora de 1RM (Fórmula de Epley), matriz oficial das 4 divisões HYROX Singles e calculadora de periodização nutricional (`g/kg`).

---

## 🛠️ Como Executar Localmente ou Publicar

1. **Execução Direta (Zero Build)**:
   - Basta abrir o ficheiro `public/index.html` (ou `hyrox_26_day_tactical_periodization_tracker.html`) em qualquer navegador moderno, ou servir a pasta `public/`:
     ```powershell
     npx -y firebase-tools@latest serve --only hosting
     ```
2. **Deploy no Firebase Hosting**:
   ```powershell
   npx -y firebase-tools@latest deploy --only hosting --project hyrox-simulado-26d
   ```

---

## 📬 Contato e Autor

**Contato (suporte técnico):** Projeto de uso pessoal. Para manutenção/suporte, consulte o responsável pelo repositório.

<p align="left">
  <a href="https://github.com/Gegeu-sp" target="_blank">
    <img src="https://img.shields.io/badge/GitHub-Gegeu--sp-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" />
  </a>
  <a href="https://br.linkedin.com/in/argeu-rodrigues-9a6b7174" target="_blank">
    <img src="https://img.shields.io/badge/LinkedIn-Argeu_Rodrigues-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" />
  </a>
</p>

**Projeto desenvolvido por Argeu Rodrigues**  
🎓 4º semestre de ADS na Faculdade Anhembi Morumbi  
🏋️‍♂️ Personal Trainer | CREF: 158814-G/SP  

