import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { Investimentos } from '../../services/investimentos';
import { MatDialog } from '@angular/material/dialog';
import { DialogoPerfil } from '../../shared/dialogo-perfil/dialogo-perfil';

@Component({
  selector: 'app-tipos-investimentos',
  standalone: true,
  imports: [MatCardModule, MatButtonModule],
  templateUrl: './tipos-investimentos.html',
  styleUrl: './tipos-investimentos.scss',
})
export class TiposInvestimentos implements OnInit {

  private investimentos = inject(Investimentos);
  private cdr = inject(ChangeDetectorRef);
  private dialog = inject(MatDialog);

  listaDeInvestimentos: any[] = []

   ngOnInit(): void {
    this.investimentos.buscarInvestimentos().subscribe({
      next: (dados) => {
        console.log("dados recebidos do banco", dados)
        this.listaDeInvestimentos = dados;
        this.cdr.detectChanges();
      },
      error: (err) => console.error('Erro ao buscar perfis:', err)
    });
  }
  anuncioAcessibilidade: string = '';

  anunciar(nome: string) {
    this.anuncioAcessibilidade = `Selecionado: investimento em ${nome}`;
  }

  abrirDialog(investimento: any) {
    this.dialog.open(DialogoPerfil, {
      data: {
        perfis: investimento.perfis
      }
    });
  }


}
