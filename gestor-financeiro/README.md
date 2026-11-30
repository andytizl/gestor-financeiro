# Gestor Financeiro Pessoal

Controle de receitas e despesas com **Angular**, **Node.js (Express)**, **MongoDB** e **Mongoose**.

## Funcionalidades
- Cadastrar, listar, editar e excluir movimentações
- Filtro e cores por categoria
- Receitas, despesas e saldo
- Gráfico de pizza das despesas por categoria

## Como executar
Pré-requisitos: Node.js 22.12 ou superior (versão LTS) e MongoDB (local ou Atlas).

### Backend
```bash
cd backend
npm install
copy .env.example .env    # Linux/Mac: cp .env.example .env
npm start
```
Para usar o Atlas, troque `MONGODB_URI` no arquivo `.env`.

### Frontend (em outro terminal)
```bash
cd frontend
npm install
npx ng serve
```
Acesse http://localhost:4200

## API
| Verbo | Rota | Ação | Sucesso |
|---|---|---|---|
| GET | /api/movimentacoes | listar | 200 |
| GET | /api/movimentacoes/:id | buscar uma | 200 |
| POST | /api/movimentacoes | criar | 201 |
| PUT | /api/movimentacoes/:id | atualizar | 200 |
| DELETE | /api/movimentacoes/:id | excluir | 204 |

Erros: 400 (dados inválidos), 404 (não encontrada), 500 (erro interno).
