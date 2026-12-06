import { Component, signal, ChangeDetectionStrategy, inject, OnInit, DestroyRef, viewChild, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import {merge} from 'rxjs';
import {FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';
import { RouterLink, Router } from "@angular/router";
import { Autenticacao } from '../services/autenticacao';





@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    MatButtonModule,
    MatCardModule,
    MatInputModule,
    MatFormFieldModule,
    MatCardModule,
    MatIcon,
    ReactiveFormsModule,
    RouterLink,

],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit, AfterViewInit {

  loginForm!: FormGroup;
  hide = signal(true);
  errorMessage = signal('');
  @ViewChild('campoEmail')campoEmail!: ElementRef;

    ngAfterViewInit() {
      // Foca o campo de e-mail ao carregar a página
      this.campoEmail.nativeElement.focus();
    };


  private router = inject(Router)  //Injeção do serviço de rotas
  private formBuilder = inject (FormBuilder);
  private authService = inject (Autenticacao);
  private destroyRef = inject(DestroyRef)


  ngOnInit(): void {
    this.destroyRef
    this.loginForm = this.formBuilder.group({
    email: [null, [Validators.required, Validators.email]],
    senha: [null, [Validators.required]],

    });



    // Monitora mudanças para atualizar erro em tempo real (opcional)
    merge(this.loginForm.get('email')!.statusChanges, this.loginForm.get('email')!.valueChanges)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.updateErrorMessage());
  }

  clickEvent(event: MouseEvent) {
    this.hide.set(!this.hide());
    event.stopPropagation();
  }

  updateErrorMessage() {
    const emailControl = this.loginForm.get('email');
    if (emailControl?.hasError('required')) {
      this.errorMessage.set('Obrigatório e-mail');
    } else if (emailControl?.hasError('email')) {
      this.errorMessage.set('E-mail inválido');
    } else {
      this.errorMessage.set('');
    }
  }


fazerLogin() {
  if (this.loginForm.valid) {
    const { email, senha } = this.loginForm.value;

    this.authService.autenticar(email, senha).subscribe({
      next: (res) => {
        if (res.length > 0) {
           const usuario = res[0];
          // Usuário encontrado
          console.log("Login bem sucedido", res);
          // Salva o usuário logado no navegador
          this.authService.logar(usuario);
          //redireciona
          this.router.navigate(['/opcoes']);
        } else {
          // Usuário NÃO encontrado
          alert('Usuário ou senha inválidos!');
        }
      },
      error: (err) => {
        console.error("Erro ao logar", err);
        alert('Erro ao conectar com o servidor.');
      }
    });
  } else {
    this.loginForm.markAllAsTouched();
    this.updateErrorMessage();
  }
}
}





function ngAfterViewInit() {
  throw new Error('Function not implemented.');
}

