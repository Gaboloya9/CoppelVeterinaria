

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, Validators, ReactiveFormsModule, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';

import { textOnlyValidator } from '../../../../shared/validators/text-only.validator';
// Cuando tengas backend real, cambia:
// private service: MascotasMockService
// --> private service: MascotasService
// import { MascotasService } from '../../services/mascotas.service';

import { Mascota } from '../../models/mascota.model';

import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MascotasService } from '../../services/mascotas.service';

@Component({
  selector: 'mascotas-form',
  standalone: true,
  templateUrl: './mascotas-form.component.html',
  styleUrls: ['./mascotas-form.component.scss'],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ]
})
export class MascotasFormComponent implements OnInit {

  editMode = false;
  id!: number;

  form!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private service: MascotasService
  ) {
    this.form = this.fb.group({
      nombreMascota: ['', [Validators.required,Validators.pattern("^[a-zA-ZáéíóúÁÉÍÓÚñÑ ]*$")]],
      nombreDueno:   ['', [Validators.required,Validators.pattern("^[a-zA-ZáéíóúÁÉÍÓÚñÑ ]*$")]],
      enfermedad:    ['', [Validators.required,Validators.pattern("^[a-zA-ZáéíóúÁÉÍÓÚñÑ ]*$")]],
      edad:          ['',Validators.pattern("^[0-9]*$")],
      fechaIngreso:  ['', Validators.required]
    });
  }

  ngOnInit(): void {
    const param = this.route.snapshot.paramMap.get('id');

    if (param) {
      this.editMode = true;
      this.id = Number(param);

      this.service.getById(this.id).subscribe((m: Mascota) => {
        this.form.patchValue({
          nombreMascota: m.nombreMascota,
          nombreDueno:   m.nombreDueno,
          enfermedad:    m.enfermedad,
          edad:          m.edad,
          fechaIngreso:  m.fechaIngreso,
        });
        this.form.get('fechaIngreso')?.disable({ onlySelf: true });
      });
    }
  }

  guardar(): void {
    this.form.updateValueAndValidity();
    if (this.form.invalid) return;

    if (this.editMode) {
      this.form.get('fechaIngreso')?.enable({ emitEvent: false });
    }

    const mascota = this.form.getRawValue() as Mascota;


    if (!mascota.fechaIngreso) {
      mascota.fechaIngreso = new Date().toISOString().slice(0, 10);
    }

    const obs = this.editMode
      ? this.service.actualizar(this.id, mascota)
      : this.service.crear(mascota);

    obs.subscribe({
      next: () => {
        this.router.navigateByUrl('/', { skipLocationChange: true })
          .then(() => this.router.navigate(['/mascotas']));
      },
      error: (err) => {
        console.error("Error al guardar", err);
        this.router.navigateByUrl('/', { skipLocationChange: true })
          .then(() => this.router.navigate(['/mascotas']));
      }
    });
  }

  cancelar(): void {
    this.router.navigateByUrl('/', { skipLocationChange: true })
      .then(() => this.router.navigate(['/mascotas']));
  }
}
