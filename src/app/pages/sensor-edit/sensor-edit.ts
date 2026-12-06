import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { of } from 'rxjs';
import { SensorForm, SensorFormData } from '../../components/sensor-form/sensor-form';
import { SensorService } from '../../services/sensor.service';

@Component({
  selector: 'app-sensor-edit',
  imports: [SensorForm, RouterLink],
  templateUrl: './sensor-edit.html',
  styleUrl: './sensor-edit.css'
})
export class SensorEdit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private sensorService = inject(SensorService);

  // Récupère l'id dans l'URL : /sensors/edit/:id
  id = this.route.snapshot.paramMap.get('id');

  // Charge le capteur à modifier depuis Firestore
  sensor = toSignal(this.id ? this.sensorService.getSensorById(this.id) : of(undefined));

  // Met à jour le capteur, puis retourne à la liste
  async save(data: SensorFormData) {
    if (!this.id) return;
    await this.sensorService.updateSensor(this.id, data);
    this.router.navigate(['/sensors']);
  }
}