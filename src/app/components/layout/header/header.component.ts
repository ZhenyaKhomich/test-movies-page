import { ChangeDetectionStrategy, Component } from '@angular/core';
import {SearchComponent} from '../../../shared/components/search/search.component';
import {RouterLink} from '@angular/router';
import {RouterEnum} from '../../../shared/enums/router.enum';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    SearchComponent,
    RouterLink
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HeaderComponent {

  protected readonly RouterEnum = RouterEnum;
}
