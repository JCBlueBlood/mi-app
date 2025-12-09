import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-ejercicio1',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="min-h-screen bg-gray-50 p-8 flex flex-col items-center">
      <div class="bg-white p-6 rounded-lg shadow-lg w-full max-w-lg">
        <h2 class="text-2xl font-bold mb-4 text-gray-800">Operaciones Básicas</h2>
        
        <form [formGroup]="calcForm" (ngSubmit)="calcular()" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700">Número 1</label>
            <input type="number" formControlName="num1" class="mt-1 block w-full p-2 border rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500">
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700">Número 2</label>
            <input type="number" formControlName="num2" class="mt-1 block w-full p-2 border rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500">
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700">Operación</label>
            <select formControlName="operacion" class="mt-1 block w-full p-2 border rounded-md shadow-sm bg-white">
              <option value="suma">Suma</option>
              <option value="resta">Resta</option>
              <option value="multi">Multiplicación</option>
              <option value="div">División</option>
            </select>
          </div>

          <button type="submit" [disabled]="calcForm.invalid" 
            class="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700 transition disabled:bg-gray-400">
            Calcular Resultado
          </button>
        </form>

        <div *ngIf="resultado !== null" class="mt-6 p-4 bg-blue-100 text-blue-800 rounded text-center font-bold text-xl">
          Resultado: {{ resultado }}
        </div>

        <a routerLink="/" class="block mt-6 text-center text-gray-500 hover:underline">← Regresar al Menú</a>
      </div>
    </div>
  `
})
export class Ejercicio1Component {
  calcForm: FormGroup;
  resultado: number | string | null = null;

  constructor(private fb: FormBuilder) {
    this.calcForm = this.fb.group({
      num1: [0, Validators.required],
      num2: [0, Validators.required],
      operacion: ['suma', Validators.required]
    });
  }

  calcular() {
    const { num1, num2, operacion } = this.calcForm.value;
    const n1 = Number(num1);
    const n2 = Number(num2);

    switch (operacion) {
      case 'suma': this.resultado = n1 + n2; break;
      case 'resta': this.resultado = n1 - n2; break;
      case 'multi': this.resultado = n1 * n2; break;
      case 'div': 
        this.resultado = n2 !== 0 ? n1 / n2 : 'Error: Div entre 0'; 
        break;
    }
  }
}
