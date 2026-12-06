import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Cadastro } from './cadastro/cadastro';
import { Opcoes } from './opcoes/opcoes';
import { TiposInvestimentos } from './tipos-investimentos/tipos-investimentos/tipos-investimentos';
import { TipoPerfil } from './tipo-perfil/tipo-perfil/tipo-perfil';
import { Simulacao } from './simulacao/simulacao';


export const routes: Routes = [
  {
    path: '' ,
    component: Home,
    pathMatch: 'full',
    title: "Agora Investimentos"

  },
  {
    path: 'cadastro',
    component: Cadastro,
    title: "Cadastre-se - Agora Investimentos"

  },
  {
    path: 'opcoes',
    component: Opcoes,
    title: "Opções - Agora Investimentos"
  },

  {
    path: 'tipos-investimentos',
    component: TiposInvestimentos,
    title: "Tipos de Investimentos - Agora Investimentos"
  },
  {
    path: 'tipo-perfil',
    component: TipoPerfil,
    title: "Encontre o seu Perfil - Agora Investimentos",

  },

  {
    path: 'simulacao',
    component: Simulacao,
    title: "Realize uma simulação - Agora Investimentos"
  },

  // Rota curinga para caminhos inexistentes (opcional)
  {
    path: '**',
    redirectTo: ''
  }

];
