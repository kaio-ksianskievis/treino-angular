import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetalhesFoto } from './detalhes-foto';

describe('DetalhesFoto', () => {
  let component: DetalhesFoto;
  let fixture: ComponentFixture<DetalhesFoto>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetalhesFoto],
    }).compileComponents();

    fixture = TestBed.createComponent(DetalhesFoto);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
