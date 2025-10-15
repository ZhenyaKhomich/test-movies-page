import {Pipe} from '@angular/core';
import type {PipeTransform} from '@angular/core';
import {MovieDataType} from '../types/movies-response.type';

@Pipe({
  name: 'displayedCountedElementsPipe',
  standalone: true,
})
export class DisplayedCountedElementsPipe implements PipeTransform {

  public transform(value: MovieDataType[], number: number): MovieDataType[] {
    return value.slice(0, number)
  }
}
