
import { TestBed } from '@angular/core/testing';
import { SensorService } from './sensor.service';
import { Firestore } from '@angular/fire/firestore';

describe('SensorService', () => {
  let service: SensorService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        SensorService,
        { provide: Firestore, useValue: {} }
      ]
    });

    service = TestBed.inject(SensorService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

