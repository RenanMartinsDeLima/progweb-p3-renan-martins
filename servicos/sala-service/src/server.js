import app from './app.js';
import { sequelize } from './db.js';

const PORT = process.env.PORT ?? 3104;

// Cria as tabelas que ainda não existem, a partir dos modelos.
// Só depois disso o serviço começa a atender.
await sequelize.sync();

app.listen(PORT, () => {
  console.log(`🚀 sala-service em http://localhost:${PORT}`);
});
