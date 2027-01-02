// SÓ PARA A AULA. Simula um serviço lento ou instável, sem reiniciar nada.
//   PUT /caos  { "atrasoMs": 5000 }  → cada resposta de /clientes demora 5 s
//   PUT /caos  { "falhas": 2 }       → as 2 próximas respostas de /clientes são 503
//   PUT /caos  {}                    → volta ao normal
// Em um serviço de verdade, este arquivo não existe.
const estado = { atrasoMs: 0, falhas: 0 };

export function configurarCaos(req, res) {
  estado.atrasoMs = Number(req.body?.atrasoMs ?? 0);
  estado.falhas = Number(req.body?.falhas ?? 0);
  res.json(estado);
}

export function caos(req, res, next) {
  if (estado.falhas > 0) {
    estado.falhas--;
    return res.status(503).json({ erro: 'Falha simulada' });
  }
  if (estado.atrasoMs > 0) return setTimeout(next, estado.atrasoMs);
  next();
}
