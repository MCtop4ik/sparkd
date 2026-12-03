import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Gitcode } from './gitcode';

describe('Gitcode', () => {
  let component: Gitcode;
  let fixture: ComponentFixture<Gitcode>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Gitcode],
    }).compileComponents();

    fixture = TestBed.createComponent(Gitcode);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
