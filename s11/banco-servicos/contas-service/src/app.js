import express from 'express';
import contasRouter from './routes/contas.js';
import { logger } from './middleware/logger.js';
import { errorHandler } from './middleware/errorHandler.js';

const app = express();

app.use(express.json()); // lê o body JSON para req.body
app.use(logger);         // loga toda requisição

// --- Quem sou eu: cada serviço responde pelo seu nome ---
app.get('/', (req, res) => {
  res.json({ servico: 'contas-service', versao: '1.0.0', rotas: ['/contas'] });
});

// --- Rotas: só o que pertence a este serviço ---
app.use('/contas', contasRouter);

// --- 404 para rotas que não existem ---
app.use((req, res) => {
  res.status(404).json({ erro: `Rota ${req.method} ${req.url} não existe` });
});

// --- Tratador de erro: SEMPRE o último ---
app.use(errorHandler);

export default app;
