import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { Ejercicio1Component } from './pages/ejercicio1/ejercicio1';
import { Ejercicio2Component } from './pages/ejercicio2/ejercicio2';
import { Ejercicio3Component } from './pages/ejercicio3/ejercicio3';

export const routes: Routes = [
  { path: '', component: HomeComponent }, 
  { path: 'ejercicio-1', component: Ejercicio1Component }, 
  { path: 'ejercicio-2', component: Ejercicio2Component }, 
  { path: 'ejercicio-3', component: Ejercicio3Component }, 
  { path: '**', redirectTo: '' }
];