import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, retry } from 'rxjs';

export interface Estado {
  id: number;
  sigla: string;
  nome: string;
}

export interface Cidade {
  id: number;
  nome: string;

}

@Injectable({
  providedIn: 'root',
})
export class IBGE {
  private apiUrl = 'https://servicodados.ibge.gov.br/api/v1/localidades';

   private http = inject(HttpClient);

  getEstados() {
    return this.http.get<Estado[]>(`${this.apiUrl}/estados?orderBy=nome`)
    .pipe(
      retry(2)
    );
}

  getCidadesPorEstado(uf: string): Observable<Cidade[]> {
    return this.http.get<Cidade[]>(`${this.apiUrl}/estados/${uf}/municipios?orderBy=nome`)
      .pipe(
        retry(2)
      );
  }
}
