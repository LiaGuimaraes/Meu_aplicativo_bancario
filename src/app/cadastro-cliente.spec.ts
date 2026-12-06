import { TestBed } from '@angular/core/testing';

import { CadastroCliente } from './cadastro-cliente';

describe('CadastroCliente', () => {
  let service: CadastroCliente;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CadastroCliente);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
