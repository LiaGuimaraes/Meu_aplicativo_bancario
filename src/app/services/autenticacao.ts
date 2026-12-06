import { HttpClient } from '@angular/common/http';
import { environment } from './../../environments/environment';
import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Cliente } from '../model/cliente.model';

@Injectable({ providedIn: 'root' })
export class Autenticacao {

  private urlApi = environment.urlApi;

  private usuarioLogadoSubject = new BehaviorSubject<Cliente | null>(null);
  private usuarioCarregado = false;

  private http = inject(HttpClient);

  get usuarioLogado$() {
    if (!this.usuarioCarregado) {
      this.usuarioCarregado = true;
      this.carregarUsuario();
    }
    return this.usuarioLogadoSubject.asObservable();
  }

  private carregarUsuario() {
    if (typeof window === 'undefined') return;

    const dados = localStorage.getItem('usuarioLogado');
    if (dados) {
      const usuario = JSON.parse(dados);
      this.usuarioLogadoSubject.next(usuario);
    }
  }

  autenticar(email: string, senha: string) {
    return this.http.get<Cliente[]>(`${this.urlApi}/clientes?email=${email}&senha=${senha}`);
  }

  logar(usuario: Cliente) {
    localStorage.setItem('usuarioLogado', JSON.stringify(usuario));
    this.usuarioLogadoSubject.next({ ...usuario });
  }

  deslogar() {
    localStorage.removeItem('usuarioLogado');
    this.usuarioLogadoSubject.next(null);
  }
}
