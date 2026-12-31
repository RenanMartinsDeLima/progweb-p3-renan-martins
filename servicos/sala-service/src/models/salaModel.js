import { DataTypes } from 'sequelize';
import { sequelize } from '../db.js';

const Sala = sequelize.define('Sala', {
  numero: { type: DataTypes.INTEGER, allowNull: false, unique: true },
  capacidade: { type: DataTypes.INTEGER, allowNull: false },
}, {
  tableName: 'salas',
  timestamps: false,
});

export const salaModel = {
  async listar() {
    return Sala.findAll({ order: [['id', 'ASC']], raw: true });
  },

  async buscarPorId(id) {
    return Sala.findByPk(id, { raw: true });
  },

  async buscarPorNumero(numero) {
    return Sala.findOne({ where: { numero }, raw: true });
  },

  async inserir({ numero, capacidade }) {
    const novo = await Sala.create({ numero, capacidade });
    return novo.toJSON();
  },

  async atualizar(id, { numero, capacidade }) {
    const registro = await Sala.findByPk(id);
    if (!registro) return null;
    await registro.update({ numero, capacidade }); // o id nunca muda
    return registro.toJSON();
  },

  async remover(id) {
    return (await Sala.destroy({ where: { id } })) > 0;
  },
};
