import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DialogoPerfil } from './dialogo-perfil';

describe('DialogoPerfil', () => {
  let component: DialogoPerfil;
  let fixture: ComponentFixture<DialogoPerfil>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DialogoPerfil]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DialogoPerfil);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
