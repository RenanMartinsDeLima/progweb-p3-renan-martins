import { erro } from './erro.js';

export function texto(valor, campo) {
  if (typeof valor !== 'string' || !valor.trim()) throw erro(400, `Campo "${campo}" é obrigatório`);
  return valor.trim();
}

export function inteiroPositivo(valor, campo) {
  const n = Number(valor);
  if (!Number.isInteger(n) || n <= 0) throw erro(400, `"${campo}" deve ser um inteiro positivo`);
  return n;
}
