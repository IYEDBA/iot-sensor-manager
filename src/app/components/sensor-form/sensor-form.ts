import { Component, EventEmitter, Input, OnChanges, Output, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Sensor, SensorStatus, SensorType, SENSOR_STATUSES, SENSOR_TYPES } from '../../models/sensor';

// Données envoyées au parent : un capteur sans id ni date de création
export type SensorFormData = Omit<Sensor, 'id' | 'createdAt'>;

@Component({
  selector: 'app-sensor-form',
  imports: [ReactiveFormsModule],
  templateUrl: './sensor-form.html',
  styleUrl: './sensor-form.css'
})
export class SensorForm implements OnChanges {
  private fb = inject(FormBuilder);

  // @Input : capteur à modifier. Absent = mode ajout.
  @Input() sensor?: Sensor;

  // @Output : envoie les données validées au parent
  @Output() formSubmit = new EventEmitter<SensorFormData>();

  // Listes pour les menus déroulants
  types = SENSOR_TYPES;
  statuses = SENSOR_STATUSES;

  // Un nombre : entier ou décimal, négatif autorisé (ex : -5, 26, 26.5)
  private numberPattern = /^-?\d+(\.\d+)?$/;

  // Définition du formulaire et des règles de validation
  form = this.fb.nonNullable.group({
    name: ['', Validators.required],
    type: ['Temperature' as SensorType, Validators.required],
    location: ['', Validators.required],
    value: [null as number | null, [Validators.required, Validators.pattern(this.numberPattern)]],
    unit: ['', Validators.required],
    status: ['Active' as SensorStatus, Validators.required],
    threshold: [null as number | null, [Validators.required, Validators.pattern(this.numberPattern)]]
  });

  // Appelé quand @Input() sensor change : remplit le formulaire (mode modification)
  ngOnChanges(): void {
    if (this.sensor) {
      this.form.patchValue({
        name: this.sensor.name,
        type: this.sensor.type,
        location: this.sensor.location,
        value: this.sensor.value,
        unit: this.sensor.unit,
        status: this.sensor.status,
        threshold: this.sensor.threshold
      });
    }
  }

  // true si on est en mode modification
  get isEdit(): boolean {
    return !!this.sensor;
  }

  // Le champ est invalide ET l'utilisateur l'a touché ou modifié
  isInvalid(field: string): boolean {
    const control = this.form.get(field);
    return !!control && control.invalid && (control.touched || control.dirty);
  }

  // Le champ a-t-il cette erreur précise ? (ex : 'required', 'pattern')
  hasError(field: string, error: string): boolean {
    return !!this.form.get(field)?.hasError(error);
  }

  submit(): void {
    // Formulaire invalide : on affiche toutes les erreurs et on n'envoie rien
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const v = this.form.getRawValue();
    this.formSubmit.emit({
      name: v.name.trim(),
      type: v.type,
      location: v.location.trim(),
      value: Number(v.value),
      unit: v.unit.trim(),
      status: v.status,
      threshold: Number(v.threshold)
    });

    // En mode ajout, on vide le formulaire après l'envoi
    if (!this.isEdit) {
      this.form.reset();
    }
  }
}