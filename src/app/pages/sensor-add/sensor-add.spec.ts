import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SensorAdd } from './sensor-add';

describe('SensorAdd', () => {
  let component: SensorAdd;
  let fixture: ComponentFixture<SensorAdd>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SensorAdd],
    }).compileComponents();

    fixture = TestBed.createComponent(SensorAdd);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
