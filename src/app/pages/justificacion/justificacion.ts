import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-justificacion',
  // Importamos RouterLink para permitir navegar al siguiente apartado desde el botón inferior
  imports: [RouterLink],
  templateUrl: './justificacion.html',
  styleUrl: './justificacion.css'
})
export class Justificacion {}
