import { ChangeDetectionStrategy, Component } from '@angular/core';
import {RouterEnum} from '../../../shared/enums/router.enum';
import {RouterLink} from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [
    RouterLink
  ],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FooterComponent {

  protected readonly RouterEnum = RouterEnum;
}
