# Arquitetura — Projeto 3

## 1. De onde venho: a arquitetura do meu Projeto 1

| No meu repositório | Que padrão é | O que isso garante |
|---|---|---|
| navegador, API (Render) e banco SQLite (`backend/src/db.js`) | Cliente-servidor em três camadas | O navegador não acessa o banco; todo acesso aos dados passa pela API |
| `backend/src/routes`, `controllers`, `services`, `models` | Quatro camadas lógicas | Cada camada tem uma responsabilidade: rota, HTTP, regra de negócio e dados |
| `backend/src/services/` e `models/` | Núcleo e adaptador | As regras não têm SQL, então dá para trocar o armazenamento mexendo principalmente nos models |
| `frontend/js/` (`ui`, `services`, `state`, `api.js`) | Camadas no cliente (SPA) | A tela, o estado e a comunicação com a API ficam separados |
| a API inteira (`backend/`) | Monólito de processo único | Uma só implantação, com chave estrangeira entre clientes e ingressos |

**Onde o padrão foi quebrado:** não encontrei SQL fora de `models/` e `db.js`, regra de negócio nos controllers nem `fetch` fora de `frontend/js/api.js` (conferi lendo os controllers, services e models e buscando por `fetch` no frontend). Há uma falha dentro da camada certa: o `ingressoService` confere a faixa e a ocupação do assento ao criar, mas não repete essas regras ao atualizar.

**Uma regra do Projeto 1 que cruza duas entidades:** não é possível remover um cliente que tenha ingressos.

## 2. O domínio do Projeto 3

Em uma frase: uma API para um cinema cadastrar filmes, salas, clientes e os ingressos vendidos.

| Entidade | Campos principais | Regras | Depende de |
|---|---|---|---|
| Filme | id, titulo, duracaoMinutos, classificacaoIndicativa | Título obrigatório; duração positiva; classificação L, 10, 12, 14, 16 ou 18 | Nenhuma |
| Sala | id, numero, capacidade | Número único; número e capacidade positivos | Nenhuma |
| Cliente | id, nome, email | Nome obrigatório; e-mail válido e único; com ingressos, não pode ser removido | Ingresso (só na remoção) |
| Ingresso | id, salaId, clienteId, assento | Assento não se repete na sala; cliente e sala precisam existir; assento dentro da capacidade | Cliente e Sala |

As regras do ingresso que dependem de outras entidades são conferidas por HTTP (seção 4). A remoção de cliente com ingressos ainda não está implementada.

## 3. A decomposição em serviços

| Serviço | Entidades | Porta | Banco |
|---|---|---|---|
| `cliente-service` | Cliente | 3101 | `clientes.db` |
| `ingresso-service` | Ingresso | 3102 | `ingressos.db` |
| `filme-service` | Filme | 3103 | `filmes.db` |
| `sala-service` | Sala | 3104 | `salas.db` |

**Por que cortei aqui:** cada entidade representa uma capacidade do cinema (cadastro de clientes, venda de ingressos, catálogo de filmes e gestão de salas). Assim, cada serviço pode ser alterado e implantado sozinho, ao custo de fazer as regras entre entidades passarem pela rede.

**Regras que cruzam serviços:**

| Regra | Quem precisa saber | De quem é o dado |
|---|---|---|
| O cliente do ingresso precisa existir | `ingresso-service` | `cliente-service` |
| A sala do ingresso precisa existir | `ingresso-service` | `sala-service` |
| O assento precisa caber na capacidade da sala | `ingresso-service` | `sala-service` |
| Cliente com ingressos não pode ser removido | `cliente-service` | `ingresso-service` |

**O que eu perco com a divisão:** o que mais dói é a chave estrangeira. O `ingresso-service` agora depende de outros dois serviços estarem no ar para vender, e o `cliente-service` ainda remove um cliente que ainda tem ingressos, deixando-os sem dono.

**Se fosse um produto de verdade, com uma pessoa só:** eu não dividiria; manteria um monólito modular, porque operar quatro serviços e quatro bancos custa mais do que o benefício para uma única pessoa.

## 4. Comunicação entre serviços

Estilo e formato: REST, com JSON sobre HTTP. Não usei gRPC nem GraphQL porque são apenas consultas simples por id, que o REST já resolve sem contrato extra nem novas dependências.

| Regra | Quem chama | Quem responde | Chamada | Timeout | Tentativas | Se o outro não responder |
|---|---|---|---|---|---|---|
| O cliente do ingresso precisa existir | `ingresso-service` | `cliente-service` | `GET /clientes/:id` | 2 s | 3 | 503, e nada é gravado |
| A sala do ingresso precisa existir | `ingresso-service` | `sala-service` | `GET /salas/:id` | 2 s | 3 | 503, e nada é gravado |
| O assento precisa caber na capacidade da sala | `ingresso-service` | `sala-service` | `GET /salas/:id` (mesma consulta) | 2 s | 3 | 503, e nada é gravado |

**O que eu repito e o que eu não repito:** repito só os `GET`, que são idempotentes, pois consultar de novo não altera nada no outro serviço. Não repito o `POST /ingressos`, porque uma repetição depois de uma resposta perdida tentaria vender o mesmo ingresso de novo.

**O que eu testei:** com o `cliente-service` parado, o `POST /ingressos` respondeu 503 em cerca de 0,2 s, com "Serviço de clientes indisponível. Tente de novo em instantes.", e o `GET /ingressos` continuou respondendo 200. Com o `sala-service` parado, respondeu 503 em cerca de 0,3 s, com a mensagem do serviço de salas. Com um serviço lento no lugar do `sala-service`, o 503 veio em cerca de 6,2 s (três tentativas de 2 s e as esperas).

**Onde uma fila caberia:** no envio do comprovante do ingresso por e-mail, que não precisa terminar antes da resposta da venda.