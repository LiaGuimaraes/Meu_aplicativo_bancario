import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Perfil {

   private http = inject(HttpClient);
  private readonly urlApi = environment.urlApi;

  public buscarPerfis(): Observable<any[]> {
    return this.http.get<any[]>(`${this.urlApi}/perfil`);

  }

    public adicionarPerfil(perfil: Perfil): Observable<null> {
      return this.http.post<null> (`${this.urlApi}/perfil`, perfil);

    }


}
