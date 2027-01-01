// Onde estão os outros serviços e quanto esperar por eles.
// Na sua máquina: localhost. No Compose: o nome do serviço (veja o compose.yaml).
export const CLIENTE_URL = process.env.CLIENTE_URL ?? 'http://localhost:3101';
export const SALA_URL = process.env.SALA_URL ?? 'http://localhost:3104';
export const TIMEOUT_MS = Number(process.env.TIMEOUT_MS ?? 2000);
export const TENTATIVAS = Number(process.env.TENTATIVAS ?? 3);
