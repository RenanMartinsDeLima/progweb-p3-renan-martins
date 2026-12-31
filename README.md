# Cinema · Microsserviços

API de um cinema dividida em serviços, para cadastrar filmes, salas, clientes e ingressos. Projeto 3 da disciplina de Programação Web (UEPB, 2026.2).

**Tecnologias:** Node.js, Express, Sequelize, SQLite e Docker Compose.

## Serviços

| Serviço | Rota | Porta | Banco |
|---|---|---|---|
| `cliente-service` | `/clientes` | 3101 | `clientes.db` |
| `ingresso-service` | `/ingressos` | 3102 | `ingressos.db` |
| `filme-service` | `/filmes` | 3103 | `filmes.db` |
| `sala-service` | `/salas` | 3104 | `salas.db` |

Todos têm listagem, busca por id, cadastro, edição e remoção.

## Comunicação entre serviços

Antes de gravar um ingresso, o `ingresso-service` pergunta por HTTP se o cliente e a sala existem e se o assento cabe na sala. Cada consulta tem timeout de 2 s e até 3 tentativas. Se o outro serviço não responder, a resposta é 503 e nada é gravado.

## Como rodar

É preciso ter o Node 22.12 ou superior. Em cada pasta de `servicos/`, em um terminal separado:

```bash
npm install
npm run dev
```

Ou, com o Docker, todos de uma vez:

```bash
cd servicos
docker compose up --build
```

## Estrutura

- `servicos/`: os serviços do Projeto 3.
- `ARQUITETURA.md`: domínio, decomposição e comunicação entre serviços.
- `s9/` e `s10/`: exercícios feitos em aula.