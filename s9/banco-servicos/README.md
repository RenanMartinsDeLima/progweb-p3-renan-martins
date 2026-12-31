# banco-servicos — Semana 9 (Parte A pronta)

O `banco-api` da Semana 5, dividido em dois serviços. Cada serviço tem as quatro camadas (routes, controllers, services, models), o próprio banco SQLite e usa o ORM Sequelize.

| Serviço | Porta | Rotas | Banco |
|---|---|---|---|
| `clientes-service` | 3101 | `/clientes` | `clientes.db` |
| `contas-service` | 3102 | `/contas` | `contas.db` |

## Onde colocar

Descompacte dentro de `s9/`, no repositório do Projeto 3. O resultado é `s9/banco-servicos/`.

## Como rodar, sem Docker

Requer Node 22.12 ou superior. Um terminal para cada serviço:

```bash
cd clientes-service
npm install
npm run dev        # http://localhost:3101
```

```bash
cd contas-service
npm install
npm run dev        # http://localhost:3102
```

## Como rodar, com Docker

Na pasta `banco-servicos` (a deste README):

```bash
docker compose up --build
docker compose down        # para tudo; os dados ficam nos volumes
```

O passo a passo está no `S9_Roteiro_Docker.md`.

## Para testar

```bash
curl http://localhost:3101/
curl -X POST http://localhost:3101/clientes -H "Content-Type: application/json" -d '{"nome":"Ana Lima","cpf":"111.111.111-11"}'
curl -X POST http://localhost:3102/contas -H "Content-Type: application/json" -d '{"tipo":"corrente","saldo":100,"clienteId":999}'
```

O último comando devolve 201 para um cliente que não existe. Não é defeito: no monólito, essa regra dependia de um import entre clientes e contas, e a divisão em serviços a retirou. Ela volta na Semana 10, por HTTP. O mesmo vale para a regra “cliente com contas não pode ser removido”.

## O que mudou em relação ao `banco-api` da Semana 5

- Um processo virou dois, cada um com a sua porta.
- Um banco virou dois. A coluna `cliente_id` deixou de ser chave estrangeira.
- O `node:sqlite` com SQL escrito à mão deu lugar ao Sequelize. Model, service e controller passaram a usar `async` e `await`.
- O pacote `cors` saiu: o Projeto 3 não tem interface no navegador.
- Entraram `Dockerfile`, `.dockerignore` e `compose.yaml`.
