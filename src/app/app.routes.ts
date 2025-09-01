import { Routes } from '@angular/router';
import { Listarproductos } from './components/listarproductos/listarproductos';
import { CrearProducto } from './components/crear-producto/crear-producto';

export const routes: Routes = [
  { path: '', component: Listarproductos },
  { path: 'crear-producto', component: CrearProducto },
  { path: 'editar/:id', component: CrearProducto },
  { path: '**', redirectTo: '', pathMatch: 'full' }
];
