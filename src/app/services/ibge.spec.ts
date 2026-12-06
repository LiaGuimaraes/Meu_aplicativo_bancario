import { TestBed } from '@angular/core/testing';

import { IBGE } from './ibge';

describe('IBGE', () => {
  let service: IBGE;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(IBGE);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
