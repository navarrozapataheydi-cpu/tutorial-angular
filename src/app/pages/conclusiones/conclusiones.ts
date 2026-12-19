import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-conclusiones',
  // Importamos RouterLink para los botones de navegación Anterior y Volver al Inicio
  imports: [RouterLink],
  templateUrl: './conclusiones.html',
  styleUrl: './conclusiones.css'
})
export class Conclusiones {}
