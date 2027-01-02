// Onde está o outro serviço e quanto esperar por ele.
// Na sua máquina: localhost. No Compose: o nome do serviço (veja o compose.yaml).
export const CONTAS_URL = process.env.CONTAS_URL ?? 'http://localhost:3102';
export const TIMEOUT_MS = Number(process.env.TIMEOUT_MS ?? 2000);
export const TENTATIVAS = Number(process.env.TENTATIVAS ?? 3);
