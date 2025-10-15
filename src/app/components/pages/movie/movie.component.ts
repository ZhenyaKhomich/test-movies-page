import {ChangeDetectionStrategy, ChangeDetectorRef, Component, inject, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {MoviesService} from '../../../shared/services/movies.service';
import {MovieDataType} from '../../../shared/types/movies-response.type';
import {MatIconModule} from '@angular/material/icon';
import {DurationPipe} from '../../../shared/pipes/duration.pipe';

@Component({
  selector: 'app-movie',
  standalone: true,
  imports: [
    MatIconModule,
    DurationPipe,
  ],
  templateUrl: './movie.component.html',
  styleUrl: './movie.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MovieComponent implements OnInit {
  public movie: MovieDataType | null = null;
  protected readonly Math = Math;
  protected readonly Number = Number;
  private activatedRoute = inject(ActivatedRoute);
  private moviesService = inject(MoviesService);
  private cdr = inject(ChangeDetectorRef);

  ngOnInit() {
    this.activatedRoute.params.subscribe(params => {
      const id = params['id'];
      this.moviesService.getMovie(id).subscribe(movie => {
        this.movie = movie;
        console.log(this.movie);
        this.cdr.detectChanges();
      })
    });
  }
}
