import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {MovieDataType, MoviesDataType} from '../types/movies-response.type';
import {environment} from '../../environments/environment';
import {RequestsEnum} from '../enums/requests.enum';

@Injectable({
  providedIn: 'root'
})
export class MoviesService {
  private http = inject(HttpClient);

  getMovies(): Observable<MoviesDataType> {
    return this.http.get<MoviesDataType>(environment.api + RequestsEnum.Movies);
  }

  getMovie(id: string): Observable<MovieDataType> {
    return this.http.get<MovieDataType>(environment.api + RequestsEnum.Movies + '/' + id);
  }
}
