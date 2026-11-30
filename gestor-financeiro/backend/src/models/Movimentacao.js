const mongoose = require('mongoose');

const CATEGORIAS = [
  'Salário', 'Freelance', 'Alimentação', 'Transporte',
  'Moradia', 'Lazer', 'Saúde', 'Educação', 'Outros',
];

const movimentacaoSchema = new mongoose.Schema(
  {
    descricao: { type: String, required: true, trim: true },
    valor: { type: Number, required: true, min: 0.01 },
    tipo: { type: String, required: true, enum: ['receita', 'despesa'] },
    categoria: { type: String, required: true, enum: CATEGORIAS },
    data: { type: Date, required: true },
  },
  { timestamps: true },
);

module.exports = mongoose.model('Movimentacao', movimentacaoSchema);
