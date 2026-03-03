import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AreaStep } from './area-step';

describe('AreaStep', () => {
  let component: AreaStep;
  let fixture: ComponentFixture<AreaStep>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AreaStep],
    }).compileComponents();

    fixture = TestBed.createComponent(AreaStep);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
