const Movimentacao = require('../models/Movimentacao');

const naoEncontrada = (res) => res.status(404).json({ mensagem: 'Movimentação não encontrada' });

exports.listar = async (req, res) => {
  const movimentacoes = await Movimentacao.find().sort({ data: -1, createdAt: -1 });
  res.json(movimentacoes);
};

exports.buscarPorId = async (req, res) => {
  const movimentacao = await Movimentacao.findById(req.params.id);
  if (!movimentacao) return naoEncontrada(res);
  res.json(movimentacao);
};

exports.criar = async (req, res) => {
  const movimentacao = await Movimentacao.create(req.body ?? {});
  res.status(201).json(movimentacao);
};

exports.atualizar = async (req, res) => {
  const movimentacao = await Movimentacao.findByIdAndUpdate(req.params.id, req.body ?? {}, {
    returnDocument: 'after',
    runValidators: true,
  });
  if (!movimentacao) return naoEncontrada(res);
  res.json(movimentacao);
};

exports.excluir = async (req, res) => {
  const movimentacao = await Movimentacao.findByIdAndDelete(req.params.id);
  if (!movimentacao) return naoEncontrada(res);
  res.status(204).end();
};
