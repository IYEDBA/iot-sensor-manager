import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import { SensorService } from '../../services/sensor.service';
import { SensorCard } from '../sensor-card/sensor-card';
import { Sensor, SENSOR_STATUSES } from '../../models/sensor';

@Component({
  selector: 'app-sensor-list',
  imports: [SensorCard],
  templateUrl: './sensor-list.html',
  styleUrl: './sensor-list.css'
})
export class SensorList {
  private sensorService = inject(SensorService);
  private router = inject(Router);

  // READ : tous les capteurs, mis à jour en temps réel
  sensors = toSignal(this.sensorService.getSensors(), { initialValue: [] as Sensor[] });

  // Options du filtre : All + Active, Inactive, Alert
  filters = ['All', ...SENSOR_STATUSES];

  // Valeurs saisies par l'utilisateur
  searchTerm = signal('');
  statusFilter = signal('All');

  // Liste filtrée : recalculée automatiquement quand la recherche, le filtre ou les données changent
  filteredSensors = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    const status = this.statusFilter();

    return this.sensors().filter((s) => {
      const matchesText =
        !term ||
        s.name.toLowerCase().includes(term) ||
        s.type.toLowerCase().includes(term) ||
        s.location.toLowerCase().includes(term);
      const matchesStatus = status === 'All' || s.status === status;
      return matchesText && matchesStatus;
    });
  });

  // Les trois méthodes ci-dessous réagissent aux @Output() de SensorCard

  onViewDetails(sensor: Sensor) {
    this.router.navigate(['/sensors', sensor.id]);
  }

  onEdit(sensor: Sensor) {
    this.router.navigate(['/sensors/edit', sensor.id]);
  }

  // DELETE avec confirmation
  async onRemove(sensor: Sensor) {
    if (confirm(`Supprimer le capteur « ${sensor.name} » ?`)) {
      await this.sensorService.deleteSensor(sensor.id!);
    }
  }
}