import { Routes } from '@angular/router';
import { MascotasListComponent } from './features/mascotas/pages/mascotas-list/mascotas-list.component';
import { MascotasFormComponent } from './features/mascotas/pages/mascotas-form/mascotas-form.component';

export const routes: Routes = [
  { path: 'mascotas', component: MascotasListComponent},
  { path: 'mascotas/nueva', component: MascotasFormComponent },
  { path: 'mascotas/editar/:id', component: MascotasFormComponent },
  { path: '', redirectTo: 'mascotas', pathMatch: 'full' }
];