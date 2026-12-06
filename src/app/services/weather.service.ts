import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { WeatherData, WeatherResponse } from '../models/weather';

@Injectable({ providedIn: 'root' })
export class WeatherService {
  // HttpClient envoie les requêtes HTTP
  private http = inject(HttpClient);

  // Adresse de l'API Open-Meteo
  private apiUrl = 'https://api.open-meteo.com/v1/forecast';

  // Requête GET : renvoie la météo actuelle pour des coordonnées GPS
  getWeather(latitude: number, longitude: number): Observable<WeatherData> {
    // Paramètres ajoutés à l'URL (?latitude=...&longitude=...)
    const params = new HttpParams()
      .set('latitude', String(latitude))
      .set('longitude', String(longitude))
      .set('current', 'temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code')
      .set('timezone', 'auto');

    return this.http.get<WeatherResponse>(this.apiUrl, { params }).pipe(
      // Transforme le JSON brut en un objet simple pour l'interface
      map((response) => ({
        temperature: response.current.temperature_2m,
        humidity: response.current.relative_humidity_2m,
        windSpeed: response.current.wind_speed_10m,
        condition: this.describe(response.current.weather_code),
        time: response.current.time.replace('T', ' ')
      }))
    );
  }

  // Convertit le code météo WMO de l'API en texte lisible
  private describe(code: number): string {
    if (code === 0) return 'Clear';
    if (code === 1) return 'Mainly clear';
    if (code === 2) return 'Partly cloudy';
    if (code === 3) return 'Overcast';
    if (code === 45 || code === 48) return 'Fog';
    if (code >= 51 && code <= 57) return 'Drizzle';
    if (code >= 61 && code <= 67) return 'Rain';
    if (code >= 71 && code <= 77) return 'Snow';
    if (code >= 80 && code <= 82) return 'Rain showers';
    if (code === 85 || code === 86) return 'Snow showers';
    if (code >= 95) return 'Thunderstorm';
    return 'Unknown';
  }
}