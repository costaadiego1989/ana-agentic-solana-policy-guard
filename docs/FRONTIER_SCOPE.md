# Frontier Scope: Agent Procurement on Solana

## Visao do projeto

Nosso projeto nao e apenas sobre agentes pagando por APIs. O que estamos construindo e uma camada de controle financeiro para agentes autonomos.

Em vez de entregar uma wallet aberta para um agente, entregamos uma missao com um orcamento proprio, temporario e governado por policy. Isso transforma o problema de "agent payments" em "agent procurement com controle empresarial real".

## Tese principal

**Nao monetizamos agentes. Tornamos agentes financeiramente controlaveis.**

Essa e a frase central do produto e do pitch.

## O problema que estamos resolvendo

O x402 ja resolve muito bem o problema de **como um agente paga** por APIs e servicos via HTTP 402.

Mas ainda falta a camada que empresas realmente precisam para colocar agentes em producao:

- Como limitar o gasto de cada tarefa?
- Como impedir compras fora de vendors aprovados?
- Como bloquear um agente comprometido sem derrubar toda a operacao manualmente?
- Como dar autonomia para o agente sem perder governanca, compliance e previsibilidade financeira?

Nosso projeto responde exatamente a isso.

## O grande diferencial

### Every agent task gets its own controlled budget

Esse e o detalhe campeao do projeto.

Cada task criada por um agente recebe:

- uma wallet propria e isolada;
- um budget predefinido;
- regras de gasto por chamada e por dia;
- allowlist de vendors e tools;
- validade temporal;
- capacidade de pause ou revoke imediato.

Se algo der errado, o dano fica contido naquela task. O agente nao opera com saldo irrestrito; ele opera com uma permissao financeira encapsulada.

## Os 3 momentos "uau" da proposta

### 1. Voce nao da uma wallet ao agente. Voce da uma missao com orcamento proprio.

Esse e o primeiro "uau". Cada tarefa nasce com seu proprio contexto financeiro. Isso cria isolamento de risco e passa uma sensacao imediata de produto enterprise.

### 2. O admin pausa tudo em um clique.

Esse e o segundo "uau". Um **Pause All** mostra controle operacional real. Nao parece experimento; parece plataforma pronta para operacao empresarial.

### 3. O agente so compra de vendors aprovados, com teto por chamada e por dia.

Esse e o terceiro "uau". A narrativa deixa de ser "agente pagando API" e vira **procurement autonomo com governanca**.

## Posicionamento do produto

O projeto se posiciona como infraestrutura para empresas que querem usar AI agents com seguranca financeira.

Nao somos apenas um wrapper de x402.

- O x402 resolve **como pagar**.
- Nos resolvemos **como permitir que agentes gastem com seguranca**.

Esse e o salto de categoria.

## O que vamos construir no hackathon

### MVP vencedor

Um sistema onde:

1. Um admin cria um agente ou task com budget definido em USDC.
2. A task recebe sua propria wallet isolada.
3. O agente consegue comprar apenas tools e vendors aprovados.
4. Cada compra respeita limite por chamada e limite diario.
5. Compras fora da policy falham automaticamente.
6. O admin pode apertar **Pause All** e bloquear novas compras imediatamente.

## Fluxo ideal da demo

Essa demo precisa ser entendida em menos de 10 segundos e fechar em menos de 90 segundos.

### Demo de impacto

1. O admin cria um agente de research com budget de **50 USDC**.
2. A plataforma gera uma wallet isolada para aquela task.
3. O agente compra uma tool MCP aprovada usando x402 e a task funciona.
4. O agente tenta comprar uma ferramenta fora da allowlist e a operacao falha.
5. O admin aperta **Pause All**.
6. O agente tenta nova compra e ela e bloqueada.

### O que essa demo prova

- x402 funcionando na pratica;
- budget por task;
- policy engine ativa;
- governanca sobre vendors;
- kill switch administrativo;
- caso de uso enterprise claro.

## Por que isso pontua bem no Frontier

Nosso projeto conversa diretamente com os criterios do hackathon:

### Novidade

Nao mostramos apenas pagamento autonomo. Mostramos **controle financeiro programavel para agentes**, o que cria uma categoria mais sofisticada e mais defensavel.

### UX

O fluxo e facil de entender:

- criar task;
- definir budget;
- aprovar vendors;
- ver compra aprovada;
- ver compra negada;
- pausar tudo.

### Impacto no ecossistema Solana

O projeto reforca uma tese forte do ecossistema:

- AI agents pagando;
- automacao onchain/offchain;
- uso de USDC;
- padroes de controle e extensibilidade alinhados ao stack da Solana.

### Open-source composition

O produto pode ser montado como composicao clara de camadas:

- x402 para pagamentos;
- policy engine para autorizacao;
- wallet-per-task para isolamento;
- painel admin para operacao;
- integracao com tools e vendors aprovados.

### Business plan

Esse ponto e muito forte porque a dor e real e crescente:

- empresas vao usar agentes;
- agentes vao consumir APIs, dados e ferramentas pagas;
- ninguem quer dar acesso financeiro irrestrito a um agente;
- toda empresa vai precisar de governanca, limites e visibilidade.

## Publico-alvo

- empresas que operam agentes internos;
- plataformas de AI agent tooling;
- times de compliance e financeiro;
- operacoes que precisam liberar autonomia sem perder controle.

## Proposta de valor

**Damos autonomia financeira para agentes sem abrir mao de controle empresarial.**

## Categoria que queremos criar

Nao e apenas "agent payments".

E:

**Agent Budgeting + Agent Procurement + Policy-Controlled Autonomy**

## Componentes do produto

### 1. Task Budget Engine

Motor que cria budgets isolados por tarefa, com valor maximo, validade e estado.

### 2. Policy Engine

Camada que valida:

- vendor permitido;
- limite por chamada;
- limite diario;
- status da task;
- status global do sistema.

### 3. Payment Executor

Camada que executa pagamentos via x402 apenas quando a policy aprova.

### 4. Admin Console

Painel para:

- criar tasks;
- definir budgets;
- aprovar vendors;
- acompanhar tentativas de compra;
- pausar tudo instantaneamente.

## Arquitetura em 3 modulos

O projeto deve ser apresentado como **um produto com 3 modulos principais**, e nao como 3 projetos separados.

### Modulo 1 - Agent Treasury Guard

Camada de governanca e protecao da treasury.

Responsavel por:

- policy simples;
- limite por chamada;
- vendor allowlist;
- pause global;
- dashboard admin.

### Modulo 2 - Task Wallet Fabric

Camada que cria e opera wallets isoladas por tarefa.

Responsavel por:

- criar task;
- criar e fundar o vault da task;
- pagar a partir da task;
- fechar task;
- devolver saldo para a treasury.

### Modulo 3 - Cloaked Vendor Mesh

Camada de integracao com vendors aprovados e roteamento de compras do agente.

Responsavel por:

- expor vendors e tools elegiveis ao agente;
- padronizar a chamada de compra para vendors externos;
- reforcar que pagamentos so passam por vendors aprovados;
- servir como malha de acesso entre agente, policy engine e pagamento.

No pitch, esse modulo deve aparecer como a camada que transforma uma lista de vendors aprovados em uma experiencia operacional real para o agente.

## Escopo do MVP por modulo

### Modulo 1 - Agent Treasury Guard

**Entra no MVP**

- politica simples;
- limite por chamada;
- vendor allowlist;
- pause global;
- dashboard admin.

### Modulo 2 - Task Wallet Fabric

**Entra no MVP**

- criar task;
- criar/fundar vault da task;
- pagar a partir da task;
- fechar task;
- devolver saldo para a treasury.

### Modulo 3 - Cloaked Vendor Mesh

**Entra de forma enxuta no MVP**

No estado atual do escopo, ele nao precisa nascer como uma rede complexa de vendors. Para o MVP, basta entregar a versao minima que prova a tese:

- cadastro ou simulacao de vendors aprovados;
- fluxo de compra apenas para vendors permitidos;
- bloqueio de tentativa fora da allowlist;
- interface simples para o agente consumir uma tool ou servico elegivel.

Se o tempo apertar, esse modulo pode ser apresentado como **malha inicial de vendors aprovados** e nao como infraestrutura completa.

## Regras essenciais do MVP

- Cada task tem wallet propria.
- Cada task tem budget proprio.
- Nenhuma compra sai sem policy approval.
- Apenas vendors aprovados podem receber.
- Existe limite por chamada.
- Existe limite diario.
- Existe kill switch global.
- Toda tentativa de compra gera log.

## Mensagem principal para os jurados

Se o x402 torna possivel que agentes paguem, nosso projeto torna viavel que empresas deixem agentes pagarem.

Essa e a diferenca entre uma demo tecnica interessante e uma infraestrutura inevitavel.

## As 3 frases exatas do pitch

### Frase 1

**Every agent task gets its own controlled budget.**

### Frase 2

**We do not give agents open wallets. We give them scoped financial missions.**

### Frase 3

**x402 solves how agents pay; we solve how companies let agents spend safely.**

## One-liner do projeto

**A controllable spending layer for AI agents using x402 on Solana.**

## Resultado que queremos causar

Quando o jurado ver a demo, a reacao ideal e:

> "Claro. Se agentes vao comprar ferramentas e APIs, alguem precisa construir a camada de controle. Isso faz sentido agora e vai ser necessario em escala."

## Resumo final

O "tcham" do projeto e simples e forte:

**Cada tarefa de agente recebe seu proprio orcamento controlado, com vendors aprovados, limites claros e um kill switch administrativo.**

Isso entrega:

- novidade real;
- UX clara em segundos;
- aderencia forte ao ecossistema Solana;
- composicao open-source;
- tese de negocio convincente.

Se executarmos bem essa narrativa e essa demo, o projeto deixa de parecer apenas uma integracao tecnica e passa a parecer a infraestrutura que o mercado de AI agents inevitavelmente vai precisar.
