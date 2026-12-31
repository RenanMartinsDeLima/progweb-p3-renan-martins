import { DataTypes } from 'sequelize';
import { sequelize } from '../db.js';

const Cliente = sequelize.define('Cliente', {
  nome: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false, unique: true },
}, {
  tableName: 'clientes',
  timestamps: false,
});

export const clienteModel = {
  async listar() {
    return Cliente.findAll({ order: [['id', 'ASC']], raw: true });
  },

  async buscarPorId(id) {
    return Cliente.findByPk(id, { raw: true });
  },

  async buscarPorEmail(email) {
    return Cliente.findOne({ where: { email }, raw: true });
  },

  async inserir({ nome, email }) {
    const novo = await Cliente.create({ nome, email });
    return novo.toJSON();
  },

  async atualizar(id, { nome, email }) {
    const registro = await Cliente.findByPk(id);
    if (!registro) return null;
    await registro.update({ nome, email }); // o id nunca muda
    return registro.toJSON();
  },

  async remover(id) {
    return (await Cliente.destroy({ where: { id } })) > 0;
  },
};
