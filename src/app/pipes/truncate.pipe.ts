import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'truncate',
  standalone: false,
})
export class TruncatePipe implements PipeTransform {
  transform(value: string | null, limit: number = 100): string {
    if (!value) return 'No details available.';
    return value.length > limit ? value.substring(0, limit) + '...' : value;
  }
}