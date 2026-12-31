import { DataTypes } from 'sequelize';
import { sequelize } from '../db.js';

const Filme = sequelize.define('Filme', {
  titulo: { type: DataTypes.STRING, allowNull: false },
  duracaoMinutos: { type: DataTypes.INTEGER, allowNull: false, field: 'duracao_minutos' },
  classificacaoIndicativa: { type: DataTypes.STRING, allowNull: false, field: 'classificacao_indicativa' },
}, {
  tableName: 'filmes',
  timestamps: false,
});

export const filmeModel = {
  async listar() {
    return Filme.findAll({ order: [['id', 'ASC']], raw: true });
  },

  async buscarPorId(id) {
    return Filme.findByPk(id, { raw: true });
  },

  async inserir({ titulo, duracaoMinutos, classificacaoIndicativa }) {
    const novo = await Filme.create({ titulo, duracaoMinutos, classificacaoIndicativa });
    return novo.toJSON();
  },

  async atualizar(id, { titulo, duracaoMinutos, classificacaoIndicativa }) {
    const registro = await Filme.findByPk(id);
    if (!registro) return null;
    await registro.update({ titulo, duracaoMinutos, classificacaoIndicativa }); // o id nunca muda
    return registro.toJSON();
  },

  async remover(id) {
    return (await Filme.destroy({ where: { id } })) > 0;
  },
};
