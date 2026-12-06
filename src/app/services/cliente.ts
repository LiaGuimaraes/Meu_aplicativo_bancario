import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Cliente } from '../model/cliente.model'; // <-- importa a interface
import { environment } from '../../environments/environment';


@Injectable({
  providedIn: 'root',
})
export class ClienteService {
  private http = inject(HttpClient);
  private readonly urlApi = environment.urlApi;


  salvar(cliente:Cliente): Observable<Cliente>{
    return this.http.post<Cliente>(`${this.urlApi}/clientes`, cliente)
  }

  atualizar(cliente: Cliente): Observable<Cliente> {
  return this.http.put<Cliente>(`${this.urlApi}/clientes/${cliente.id}`, cliente);
}

}
