import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <header class="bg-gray-800 text-white p-4 text-center">
      <h1 class="text-xl">Mis Ejercicios Angular</h1>
    </header>

    <main>
      <router-outlet></router-outlet>
    </main>
    
    <footer class="bg-gray-200 text-center p-2 text-xs text-gray-600 fixed bottom-0 w-full">
      Desarrollado con Angular & Tailwind
    </footer>
  `
})
export class AppComponent {
  title = 'mis-ejercicios';
}