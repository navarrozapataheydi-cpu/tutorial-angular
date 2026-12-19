import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-inicio',
  // Importamos FormsModule para [(ngModel)] y RouterLink para navegar entre páginas
  imports: [FormsModule, RouterLink],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css'
})
export class Inicio {
  // Variables reactivas conectadas con la vista HTML
  nombreUsuario: string = 'Estudiante';
  contador: number = 0;

  // Método para sumar 1 al contador
  incrementar() {
    this.contador++;
  }

  // Método para volver el contador a cero
  reiniciar() {
    this.contador = 0;
  }
}
