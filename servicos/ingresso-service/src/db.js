import { Sequelize } from 'sequelize';

// Um banco só deste serviço. Nenhum outro serviço abre este arquivo.
const arquivo = process.env.DB_FILE ?? 'ingressos.db';

export const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: arquivo,
  logging: false, // troque por console.log para ver o SQL que o ORM gera
});
