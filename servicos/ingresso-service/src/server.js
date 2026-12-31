import app from './app.js';
import { sequelize } from './db.js';

const PORT = process.env.PORT ?? 3102;

// Cria as tabelas que ainda não existem, a partir dos modelos.
// Só depois disso o serviço começa a atender.
await sequelize.sync();

app.listen(PORT, () => {
  console.log(`🚀 ingresso-service em http://localhost:${PORT}`);
});
