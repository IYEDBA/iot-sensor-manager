// Réponse JSON brute de l'API Open-Meteo (seulement les champs utilisés)
export interface WeatherResponse {
  latitude: number;
  longitude: number;
  current: {
    time: string;                 // ex : "2026-12-03T14:15"
    temperature_2m: number;       // °C
    relative_humidity_2m: number; // %
    wind_speed_10m: number;       // km/h
    weather_code: number;         // code WMO (0 = ciel dégagé, 61 = pluie...)
  };
}

// Modèle simplifié, prêt à être affiché dans l'interface
export interface WeatherData {
  temperature: number;
  humidity: number;
  windSpeed: number;
  condition: string;
  time: string;
}

// Ville proposée dans la liste déroulante
export interface City {
  name: string;
  latitude: number;
  longitude: number;
}

export const CITIES: City[] = [
  { name: 'Sousse', latitude: 35.8256, longitude: 10.6369 },
  { name: 'Tunis', latitude: 36.8065, longitude: 10.1815 },
  { name: 'Monastir', latitude: 35.7643, longitude: 10.8113 },
  { name: 'Sfax', latitude: 34.7406, longitude: 10.7603 },
  { name: 'Béja', latitude: 36.7256, longitude: 9.1817 }
];