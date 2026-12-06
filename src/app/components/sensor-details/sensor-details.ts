import { DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { of } from 'rxjs';
import { SensorService } from '../../services/sensor.service';
import { SensorStatus } from '../../models/sensor';

@Component({
  selector: 'app-sensor-details',
    imports: [RouterLink, DatePipe],
  templateUrl: './sensor-details.html',
  styleUrl: './sensor-details.css'
})
export class SensorDetails {
  private route = inject(ActivatedRoute);
  private sensorService = inject(SensorService);

  // Récupère l'id dans l'URL : /sensors/:id
  id = this.route.snapshot.paramMap.get('id');

  // Charge le capteur correspondant depuis Firestore
  sensor = toSignal(this.id ? this.sensorService.getSensorById(this.id) : of(undefined));

  badgeClass(status: SensorStatus): string {
    switch (status) {
      case 'Active': return 'bg-success';
      case 'Inactive': return 'bg-secondary';
      default: return 'bg-danger';
    }
  }
}