import { Routes } from '@angular/router';
import { Inicio } from './pages/inicio/inicio';
import { Justificacion } from './pages/justificacion/justificacion';
import { Instalacion } from './pages/instalacion/instalacion';
import { PrimerosPasos } from './pages/primeros-pasos/primeros-pasos';
import { Funcionamiento } from './pages/funcionamiento/funcionamiento';
import { Conclusiones } from './pages/conclusiones/conclusiones';

export const routes: Routes = [
  { path: '', redirectTo: 'inicio', pathMatch: 'full' },
  { path: 'inicio', component: Inicio },
  { path: 'justificacion', component: Justificacion },
  { path: 'instalacion', component: Instalacion },
  { path: 'primeros-pasos', component: PrimerosPasos },
  { path: 'funcionamiento', component: Funcionamiento },
  { path: 'conclusiones', component: Conclusiones },
  { path: '**', redirectTo: 'inicio' }
];
