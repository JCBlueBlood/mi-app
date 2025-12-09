import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-ejercicio3',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="min-h-screen bg-gray-50 p-8 flex flex-col items-center">
      <div class="bg-white p-6 rounded-lg shadow-lg w-full max-w-lg">
        <h2 class="text-2xl font-bold mb-4 text-gray-800">Mes Correspondiente</h2>
        <p class="mb-4 text-sm text-gray-600">Ingresa un número del 1 al 12</p>
        
        <form [formGroup]="mesForm" (ngSubmit)="obtenerMes()" class="space-y-4">
          <div>
            <input type="number" formControlName="mesNum" min="1" max="12" placeholder="Ej: 5"
              class="block w-full p-2 border rounded-md shadow-sm focus:ring-purple-500 focus:border-purple-500">
            
            <p *ngIf="mesForm.get('mesNum')?.hasError('min') || mesForm.get('mesNum')?.hasError('max')" class="text-red-500 text-xs mt-1">
              Debe ser entre 1 y 12.
            </p>
          </div>

          <button type="submit" [disabled]="mesForm.invalid" 
            class="w-full bg-purple-600 text-white p-2 rounded hover:bg-purple-700 transition">
            Verificar Mes
          </button>
        </form>

        <div *ngIf="nombreMes" class="mt-6 p-4 bg-purple-100 text-purple-800 rounded text-center font-bold text-xl">
          {{ nombreMes }}
        </div>

        <a routerLink="/" class="block mt-6 text-center text-gray-500 hover:underline">← Regresar al Menú</a>
      </div>
    </div>
  `
})
export class Ejercicio3Component {
  mesForm: FormGroup;
  nombreMes: string = '';

  constructor(private fb: FormBuilder) {
    this.mesForm = this.fb.group({
      mesNum: ['', [Validators.required, Validators.min(1), Validators.max(12)]]
    });
  }

  obtenerMes() {
    const mes = Number(this.mesForm.value.mesNum);
    switch(mes) {
      case 1: this.nombreMes = 'Enero'; break;
      case 2: this.nombreMes = 'Febrero'; break;
      case 3: this.nombreMes = 'Marzo'; break;
      case 4: this.nombreMes = 'Abril'; break;
      case 5: this.nombreMes = 'Mayo'; break;
      case 6: this.nombreMes = 'Junio'; break;
      case 7: this.nombreMes = 'Julio'; break;
      case 8: this.nombreMes = 'Agosto'; break;
      case 9: this.nombreMes = 'Septiembre'; break;
      case 10: this.nombreMes = 'Octubre'; break;
      case 11: this.nombreMes = 'Noviembre'; break;
      case 12: this.nombreMes = 'Diciembre'; break;
      default: this.nombreMes = 'Número inválido';
    }
  }
}
