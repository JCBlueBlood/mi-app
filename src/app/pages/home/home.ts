import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-6">
      <h1 class="text-3xl font-bold mb-8 text-blue-700">Menú de Ejercicios Angular</h1>
      
      <div class="grid gap-4 w-full max-w-md">
        <a routerLink="/ejercicio-1" class="p-4 bg-white rounded shadow hover:bg-blue-50 cursor-pointer border-l-4 border-blue-500">
          <h2 class="font-bold">1. Operaciones Básicas</h2>
          <p class="text-sm text-gray-600">Suma, Resta, Multiplicación, División</p>
        </a>

        <a routerLink="/ejercicio-2" class="p-4 bg-white rounded shadow hover:bg-green-50 cursor-pointer border-l-4 border-green-500">
          <h2 class="font-bold">2. Mayor de 3 Números</h2>
          <p class="text-sm text-gray-600">Uso de If-Else para comparar</p>
        </a>

        <a routerLink="/ejercicio-3" class="p-4 bg-white rounded shadow hover:bg-purple-50 cursor-pointer border-l-4 border-purple-500">
          <h2 class="font-bold">3. Mes Correspondiente</h2>
          <p class="text-sm text-gray-600">Uso de Switch Case</p>
        </a>
      </div>
    </div>
  `
})
export class HomeComponent {}