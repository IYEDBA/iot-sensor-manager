import { Component, inject, signal } from '@angular/core';
import { WeatherService } from '../../services/weather.service';
import { CITIES, City, WeatherData } from '../../models/weather';

@Component({
  selector: 'app-weather',
  imports: [],
  templateUrl: './weather.html',
  styleUrl: './weather.css'
})
export class Weather {
  private weatherService = inject(WeatherService);

  cities = CITIES;
  selectedCity = signal<City>(CITIES[0]);

  // Données reçues de l'API et états d'affichage
  weather = signal<WeatherData | null>(null);
  loading = signal(false);
  error = signal('');

  constructor() {
    this.load();
  }

  // Appelle le service et récupère la réponse
  load() {
    const city = this.selectedCity();
    this.loading.set(true);
    this.error.set('');

    this.weatherService.getWeather(city.latitude, city.longitude).subscribe({
      next: (data) => {
        this.weather.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.error.set("Impossible de récupérer la météo. Vérifie ta connexion Internet.");
        this.loading.set(false);
      }
    });
  }

  // Changement de ville dans la liste déroulante
  onCityChange(name: string) {
    const city = this.cities.find((c) => c.name === name);
    if (city) {
      this.selectedCity.set(city);
      this.load();
    }
  }
}