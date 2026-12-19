import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-funcionamiento',
  // Importamos RouterLink para los botones de navegación Anterior y Siguiente
  imports: [RouterLink],
  templateUrl: './funcionamiento.html',
  styleUrl: './funcionamiento.css'
})
export class Funcionamiento {}
