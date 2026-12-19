import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-instalacion',
  // Importamos RouterLink para los botones de navegación Anterior y Siguiente
  imports: [RouterLink],
  templateUrl: './instalacion.html',
  styleUrl: './instalacion.css'
})
export class Instalacion {}
