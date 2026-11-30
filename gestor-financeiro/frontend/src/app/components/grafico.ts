import { CurrencyPipe, PercentPipe } from '@angular/common';
import { Component, Input } from '@angular/core';
import { CORES, Movimentacao } from '../models/movimentacao';

@Component({
  selector: 'app-grafico',
  imports: [CurrencyPipe, PercentPipe],
  template: `
    <section class="cartao">
      <h2>Despesas por categoria</h2>
      @if (fatias.length) {
        <div class="area">
          <div class="pizza" role="img" aria-label="Gráfico de pizza das despesas" [style.background]="gradiente"></div>
          <ul>
            @for (f of fatias; track f.categoria) {
              <li>
                <span class="cor" [style.background]="f.cor"></span>
                {{ f.categoria }}: {{ f.total | currency: 'BRL' }} ({{ f.parte | percent: '1.0-1' }})
              </li>
            }
          </ul>
        </div>
      } @else {
        <p>Cadastre uma despesa para ver o gráfico.</p>
      }
    </section>
  `,
  styles: `
    .area { display: flex; flex-wrap: wrap; gap: 24px; align-items: center; }
    .pizza { width: 200px; height: 200px; border-radius: 50%; }
    ul { list-style: none; padding: 0; }
    .cor { display: inline-block; width: 12px; height: 12px; margin-right: 6px; border-radius: 3px; }
  `,
})
export class GraficoComponent {
  @Input() movimentacoes: Movimentacao[] = [];

  get fatias() {
    const totais = new Map<string, number>();
    let soma = 0;

    for (const m of this.movimentacoes) {
      if (m.tipo !== 'despesa') continue;
      totais.set(m.categoria, (totais.get(m.categoria) ?? 0) + m.valor);
      soma += m.valor;
    }

    return [...totais].map(([categoria, total]) => ({
      categoria,
      total,
      parte: total / soma,
      cor: CORES[categoria],
    }));
  }

  // Monta a pizza só com CSS: cada categoria ocupa um trecho do círculo
  get gradiente() {
    let inicio = 0;
    const trechos = this.fatias.map((f) => {
      const fim = inicio + f.parte * 100;
      const trecho = `${f.cor} ${inicio}% ${fim}%`;
      inicio = fim;
      return trecho;
    });
    return `conic-gradient(${trechos.join(', ')})`;
  }
}
