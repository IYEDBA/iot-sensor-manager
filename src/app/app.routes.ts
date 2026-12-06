import { Routes } from '@angular/router';
import { Dashboard } from './components/dashboard/dashboard';
import { SensorList } from './components/sensor-list/sensor-list';
import { SensorDetails } from './components/sensor-details/sensor-details';
import { Weather } from './components/weather/weather';
import { SensorAdd } from './pages/sensor-add/sensor-add';
import { SensorEdit } from './pages/sensor-edit/sensor-edit';

export const routes: Routes = [
  // "/" redirige vers le dashboard
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },

  { path: 'dashboard', component: Dashboard, title: 'Dashboard' },
  { path: 'sensors', component: SensorList, title: 'Sensors' },

  // ATTENTION À L'ORDRE : "add" et "edit/:id" doivent venir AVANT ":id",
  // sinon Angular prendrait "add" pour un identifiant de capteur
  { path: 'sensors/add', component: SensorAdd, title: 'Add Sensor' },
  { path: 'sensors/edit/:id', component: SensorEdit, title: 'Edit Sensor' },
  { path: 'sensors/:id', component: SensorDetails, title: 'Sensor Details' },

  { path: 'weather', component: Weather, title: 'Weather' },

  // URL inconnue : retour au dashboard
  { path: '**', redirectTo: 'dashboard' }
];