import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-primeros-pasos',
  // Importamos RouterLink para los botones de navegación Anterior y Siguiente
  imports: [RouterLink],
  templateUrl: './primeros-pasos.html',
  styleUrl: './primeros-pasos.css'
})
export class PrimerosPasos {}
