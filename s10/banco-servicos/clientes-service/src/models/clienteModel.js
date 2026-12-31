import { DataTypes } from 'sequelize';
import { sequelize } from '../db.js';

// O modelo descreve a tabela. O ORM gera o SQL a partir dele.
const Cliente = sequelize.define('Cliente', {
  nome:  { type: DataTypes.STRING, allowNull: false },
  cpf:   { type: DataTypes.STRING, allowNull: false, unique: true },
  email: { type: DataTypes.STRING },
}, {
  tableName: 'clientes',
  timestamps: false, // sem as colunas createdAt e updatedAt
});

// Mesmo contrato da Semana 5 (listar, buscarPorId, existeCpf, inserir,
// atualizar, remover). A diferença: o ORM devolve Promise, então tudo é async.
export const clienteModel = {
  async listar() {
    return Cliente.findAll({ order: [['id', 'ASC']], raw: true });
  },

  async buscarPorId(id) {
    return Cliente.findByPk(id, { raw: true }); // null se não existir
  },

  async existeCpf(cpf) {
    const total = await Cliente.count({ where: { cpf } });
    return total > 0;
  },

  async inserir({ nome, cpf, email }) {
    const novo = await Cliente.create({ nome, cpf, email: email ?? null });
    return novo.toJSON();
  },

  async atualizar(id, dados) {
    const cliente = await Cliente.findByPk(id);
    if (!cliente) return null;
    const { nome, cpf, email } = { ...cliente.toJSON(), ...dados };
    await cliente.update({ nome, cpf, email }); // o id nunca muda
    return cliente.toJSON();
  },

  async remover(id) {
    const apagadas = await Cliente.destroy({ where: { id } });
    return apagadas > 0; // true = removeu
  },
};
