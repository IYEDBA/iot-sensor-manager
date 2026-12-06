import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Sensor } from '../../models/sensor';

@Component({
  selector: 'app-sensor-card',
  imports: [],
  templateUrl: './sensor-card.html',
  styleUrl: './sensor-card.css'
})
export class SensorCard {
  // @Input : le parent envoie le capteur à afficher
  @Input({ required: true }) sensor!: Sensor;

  // @Output : la carte prévient le parent quand l'utilisateur clique
  @Output() edit = new EventEmitter<Sensor>();
  @Output() remove = new EventEmitter<Sensor>();
  @Output() viewDetails = new EventEmitter<Sensor>();

  // Couleur Bootstrap selon le statut : vert, gris, rouge
  get color(): string {
    switch (this.sensor.status) {
      case 'Active': return 'success';
      case 'Inactive': return 'secondary';
      default: return 'danger';
    }
  }
}