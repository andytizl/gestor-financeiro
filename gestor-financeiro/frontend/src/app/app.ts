import { CurrencyPipe } from '@angular/common';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormularioComponent } from './components/formulario';
import { GraficoComponent } from './components/grafico';
import { ListaComponent } from './components/lista';
import { Movimentacao, Tipo } from './models/movimentacao';
import { MovimentacaoService } from './services/movimentacao.service';

@Component({
  selector: 'app-root',
  imports: [CurrencyPipe, FormularioComponent, ListaComponent, GraficoComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  private service = inject(MovimentacaoService);

  movimentacoes = signal<Movimentacao[]>([]);
  emEdicao = signal<Movimentacao | null>(null);
  erro = signal('');

  // Recalculados automaticamente quando a lista muda
  receitas = computed(() => this.somar('receita'));
  despesas = computed(() => this.somar('despesa'));
  saldo = computed(() => this.receitas() - this.despesas());

  ngOnInit() {
    this.carregar();
  }

  carregar() {
    this.service.listar().subscribe({
      next: (lista) => {
        this.movimentacoes.set(lista);
        this.erro.set('');
      },
      error: () => this.erro.set('Não foi possível carregar os dados. A API está rodando?'),
    });
  }

  salvar(movimentacao: Movimentacao, formulario: FormularioComponent) {
    const id = this.emEdicao()?._id;
    const requisicao = id
      ? this.service.atualizar(id, movimentacao)
      : this.service.criar(movimentacao);

    requisicao.subscribe({
      next: () => {
        this.emEdicao.set(null);
        formulario.limpar();
        this.carregar();
      },
      error: () => this.erro.set('Não foi possível salvar a movimentação.'),
    });
  }

  excluir(movimentacao: Movimentacao) {
    if (!confirm(`Excluir "${movimentacao.descricao}"?`)) return;

    this.service.excluir(movimentacao._id!).subscribe({
      next: () => {
        if (this.emEdicao()?._id === movimentacao._id) this.emEdicao.set(null);
        this.carregar();
      },
      error: () => this.erro.set('Não foi possível excluir a movimentação.'),
    });
  }

  private somar(tipo: Tipo) {
    // soma em centavos para evitar erro de arredondamento
    const centavos = this.movimentacoes()
      .filter((m) => m.tipo === tipo)
      .reduce((total, m) => total + Math.round(m.valor * 100), 0);
    return centavos / 100;
  }
}
