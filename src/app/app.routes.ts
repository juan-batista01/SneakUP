import { Routes } from '@angular/router';
import { HomePageComponent } from './pages/home-page/home-page.component';
import { StorePageComponent } from './pages/store-page/store-page.component';

export const routes: Routes = [

  {
    path: '',
    component: HomePageComponent,
    title:'inicio'
  },
    {
    path: 'home',
    component: HomePageComponent,
    title:'inicio'
  },
     {
    path: 'Store',
    component: StorePageComponent,
    title:'store'
  }
];
