import { Component, OnInit, ViewChild, AfterViewInit, ChangeDetectorRef } from '@angular/core';
import { Mascota } from '../../models/mascota.model';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { Router,  RouterModule, NavigationEnd } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatTableModule } from '@angular/material/table';
import { MatSortModule } from '@angular/material/sort';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MascotasService } from '../../services/mascotas.service';

@Component({
  selector: 'mascotas-list',
  standalone: true,
  templateUrl: './mascotas-list.component.html',
  styleUrls: ['./mascotas-list.component.scss'],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatDividerModule,
    MatTooltipModule,
    MatTableModule,
    MatSortModule,
    MatPaginatorModule,
    MatProgressSpinnerModule
  ]
})
export class MascotasListComponent implements OnInit, AfterViewInit {

  filtrosForm!: FormGroup;
  displayedColumns = [
    'id', 'nombreMascota', 'nombreDueño',
    'enfermedad', 'edad', 'fechaIngreso', 'acciones'
  ];
  dataSource = new MatTableDataSource<Mascota>([]);
  loading = false;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    private service: MascotasService,
    private router: Router,
    private fb: FormBuilder,
    private cd: ChangeDetectorRef // 2. Inyéctalo
  ) {}

  ngOnInit(): void {
    this.filtrosForm = this.fb.group({
      nombre: [''],
      enfermedad: [''],
      fecha: ['']
    });

    this.cargar();

    this.router.events.subscribe(event => {
    if (event instanceof NavigationEnd) {
      if (this.router.url.startsWith('/mascotas')) {
        this.cargar();
      }
    }
});
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

cargar(): void {
  this.loading = true;

  const f = this.filtrosForm.value;
  const filtros = {
    nombre: f.nombre || undefined,
    enfermedad: f.enfermedad || undefined,
    fecha: f.fecha || undefined
  };

  this.service.listar(filtros).subscribe({
    next: list => {
      this.dataSource.data = list;
      this.loading = false;
      this.cd.detectChanges();
    },
    error: err => {
      console.error("Error listando mascotas:", err);
      this.loading = false;
    }
  });
}

  limpiar(): void {
    this.filtrosForm.reset();
    this.cargar();
  }

  nuevo(): void {
    this.router.navigate(['/mascotas/nueva']);
  }

  editar(r: Mascota): void {
    this.router.navigate(['/mascotas/editar', r.id]);
  }

  borrar(r: Mascota): void {
    if (confirm(`¿Seguro que deseas borrar ${r.nombreMascota}?`)) {
      this.service.borrar(r.id!).subscribe(() => this.cargar());
    }
  }
}
