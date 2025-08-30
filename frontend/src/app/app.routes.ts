import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { EmpleadosComponent } from './empleados/empleados.component';

export const routes: Routes = [
  { path: '', component: LoginComponent },   // raíz → login
  { path: 'empleados', component: EmpleadosComponent }
];
  