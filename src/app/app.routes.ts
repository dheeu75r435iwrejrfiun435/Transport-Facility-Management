import { Routes } from '@angular/router';
import { AddRide } from './add-ride/add-ride/add-ride';
import { BookRide } from './book-ride/book-ride/book-ride';
import { RideList } from './ride-list/ride-list/ride-list';

export const routes: Routes = [
  { path: '', component: AddRide },
  { path: 'add-ride', component: AddRide },
  { path: 'book-ride/:id', component: BookRide },
  { path: 'ride-list', component: RideList },
  { path: '**', component: AddRide }
];
