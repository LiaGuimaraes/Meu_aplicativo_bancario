import { Component, signal, inject } from '@angular/core';
import { MatToolbarModule } from  '@angular/material/toolbar' ;
import { MatIconModule } from  '@angular/material/icon' ;
import { MatButtonModule } from  '@angular/material/button' ;
import { RouterOutlet, RouterLink, Router } from '@angular/router';
import { Autenticacao } from './services/autenticacao';
import { CommonModule } from '@angular/common';




@Component({
  selector: 'app-root',
  standalone: true,
  imports:
  [MatToolbarModule,
  MatButtonModule,
  MatIconModule,
  RouterOutlet,
  RouterLink,
  CommonModule
],

  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('agora');
  private auth = inject(Autenticacao);
  private router = inject(Router);

  usuario$ = this.auth.usuarioLogado$;

  sair() {
    this.auth.deslogar();
    this.router.navigate(['/']);
  }

}


