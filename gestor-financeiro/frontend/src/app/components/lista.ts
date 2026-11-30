import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CORES, Movimentacao } from '../models/movimentacao';

@Component({
  selector: 'app-lista',
  imports: [CurrencyPipe, DatePipe, FormsModule],
  template: `
    <section class="cartao">
      <h2>Movimentações</h2>
      <label>
        Filtrar por categoria:
        <select [(ngModel)]="filtro">
          <option value="">Todas</option>
          @for (categoria of categorias; track categoria) {
            <option [value]="categoria">{{ categoria }}</option>
          }
        </select>
      </label>

      <ul>
        @for (m of filtradas; track m._id) {
          <li [style.border-left-color]="cores[m.categoria]">
            <div class="info">
              <strong>{{ m.descricao }}</strong>
              <span class="etiqueta" [style.background]="cores[m.categoria]">{{ m.categoria }}</span>
              <!-- UTC evita que a data apareça um dia antes no Brasil -->
              <small>{{ m.data | date: 'dd/MM/yyyy' : 'UTC' }}</small>
            </div>
            <span [class]="m.tipo">
              {{ m.tipo === 'despesa' ? '-' : '+' }} {{ m.valor | currency: 'BRL' }}
            </span>
            <button type="button" (click)="editar.emit(m)">Editar</button>
            <button type="button" (click)="excluir.emit(m)">Excluir</button>
          </li>
        } @empty {
          <li>Nenhuma movimentação encontrada.</li>
        }
      </ul>
    </section>
  `,
  styles: `
    ul { list-style: none; padding: 0; }
    li { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; padding: 10px;
         border-left: 6px solid #ccc; border-bottom: 1px solid #eee; }
    .info { flex: 1; min-width: 200px; display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
    .etiqueta { color: #fff; border-radius: 10px; padding: 2px 8px; font-size: .8rem; }
    .receita { color: #2e7d32; }
    .despesa { color: #c62828; }
  `,
})
export class ListaComponent {
  @Input() movimentacoes: Movimentacao[] = [];
  @Output() editar = new EventEmitter<Movimentacao>();
  @Output() excluir = new EventEmitter<Movimentacao>();

  cores = CORES;
  categorias = Object.keys(CORES);
  filtro = '';

  get filtradas() {
    return this.filtro
      ? this.movimentacoes.filter((m) => m.categoria === this.filtro)
      : this.movimentacoes;
  }
}
