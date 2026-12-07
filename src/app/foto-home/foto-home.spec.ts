import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FotoHome } from './foto-home';

describe('FotoHome', () => {
  let component: FotoHome;
  let fixture: ComponentFixture<FotoHome>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FotoHome],
    }).compileComponents();

    fixture = TestBed.createComponent(FotoHome);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
