import { Component, EventEmitter, Input, OnChanges, Output } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { CATEGORIAS, Movimentacao } from '../models/movimentacao';

// Data de hoje no fuso local, no formato AAAA-MM-DD
function hoje() {
  return new Date().toLocaleDateString('sv-SE');
}

function formularioVazio(): Movimentacao {
  return { descricao: '', valor: 0, tipo: 'despesa', categoria: 'Alimentação', data: hoje() };
}

@Component({
  selector: 'app-formulario',
  imports: [FormsModule],
  template: `
    <form #form="ngForm" class="cartao" (ngSubmit)="enviar(form)">
      <h2>{{ movimentacao ? 'Editar movimentação' : 'Nova movimentação' }}</h2>
      <input name="descricao" placeholder="Descrição" [(ngModel)]="dados.descricao" required />
      <input name="valor" type="number" step="0.01" min="0.01" placeholder="Valor"
             [(ngModel)]="dados.valor" required />
      <select name="tipo" [(ngModel)]="dados.tipo" (ngModelChange)="trocarTipo()">
        <option value="receita">Receita</option>
        <option value="despesa">Despesa</option>
      </select>
      <select name="categoria" [(ngModel)]="dados.categoria">
        @for (categoria of categorias[dados.tipo]; track categoria) {
          <option [value]="categoria">{{ categoria }}</option>
        }
      </select>
      <input name="data" type="date" [(ngModel)]="dados.data" required />
      <button type="submit" [disabled]="form.invalid || !dados.descricao.trim() || !(dados.valor > 0)">
        {{ movimentacao ? 'Salvar' : 'Adicionar' }}
      </button>
      @if (movimentacao) {
        <button type="button" (click)="cancelar.emit()">Cancelar</button>
      }
    </form>
  `,
  styles: `
    form { display: flex; flex-wrap: wrap; gap: 8px; }
    h2 { width: 100%; margin: 0; }
  `,
})
export class FormularioComponent implements OnChanges {
  @Input() movimentacao: Movimentacao | null = null;
  @Output() salvar = new EventEmitter<Movimentacao>();
  @Output() cancelar = new EventEmitter<void>();

  categorias = CATEGORIAS;
  dados = formularioVazio();

  // Executa quando o componente pai escolhe (ou cancela) uma edição
  ngOnChanges() {
    this.dados = this.movimentacao
      ? { ...this.movimentacao, data: this.movimentacao.data.slice(0, 10) }
      : formularioVazio();
  }

  trocarTipo() {
    this.dados.categoria = this.categorias[this.dados.tipo][0];
  }

  enviar(form: NgForm) {
    if (form.invalid) return;
    const { descricao, valor, tipo, categoria, data } = this.dados;
    this.salvar.emit({ descricao: descricao.trim(), valor, tipo, categoria, data });
  }

  limpar() {
    this.dados = formularioVazio();
  }
}
