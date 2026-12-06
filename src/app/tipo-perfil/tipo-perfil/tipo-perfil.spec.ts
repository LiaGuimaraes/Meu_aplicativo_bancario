import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TipoPerfil } from './tipo-perfil';

describe('TipoPerfil', () => {
  let component: TipoPerfil;
  let fixture: ComponentFixture<TipoPerfil>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TipoPerfil]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TipoPerfil);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
