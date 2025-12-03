import { Component } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contacto',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule], 
  templateUrl: './contacto.html',
  styleUrl: './contacto.css'
})
export class ContactoComponent {
  contactForm: FormGroup;
  mensajeError: string = '';

  constructor(private fb: FormBuilder) {
    this.contactForm = this.fb.group({
      titulo: ['', Validators.required],
      descripcion: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]] 
    });
  }

  enviar() {
    this.mensajeError = "❌ Error: No se pudo enviar el formulario (Simulación).";
  }
}