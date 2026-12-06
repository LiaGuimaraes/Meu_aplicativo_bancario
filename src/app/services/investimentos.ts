import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Investimentos {

  private http = inject(HttpClient);
  private readonly urlApi = environment.urlApi;

  public buscarInvestimentos(): Observable<any[]> {
     return this.http.get<any[]>(`${this.urlApi}/investimentos`);
  }

  public adicionarPerfil(investimentos: Investimentos): Observable<null> {
      return this.http.post<null> (`${this.urlApi}/investimentos`, investimentos);

  }




}
