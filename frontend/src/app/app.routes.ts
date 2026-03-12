import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { BookListComponent } from './components/book-list/book-list.component';
import { BookFormComponent } from './components/book-form/book-form.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'shop', component: BookListComponent },
  { path: 'manage', component: BookFormComponent },
  { path: '**', redirectTo: '' }
];
