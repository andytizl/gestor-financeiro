require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const movimentacaoRoutes = require('./routes/movimentacao.routes');

const app = express();
app.use(cors()); // permite que o Angular (porta 4200) acesse a API
app.use(express.json());
app.use('/api/movimentacoes', movimentacaoRoutes);

// Tratamento de erros: sempre responde em JSON
app.use((erro, req, res, next) => {
  if (erro.name === 'ValidationError' || erro.name === 'CastError' || erro.type === 'entity.parse.failed') {
    return res.status(400).json({ mensagem: 'Dados inválidos', detalhe: erro.message });
  }
  console.error(erro);
  res.status(500).json({ mensagem: 'Erro interno no servidor' });
});

const PORT = process.env.PORT || 3000;

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('MongoDB conectado');
    app.listen(PORT, () => console.log(`API em http://localhost:${PORT}`));
  })
  .catch((erro) => {
    console.error('Falha ao conectar no MongoDB:', erro.message);
    process.exit(1);
  });
