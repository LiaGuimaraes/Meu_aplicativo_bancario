import { Investimentos } from './../services/investimentos';
import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from "@angular/material/button";



@Component({
  selector: 'app-simulacao',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, MatButtonModule],
  templateUrl: './simulacao.html',
  styleUrl: './simulacao.scss',
})
export class Simulacao {

  private investimentoService = inject(Investimentos);
  listaInvestimentos: any[] = [];
  investimentoSelecionado: any = null;
  dropdownAberto = false;
  resultadoFinal: number | null = null;

  formularioSimulacao = new FormGroup({
    investimento: new FormControl('', [Validators.required]),
    valor: new FormControl("", [Validators.required, Validators.min(1)]),
    prazo: new FormControl("", [Validators.required, Validators.min(1)])
  })

constructor(){
  this.investimentoService.buscarInvestimentos().subscribe(lista => [
    this.listaInvestimentos = lista.filter(inv => inv.simulavel)
  ]);
}

toggleDropdown() {
    this.dropdownAberto = !this.dropdownAberto;
}

selecionarInvestimento(inv: any) {
  this.investimentoSelecionado = inv;
  this.formularioSimulacao.patchValue({
    investimento: inv.id
  });
  this.dropdownAberto = false;
}

simular() {
  if (this.formularioSimulacao.invalid || !this.investimentoSelecionado) return;

  const { valor, prazo } = this.formularioSimulacao.value;
  const inv = this.investimentoSelecionado;

  // valor vem como string (ex: "10", "10,00", "1.000,50")
  const valorStr = String(valor ?? '').trim();

  if (!valorStr) return;

  // limpa formato brasileiro: remove pontos, troca vírgula por ponto
  const valorNumero = Number(
    valorStr
      .replace(/\./g, '')
      .replace(',', '.')
  );

  if (isNaN(valorNumero) || valorNumero <= 0) return;

  const taxaAnual = Number(inv.rentabilidade);
  const taxaMensal = Math.pow(1 + taxaAnual, 1 / 12) - 1;

  const valorFinal = valorNumero * Math.pow(1 + taxaMensal, Number(prazo));
  this.resultadoFinal = Number(valorFinal.toFixed(2));
}
}
