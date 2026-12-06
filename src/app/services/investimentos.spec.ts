import { TestBed } from '@angular/core/testing';

import { Investimentos } from './investimentos';

describe('Investimentos', () => {
  let service: Investimentos;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Investimentos);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
