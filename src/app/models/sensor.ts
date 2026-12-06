// Types autorisés pour un capteur (liste utilisée aussi par le formulaire)
export const SENSOR_TYPES = ['Temperature', 'Humidity', 'Light', 'Gas', 'Motion', 'Pressure'] as const;

// Statuts possibles (liste utilisée par le formulaire et les filtres)
export const SENSOR_STATUSES = ['Active', 'Inactive', 'Alert'] as const;

// Un SensorType est l'une des valeurs de SENSOR_TYPES
export type SensorType = (typeof SENSOR_TYPES)[number];

// Un SensorStatus est l'une des valeurs de SENSOR_STATUSES
export type SensorStatus = (typeof SENSOR_STATUSES)[number];

// Modèle d'un capteur, identique aux champs stockés dans Firestore
export interface Sensor {
  id?: string;          // identifiant du document Firestore (généré automatiquement)
  name: string;         // ex : "DHT11 - Salle 1"
  type: SensorType;     // ex : "Temperature"
  location: string;     // ex : "Laboratoire IoT"
  value: number;        // ex : 26
  unit: string;         // ex : "°C"
  status: SensorStatus; // "Active" | "Inactive" | "Alert"
  threshold: number;    // seuil d'alerte, ex : 35
  createdAt: string;    // date de création au format ISO, ex : "2026-12-02T18:30:00.000Z"
}