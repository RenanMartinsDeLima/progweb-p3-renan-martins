# banco-servicos — Semana 10 (Parte A pronta)

Os dois serviços da Semana 9, agora conversando por HTTP. As duas regras que a divisão tinha retirado voltaram.

| Serviço | Porta | Rotas | Banco | Chama |
|---|---|---|---|---|
| `clientes-service` | 3101 | `/clientes` | `clientes.db` | `contas-service`, antes de remover um cliente |
| `contas-service` | 3102 | `/contas` | `contas.db` | `clientes-service`, antes de abrir uma conta |

## Onde colocar

Descompacte dentro de `s10/`, no repositório do Projeto 3. O resultado é `s10/banco-servicos/`.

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
```

No `compose.yaml`, cada serviço recebe o endereço do outro por variável de ambiente (`CLIENTES_URL` e `CONTAS_URL`), com o nome do serviço no lugar de `localhost`.

## Para testar

```bash
curl -X POST http://localhost:3101/clientes -H "Content-Type: application/json" -d '{"nome":"Ana Lima","cpf":"111.111.111-11"}'
curl -X POST http://localhost:3102/contas -H "Content-Type: application/json" -d '{"tipo":"corrente","saldo":100,"clienteId":1}'      # 201
curl -X POST http://localhost:3102/contas -H "Content-Type: application/json" -d '{"tipo":"corrente","saldo":100,"clienteId":999}'    # 422
curl -X DELETE http://localhost:3101/clientes/1                                                                                       # 409
```

Pare o `clientes-service` e repita o segundo comando: a resposta é 503, e não uma espera sem fim.

## O simulador de falha (só para a aula)

O `clientes-service` tem uma rota que não existiria em um serviço de verdade:

```bash
curl -X PUT http://localhost:3101/caos -H "Content-Type: application/json" -d '{"atrasoMs":5000}'   # /clientes passa a demorar 5 s
curl -X PUT http://localhost:3101/caos -H "Content-Type: application/json" -d '{"falhas":2}'        # as 2 próximas respostas são 503
curl -X PUT http://localhost:3101/caos -H "Content-Type: application/json" -d '{}'                  # volta ao normal
```

## O que mudou em relação à Semana 9

- `contas-service`: `src/config.js`, `src/clients/clientesClient.js` (chamada HTTP com tempo máximo de espera), `src/utils/comRetry.js` (novas tentativas com espera crescente e sorteio) e a regra "o cliente precisa existir" de volta em `src/services/contaService.js`.
- `clientes-service`: `src/middleware/caos.js` e a rota `PUT /caos`; `src/config.js`, `src/clients/contasClient.js`, `src/utils/comRetry.js` e a regra "cliente com contas não pode ser removido" de volta em `src/services/clienteService.js`.
- `compose.yaml`: as variáveis `CLIENTES_URL` e `CONTAS_URL`.

## Variáveis de ambiente

| Variável | Padrão | Para quê |
|---|---|---|
| `PORT` | 3101 ou 3102 | Porta do serviço |
| `DB_FILE` | `clientes.db` ou `contas.db` | Arquivo do banco |
| `CLIENTES_URL` | `http://localhost:3101` | Endereço do `clientes-service` (lida pelo `contas-service`) |
| `CONTAS_URL` | `http://localhost:3102` | Endereço do `contas-service` (lida pelo `clientes-service`) |
| `TIMEOUT_MS` | 2000 | Tempo máximo de espera por chamada |
| `TENTATIVAS` | 3 | Número máximo de tentativas |
