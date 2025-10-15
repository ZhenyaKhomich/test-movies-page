import {ChangeDetectionStrategy, Component, inject, input, OnInit} from '@angular/core';
import {MovieDataType} from '../../types/movies-response.type';
import {MatIconModule} from '@angular/material/icon';
import {Router} from '@angular/router';
import {RouterEnum} from '../../enums/router.enum';
import {SignalsService} from '../../services/signals.service';

@Component({
  selector: 'movie-card',
  standalone: true,
  imports: [
    MatIconModule,
  ],
  templateUrl: './movie-card.component.html',
  styleUrl: './movie-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MovieCardComponent {
  private router = inject(Router);
  private signalService = inject(SignalsService);
  private isSearch = this.signalService.isSearch();

  public movie = input<MovieDataType | undefined>()
  protected readonly Math = Math;
  protected readonly Number = Number;
  protected readonly RouterEnum = RouterEnum;

  public watchMovieInformation(id:string| undefined) {
    if(id) {
      if(this.isSearch) {
        this.signalService.setSearch(false);
      }
      this.router.navigate(['/'+ RouterEnum.Movies, id]);
    }
  }

}
