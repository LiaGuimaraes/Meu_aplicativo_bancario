import { Cliente } from './../model/cliente.model';
import { Component, inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { compararSenhas } from '../shared/validators/password-match.validator';
import { CommonModule } from '@angular/common';
import { ClienteService } from '../services/cliente'; // o service
import { Cidade, Estado, IBGE } from '../services/ibge';
import { LiveAnnouncer } from '@angular/cdk/a11y';

@Component({
  selector: 'app-cadastro',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './cadastro.html',
  styleUrl: './cadastro.scss',
})
export class Cadastro implements OnInit {

  private cliente = inject(ClienteService);
  private ibge = inject(IBGE); // injeta o service do IBGE
  private liveannouncer = inject(LiveAnnouncer);

  estados: Estado[] = [];
  cidades: Cidade[] = [];


  formularioCadastro = new FormGroup({
    nome: new FormControl('', [Validators.required]),
    sobrenome: new FormControl('', [Validators.required]),
    dataNascimento: new FormControl('', [Validators.required]),
    estadoNascimento: new FormControl('', [Validators.required]),
    cidadeNascimento: new FormControl('', [Validators.required]),
    sexo: new FormControl('', [Validators.required]),
    email: new FormControl('', [Validators.required, Validators.email]),
    senha: new FormControl('', [Validators.required, Validators.minLength(6)]),
    confirmacao: new FormControl('', [Validators.required])
  },

  {
    validators: compararSenhas
  })



  ngOnInit() {

    // 1) Carregar estados ao iniciar
    this.ibge.getEstados().subscribe(estados => {
      this.estados = estados;
    });

    // 2) Quando o estado mudar, carregar cidades
    this.formularioCadastro.get('estadoNascimento')?.valueChanges.subscribe(uf => {

      // limpa cidades quando muda o estado
      this.cidades = [];
      this.formularioCadastro.get('cidadeNascimento')?.reset();

      if (uf) {
        this.ibge.getCidadesPorEstado(uf).subscribe(cidades => {
          this.cidades = cidades;
        });
      }
    });
  }

  aoSubmeter() {
  if (this.formularioCadastro.valid) {
    this.liveannouncer.announce('Formulário enviado com sucesso!', 'assertive');
    // Pegamos os valores e garantimos que seguem o contrato da Interface
    const novoUsuario = this.formularioCadastro.value as Cliente;

  this.cliente.salvar(novoUsuario).subscribe({
        next: (resposta: any) => {
          console.log('Sucesso ao salvar no db.json:', resposta);
          alert('Usuário cadastrado com sucesso!');
          this.formularioCadastro.reset();
        },
        error: (erro: any) => {
          console.error('Erro ao conectar com o backend:', erro);
          alert('Erro ao salvar. O backend (json-server) está rodando?');
        }
})
  }
}
}
