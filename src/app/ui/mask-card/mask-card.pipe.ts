import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'maskCard' })
export class MaskCardPipe implements PipeTransform {
  transform(number: string): string {
    return `•••• ${number.slice(-4)}`;
  }
}
