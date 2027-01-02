# banco-servicos — Semana 11 (Parte A pronta)

Os dois serviços da Semana 10, agora com testes automatizados. O arquivo `ci.yml`, que vem ao lado desta pasta no zip, é o workflow do GitHub Actions que roda esses testes.

| Serviço | Porta | Testes | O que os testes cobrem |
|---|---|---|---|
| `clientes-service` | 3101 | `test/comRetry.test.js`, `test/clientes.api.test.js` | Novas tentativas; cadastro (201, 409, 400), busca (404) e remoção (409 e 204) |
| `contas-service` | 3102 | `test/comRetry.test.js`, `test/contas.api.test.js` | Novas tentativas; lista, abertura de conta (201, 422, 400), busca (404) e o outro serviço fora do ar (503) |

## Onde colocar

Descompacte dentro de `s11/`, no seu repositório `progweb-p3-nome-sobrenome`. O resultado é `s11/banco-servicos/` e `s11/ci.yml`. Mova o `ci.yml` para `.github/workflows/ci.yml`, **na raiz do repositório**: o GitHub só lê workflows nessa pasta.

## Como rodar os testes

Requer Node 22.12 ou superior. Em cada serviço:

```bash
cd clientes-service
npm install
npm test
```

```bash
cd contas-service
npm install
npm test
```

Cada serviço mostra 9 testes passando. Os testes não usam as portas 3101 e 3102, não criam arquivo `.db` e não precisam do outro serviço no ar:

- o banco é criado em memória (`DB_FILE=:memory:`);
- o serviço sobe em uma porta livre, escolhida pelo sistema (`app.listen(0)`);
- o outro serviço é substituído por um dublê, um servidor HTTP de poucas linhas dentro do próprio arquivo de teste.

## Como rodar os serviços

Igual à Semana 10: `npm run dev` em cada serviço, ou `docker compose up --build` nesta pasta.

## O que mudou em relação à Semana 10

- `package.json` de cada serviço: o script `"test": "node --test"`.
- `clientes-service/test/` e `contas-service/test/`: os arquivos de teste.
- Nenhum arquivo de `src/` mudou. O código da Semana 10 já estava pronto para ser testado: o `app.js` não abre a porta, e o endereço do outro serviço e o arquivo do banco vêm de variáveis de ambiente.

## Variáveis de ambiente

| Variável | Padrão | Para quê |
|---|---|---|
| `PORT` | 3101 ou 3102 | Porta do serviço |
| `DB_FILE` | `clientes.db` ou `contas.db` | Arquivo do banco (`:memory:` nos testes) |
| `CLIENTES_URL` | `http://localhost:3101` | Endereço do `clientes-service` (lida pelo `contas-service`) |
| `CONTAS_URL` | `http://localhost:3102` | Endereço do `contas-service` (lida pelo `clientes-service`) |
| `TIMEOUT_MS` | 2000 | Tempo máximo de espera por chamada |
| `TENTATIVAS` | 3 | Número máximo de tentativas |
