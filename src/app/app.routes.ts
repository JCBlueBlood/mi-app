import { Routes } from '@angular/router';
import { HomeComponent } from './home/home'; 
import { ContactoComponent } from './contacto/contacto';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'contacto', component: ContactoComponent },
  { path: '**', redirectTo: '' }
];