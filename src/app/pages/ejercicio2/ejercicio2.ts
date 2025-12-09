import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-ejercicio2',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="min-h-screen bg-gray-50 p-8 flex flex-col items-center">
      <div class="bg-white p-6 rounded-lg shadow-lg w-full max-w-lg">
        <h2 class="text-2xl font-bold mb-4 text-gray-800">Mayor de 3 Números</h2>
        
        <form [formGroup]="mayorForm" (ngSubmit)="determinarMayor()" class="space-y-4">
          <div class="grid grid-cols-3 gap-2">
            <div>
              <label class="text-xs font-bold text-gray-500">Num A</label>
              <input type="number" formControlName="n1" class="w-full p-2 border rounded">
            </div>
            <div>
              <label class="text-xs font-bold text-gray-500">Num B</label>
              <input type="number" formControlName="n2" class="w-full p-2 border rounded">
            </div>
            <div>
              <label class="text-xs font-bold text-gray-500">Num C</label>
              <input type="number" formControlName="n3" class="w-full p-2 border rounded">
            </div>
          </div>

          <button type="submit" [disabled]="mayorForm.invalid" 
            class="w-full bg-green-600 text-white p-2 rounded hover:bg-green-700 transition">
            Comparar
          </button>
        </form>

        <div *ngIf="mensaje" class="mt-6 p-4 bg-green-100 text-green-800 rounded text-center font-bold">
          {{ mensaje }}
        </div>

        <a routerLink="/" class="block mt-6 text-center text-gray-500 hover:underline">← Regresar al Menú</a>
      </div>
    </div>
  `
})
export class Ejercicio2Component {
  mayorForm: FormGroup;
  mensaje: string = '';

  constructor(private fb: FormBuilder) {
    this.mayorForm = this.fb.group({
      n1: ['', Validators.required],
      n2: ['', Validators.required],
      n3: ['', Validators.required]
    });
  }

  determinarMayor() {
    const { n1, n2, n3 } = this.mayorForm.value;
    const a = Number(n1);
    const b = Number(n2);
    const c = Number(n3);

    if (a > b && a > c) {
      this.mensaje = `El mayor es: ${a}`;
    } else if (b > a && b > c) {
      this.mensaje = `El mayor es: ${b}`;
    } else {
      this.mensaje = `El mayor es: ${c}`;
    }
  }
}