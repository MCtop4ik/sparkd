import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HomeOfficial } from './home-official';

describe('HomeOfficial', () => {
  let component: HomeOfficial;
  let fixture: ComponentFixture<HomeOfficial>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeOfficial],
    }).compileComponents();

    fixture = TestBed.createComponent(HomeOfficial);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
