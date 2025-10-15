import {ChangeDetectionStrategy, ChangeDetectorRef, Component, inject, OnInit} from '@angular/core';
import {MoviesService} from '../../../shared/services/movies.service';
import {SignalsService} from '../../../shared/services/signals.service';
import {MovieCardComponent} from '../../../shared/components/movie-card/movie-card.component';
import {DisplayedCountedElementsPipe} from '../../../shared/pipes/displayed-counted-elements.pipe';
import {LoaderComponent} from '../../../shared/components/loader/loader.component';

@Component({
  selector: 'app-movies',
  standalone: true,
  imports: [
    MovieCardComponent,
    DisplayedCountedElementsPipe,
    LoaderComponent
  ],
  templateUrl: './movies.component.html',
  styleUrl: './movies.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})

export class MoviesComponent  implements  OnInit {
  private moviesService = inject(MoviesService);
  private signalService = inject(SignalsService);
  // private cdr = inject(ChangeDetectorRef);
  public movies = this.signalService.isMovies;
  public loading = this.signalService.isLoading;

  ngOnInit(): void {
    this.signalService.setLoading(true);
    this.moviesService.getMovies().subscribe(movies => {
      if(movies.titles) {
        this.signalService.setMovies(movies?.titles);
      }
      this.signalService.setLoading(false);
    })
  }
}
