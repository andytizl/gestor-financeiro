export type Tipo = 'receita' | 'despesa';

export interface Movimentacao {
  _id?: string; // gerado pelo MongoDB
  descricao: string;
  valor: number;
  tipo: Tipo;
  categoria: string;
  data: string;
}

export const CATEGORIAS: Record<Tipo, string[]> = {
  receita: ['Salário', 'Freelance', 'Outros'],
  despesa: ['Alimentação', 'Transporte', 'Moradia', 'Lazer', 'Saúde', 'Educação', 'Outros'],
};

export const CORES: Record<string, string> = {
  'Salário': '#2e7d32',
  'Freelance': '#00897b',
  'Alimentação': '#ef6c00',
  'Transporte': '#1565c0',
  'Moradia': '#6a1b9a',
  'Lazer': '#d81b60',
  'Saúde': '#c62828',
  'Educação': '#f9a825',
  'Outros': '#607d8b',
};
