// Onde está o outro serviço e quanto esperar por ele.
// Na sua máquina: localhost. No Compose: o nome do serviço (veja o compose.yaml).
export const CLIENTES_URL = process.env.CLIENTES_URL ?? 'http://localhost:3101';
export const TIMEOUT_MS = Number(process.env.TIMEOUT_MS ?? 2000);
export const TENTATIVAS = Number(process.env.TENTATIVAS ?? 3);
