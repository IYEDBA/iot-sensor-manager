import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { SensorForm, SensorFormData } from '../../components/sensor-form/sensor-form';
import { SensorService } from '../../services/sensor.service';

@Component({
  selector: 'app-sensor-add',
  imports: [SensorForm, RouterLink],
  templateUrl: './sensor-add.html',
  styleUrl: './sensor-add.css'
})
export class SensorAdd {
  private sensorService = inject(SensorService);
  private router = inject(Router);

  // Reçoit les données du formulaire (@Output), crée le capteur, puis retourne à la liste
  async save(data: SensorFormData) {
    await this.sensorService.addSensor(data);
    this.router.navigate(['/sensors']);
  }
}