import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TiposInvestimentos } from './tipos-investimentos';

describe('TiposInvestimentos', () => {
  let component: TiposInvestimentos;
  let fixture: ComponentFixture<TiposInvestimentos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TiposInvestimentos]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TiposInvestimentos);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
