import {Routes} from '@angular/router';
import {LayoutComponent} from './components/layout/layout/layout.component';

export const routes: Routes = [
  {
    path: '', redirectTo: 'movies', pathMatch: 'full',
  },
  {
    path: '',
    component: LayoutComponent,
    children: [
      {
        path: 'movies',
        loadComponent: () =>
          import('./components/pages/movies/movies.component').then(
            (m) => m.MoviesComponent
          ),
      },
      {
        path: 'movies/:id',
        loadComponent: () =>
          import('./components/pages/movie/movie.component').then(
            (m) => m.MovieComponent
          ),
      }
    ]
  }
];
