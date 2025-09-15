import { Routes } from '@angular/router';
import { HomePage } from './home/home.page';

export const routes: Routes = [
  { path: '', component: HomePage },  // raiz
  { path: 'home', component: HomePage }, // /home
];
