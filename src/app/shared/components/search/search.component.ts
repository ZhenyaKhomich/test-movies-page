import {ChangeDetectionStrategy, Component, effect, inject, OnInit} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {FormsModule} from '@angular/forms';
import {SignalsService} from '../../services/signals.service';
import {MovieDataType} from '../../types/movies-response.type';
import {ActivatedRoute, Router} from '@angular/router';
import {RouterEnum} from '../../enums/router.enum';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [
    MatIconModule,
    FormsModule,
  ],
  templateUrl: './search.component.html',
  styleUrl: './search.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})

export class SearchComponent {
  private signalService = inject(SignalsService);
  private router = inject(Router);
  private isSearch = this.signalService.isSearch();
  private fullListMovies: MovieDataType[] = this.signalService.isMovies();
  public searchValue = '';

  private effectSearch = effect(()=> {
    this.signalService.isSearch();
    this.searchValue = '';
  })


  public changeSearchValue(value: string) {
    if(!this.isSearch) {
      this.signalService.setSearch(true);
    }

    this.searchValue = value;

    if (this.fullListMovies.length === 0) {
      this.fullListMovies = this.signalService.isMovies();
    }

    setTimeout(() => {
      const copyMoviesList = this.fullListMovies.filter((movie) => {
        return movie.primaryTitle.toLowerCase().includes(this.searchValue.toLowerCase());
      })
      this.signalService.setMovies(copyMoviesList);

      this.router.navigate(['/' + RouterEnum.Movies])
    }, 500)

    if(this.searchValue === '') {
      this.signalService.setSearch(false);
    }
  }
}
