import { DataTypes } from 'sequelize';
import { sequelize } from '../db.js';

const Ingresso = sequelize.define('Ingresso', {
  salaId: { type: DataTypes.INTEGER, allowNull: false, field: 'sala_id' },
  clienteId: { type: DataTypes.INTEGER, allowNull: false, field: 'cliente_id' },
  assento: { type: DataTypes.INTEGER, allowNull: false },
}, {
  tableName: 'ingressos',
  timestamps: false,
  // O mesmo assento não se repete na mesma sala
  indexes: [{ unique: true, fields: ['sala_id', 'assento'] }],
});

export const ingressoModel = {
  async listar() {
    return Ingresso.findAll({ order: [['id', 'ASC']], raw: true });
  },

  async buscarPorId(id) {
    return Ingresso.findByPk(id, { raw: true });
  },

  async buscarPorAssento(salaId, assento) {
    return Ingresso.findOne({ where: { salaId, assento }, raw: true });
  },

  async inserir({ salaId, clienteId, assento }) {
    const novo = await Ingresso.create({ salaId, clienteId, assento });
    return novo.toJSON();
  },

  async atualizar(id, { salaId, clienteId, assento }) {
    const registro = await Ingresso.findByPk(id);
    if (!registro) return null;
    await registro.update({ salaId, clienteId, assento }); // o id nunca muda
    return registro.toJSON();
  },

  async remover(id) {
    return (await Ingresso.destroy({ where: { id } })) > 0;
  },
};
