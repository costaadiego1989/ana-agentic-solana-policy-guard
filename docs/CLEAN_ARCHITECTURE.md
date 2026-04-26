# Clean Architecture

## Objetivo da etapa 1

A etapa 1 profissionaliza a base do projeto antes de expandir a integracao onchain:

- separar dominio de framework;
- introduzir TDD no nucleo;
- criar portas para Solana e persistencia;
- manter a demo funcionando enquanto o core fica confiavel.

## Regra principal

Frameworks entram pelas bordas. Regras de negocio ficam no centro.

## Camadas

### Domain

Contem regras puras e deterministicas:

- entidades;
- value objects;
- servicos de dominio;
- invariantes de policy.

Nao conhece Fastify, React, banco, RPC, nem SDK de Solana.

### Application

Orquestra casos de uso:

- recebe input;
- busca dados pelas portas;
- chama o dominio;
- devolve output da aplicacao.

Conhece interfaces, nao implementacoes concretas.

### Infrastructure

Implementa adaptadores concretos:

- repositorios em memoria;
- chamadas RPC;
- gateways Solana;
- integracao x402;
- persistencia.

### Interface

HTTP controllers, presenters e UI.

## Convencao por modulo

Cada modulo deve seguir esta estrutura:

```text
src/
  domain/
  application/
  infrastructure/
  index.ts
```

## TDD

Fluxo obrigatorio para o core:

1. escrever teste do comportamento;
2. implementar o minimo para passar;
3. refatorar sem quebrar contrato;
4. integrar no adapter.

## Naming de specs

Todos os testes automatizados do projeto devem usar:

- `*.spec.ts`

Nao usar `*.test.ts`.

## Decisao Solana

Baseado na documentacao oficial atual da Solana:

- `@solana/kit` e o SDK TypeScript recomendado;
- `@solana/web3.js` e legado;
- RPC publico serve para dev, nao para producao;
- transferencias SPL devem usar `TransferChecked`;
- o gateway de pagamentos deve falar com RPC HTTP e subscriptions separadamente.

## Portas que vamos usar

### Treasury Guard

- `TreasuryReader`
- `TaskReader`
- `VendorReader`
- `PurchaseAttemptReader`
- `Clock`

### Task Wallet Fabric

- `TaskRepository`
- `TreasuryRepository`
- `TaskVaultGateway`
- `SolanaTokenGateway`

### Cloaked Vendor Mesh

- `VendorRepository`
- `PaymentRouteGateway`
- `X402Gateway`

## Primeiro slice implementado

O primeiro slice profissional do projeto e o `Agent Treasury Guard`:

- policy pura no dominio;
- caso de uso na aplicacao;
- adapter em memoria no app;
- testes de regra antes da integracao.

## Repositories

O padrao de persistencia do projeto e:

- portas na camada de aplicacao;
- repositories Prisma na infraestrutura;
- SQLite no desenvolvimento local;
- possibilidade de migrar para Postgres depois.

## Devnet adapter slice

O slice atual de integracao Solana usa:

- `@solana/kit` como SDK oficial;
- signers persistidos em Prisma para treasury e vault por task;
- transferencias SPL com `TransferChecked` para funding e refund;
- ATA creation para treasury/vault/vendor owner quando necessario;
- mint e decimals de USDC configuraveis por env.

Observacao importante:

- `SOL` ainda e usado para fees/airdrop de devnet;
- o token transfer usa o mint USDC configurado;
- a treasury ainda precisa de liquidez USDC real no devnet para settlement x402 completo.

## x402 runtime slice

O slice atual de vendor execution agora inclui:

- `TaskVaultX402PaymentClient` para requests pagas com signer da task;
- `X402VendorPurchaseExecutor` para conectar task wallet e vendor route;
- `VendorPaymentHttpService` para expor vendors aprovados como endpoints `402`;
- `InProcessSolanaFacilitatorClient` para rodar o facilitator dentro da propria API;
- persistencia de metadados `x402` em `PurchaseAttempt` e `Vendor`.

Estado atual:

- unpaid requests para vendor aprovado retornam `402` real com `PAYMENT-REQUIRED`;
- purchases aprovadas passam pelo executor x402 e persistem endpoint/network/transaction quando houver settlement;
- falhas de settlement viram `purchase_failed`;
- o funding/refund da task usa caminho SPL, mas ainda falta automatizar faucet/mint de USDC devnet para a treasury.

## Task funding top-up

O fluxo `fund_task` agora passa por caso de uso real:

- debita treasury;
- chama `TaskVaultGateway.fundVault`;
- aumenta `budgetTotal` e `budgetRemaining`;
- bloqueia top-up em task fechada;
- registra activity de funding.

## Enterprise treasury operations

O funding empresarial agora segue este modelo:

- `TreasuryFundingSource`: origem corporativa, como Squads, Phantom, custody/MPC ou bank wire;
- `TreasuryDepositIntent`: uma solicitacao auditavel de deposito em USDC;
- `ConfirmTreasuryDeposit`: confirma uma assinatura/transacao e credita a treasury;
- confirmacao e idempotente, entao o mesmo deposito nao credita duas vezes;
- depositos expirados nao podem ser confirmados.

Observacao de seguranca:

- o endpoint atual prepara a arquitetura e a UX enterprise;
- em producao, a confirmacao deve verificar onchain mint, destino, amount e finality antes de creditar a treasury.
