import { DataTypes } from 'sequelize';
import { sequelize } from '../db.js';

// No código: camelCase (clienteId). No banco: snake_case (cliente_id).
// A opção "field" faz a tradução que o AS fazia no SQL da Semana 5.
const Conta = sequelize.define('Conta', {
  tipo:  { type: DataTypes.STRING, allowNull: false },
  saldo: { type: DataTypes.REAL, allowNull: false },
  // Só o número. Não é chave estrangeira: a tabela de clientes está em outro banco.
  clienteId: { type: DataTypes.INTEGER, allowNull: false, field: 'cliente_id' },
  criadaEm:  { type: DataTypes.STRING, allowNull: false, field: 'criada_em' },
}, {
  tableName: 'contas',
  timestamps: false,
});

export const contaModel = {
  async listar() {
    return Conta.findAll({ order: [['id', 'ASC']], raw: true });
  },

  async listarPorCliente(clienteId) {
    return Conta.findAll({ where: { clienteId }, order: [['id', 'ASC']], raw: true });
  },

  async buscarPorId(id) {
    return Conta.findByPk(id, { raw: true });
  },

  async inserir({ tipo, saldo, clienteId }) {
    const nova = await Conta.create({
      tipo,
      saldo: Number(saldo),
      clienteId: Number(clienteId),
      criadaEm: new Date().toISOString(),
    });
    return nova.toJSON();
  },

  async atualizar(id, dados) {
    const conta = await Conta.findByPk(id);
    if (!conta) return null;
    const { tipo, saldo, clienteId } = { ...conta.toJSON(), ...dados };
    await conta.update({ tipo, saldo: Number(saldo), clienteId: Number(clienteId) });
    return conta.toJSON();
  },

  async remover(id) {
    const apagadas = await Conta.destroy({ where: { id } });
    return apagadas > 0;
  },
};
