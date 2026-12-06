import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { SensorService } from '../../services/sensor.service';
import { WeatherService } from '../../services/weather.service';
import { Sensor, SensorType } from '../../models/sensor';
import { CITIES, WeatherData } from '../../models/weather';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {
  private sensorService = inject(SensorService);
  private weatherService = inject(WeatherService);

  // ---------- Capteurs (Firestore) ----------

  // Liste des capteurs, mise à jour en temps réel
  sensors = toSignal(this.sensorService.getSensors(), { initialValue: [] as Sensor[] });

  // Statistiques recalculées automatiquement quand la liste change
  total = computed(() => this.sensors().length);
  active = computed(() => this.sensors().filter((s) => s.status === 'Active').length);
  inactive = computed(() => this.sensors().filter((s) => s.status === 'Inactive').length);
  alerts = computed(() => this.sensors().filter((s) => s.status === 'Alert').length);

  // Dernier capteur ajouté, toutes catégories confondues
  lastSensor = computed(() => this.latestOfType());

  // Dernière valeur enregistrée pour chaque type
  lastTemperature = computed(() => this.latestOfType('Temperature'));
  lastHumidity = computed(() => this.latestOfType('Humidity'));

  // Capteur le plus récent (date de création), éventuellement limité à un type
  private latestOfType(type?: SensorType): Sensor | undefined {
    const list = type ? this.sensors().filter((s) => s.type === type) : [...this.sensors()];
    return list.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''))[0];
  }

  // ---------- Météo (API REST externe) ----------

  city = CITIES[0]; // Sousse
  weather = signal<WeatherData | null>(null);
  weatherLoading = signal(true);
  weatherError = signal('');

  constructor() {
    // Même WeatherService que la page Weather
    this.weatherService.getWeather(this.city.latitude, this.city.longitude).subscribe({
      next: (data) => {
        this.weather.set(data);
        this.weatherLoading.set(false);
      },
      error: () => {
        this.weatherError.set('Weather unavailable. Check your internet connection.');
        this.weatherLoading.set(false);
      }
    });
  }
}