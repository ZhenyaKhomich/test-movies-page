import {Injectable, signal} from '@angular/core';
import {MovieDataType, MoviesDataType} from '../types/movies-response.type';

@Injectable({
  providedIn: 'root'
})
export class SignalsService {
  private movies = signal<MovieDataType[]>([]);
  private loading = signal<boolean>(false);
  private search = signal<boolean>(false);


  public isMovies = this.movies.asReadonly();
  public isLoading = this.loading.asReadonly();
  public isSearch = this.search.asReadonly();

  public setMovies(movies: MovieDataType[]): void {
    this.movies.set(movies);
  }

  public setLoading(value: boolean): void {
    this.loading.set(value);
  }

  public setSearch(value: boolean): void {
    this.search.set(value);
  }
}
