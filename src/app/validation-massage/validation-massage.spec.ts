import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ValidationMassage } from './validation-massage';

describe('ValidationMassage', () => {
  let component: ValidationMassage;
  let fixture: ComponentFixture<ValidationMassage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ValidationMassage],
    }).compileComponents();

    fixture = TestBed.createComponent(ValidationMassage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
