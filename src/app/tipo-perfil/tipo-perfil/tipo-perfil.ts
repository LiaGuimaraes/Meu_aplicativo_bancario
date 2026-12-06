import { MatButtonModule } from '@angular/material/button';
import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { Perfil } from '../../services/perfil';
import { ClienteService } from '../../services/cliente';

@Component({
  selector: 'app-tipo-perfil',
  standalone: true,
  imports: [MatCardModule, MatButtonModule],
  templateUrl: './tipo-perfil.html',
  styleUrl: './tipo-perfil.scss',
})
export class TipoPerfil implements OnInit {
  // Injeta o serviço que criamos antes
  private perfil = inject(Perfil);
  private cdr = inject(ChangeDetectorRef);
  private cliente = inject(ClienteService)
  // Variável que o HTML vai percorrer
  listaDePerfis: any[] = [];

  selecionarPerfil(perfilSelecionado: any) {
    const usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado')!);

    if (!usuarioLogado) {
      alert("Nenhum usuário logado encontrado");
      return;
    }

    const clienteAtualizado = {
      ...usuarioLogado,
      perfilId: perfilSelecionado.id
    };

    this.cliente.atualizar(clienteAtualizado).subscribe({
      next: () => {
        alert(`Perfil "${perfilSelecionado.nome}" selecionado com sucesso!`);
        localStorage.setItem('usuarioLogado', JSON.stringify(clienteAtualizado));
      },
      error: () => alert("Erro ao salvar perfil")
    });
  }



  ngOnInit(): void {
    console.log('componente iniciado')
    // Chama a API assim que o componente abre
    this.perfil.buscarPerfis().subscribe({
      next: (dados) => {
        console.log("dados recebidos do banco", dados)
        this.listaDePerfis = dados;
        this.cdr.detectChanges();
      },
      error: (err) => console.error('Erro ao buscar perfis:', err)
    });
  }
}
