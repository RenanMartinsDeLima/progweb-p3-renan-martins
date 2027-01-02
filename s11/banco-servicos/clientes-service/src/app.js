import express from 'express';
import clientesRouter from './routes/clientes.js';
import { logger } from './middleware/logger.js';
import { errorHandler } from './middleware/errorHandler.js';
import { caos, configurarCaos } from './middleware/caos.js';

const app = express();

app.use(express.json()); // lê o body JSON para req.body
app.use(logger);         // loga toda requisição

// --- Quem sou eu: cada serviço responde pelo seu nome ---
app.get('/', (req, res) => {
  res.json({ servico: 'clientes-service', versao: '1.0.0', rotas: ['/clientes'] });
});

// --- Só para a aula: simulador de lentidão e de falha (veja middleware/caos.js) ---
app.put('/caos', configurarCaos);

// --- Rotas: só o que pertence a este serviço ---
app.use('/clientes', caos, clientesRouter);

// --- 404 para rotas que não existem ---
app.use((req, res) => {
  res.status(404).json({ erro: `Rota ${req.method} ${req.url} não existe` });
});

// --- Tratador de erro: SEMPRE o último ---
app.use(errorHandler);

export default app;
