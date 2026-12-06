import { Injectable, Injector, inject, runInInjectionContext } from '@angular/core';
import {
  Firestore,
  collection,
  collectionData,
  doc,
  docData,
  addDoc,
  updateDoc,
  deleteDoc
} from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { Sensor } from '../models/sensor';

@Injectable({ providedIn: 'root' })
export class SensorService {
  // Firestore est fourni par app.config.ts (provideFirestore)
  private firestore = inject(Firestore);
  private injector = inject(Injector);

  // Référence vers la collection "sensors"
  private sensorsCollection = collection(this.firestore, 'sensors');

  // READ : tous les capteurs, mis à jour automatiquement en temps réel.
  // idField: 'id' copie l'identifiant du document dans le champ "id".
  getSensors(): Observable<Sensor[]> {
    return runInInjectionContext(this.injector, () =>
      collectionData(this.sensorsCollection, { idField: 'id' })
    ) as Observable<Sensor[]>;
  }

  // READ : un seul capteur à partir de son id
  getSensorById(id: string): Observable<Sensor | undefined> {
    const sensorDoc = doc(this.firestore, 'sensors', id);
    return runInInjectionContext(this.injector, () =>
      docData(sensorDoc, { idField: 'id' })
    ) as Observable<Sensor | undefined>;
  }

  // CREATE : ajoute un capteur (la date de création est ajoutée ici)
  async addSensor(sensor: Omit<Sensor, 'id' | 'createdAt'>): Promise<void> {
    await addDoc(this.sensorsCollection, {
      ...sensor,
      createdAt: new Date().toISOString()
    });
  }

  // UPDATE : modifie un ou plusieurs champs d'un capteur
  updateSensor(id: string, changes: Partial<Omit<Sensor, 'id'>>): Promise<void> {
    const sensorDoc = doc(this.firestore, 'sensors', id);
    return updateDoc(sensorDoc, changes);
  }

  // DELETE : supprime un capteur
  deleteSensor(id: string): Promise<void> {
    const sensorDoc = doc(this.firestore, 'sensors', id);
    return deleteDoc(sensorDoc);
  }
}