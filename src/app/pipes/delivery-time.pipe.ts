import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'deliveryTime',
  standalone: true,
})
export class DeliveryTimePipe implements PipeTransform {
  /** Formats a delivery time range in minutes with graceful handling of missing bounds. */
  transform(
    min: number | null | undefined,
    max?: number | null | undefined,
    emptyLabel = 'Brak danych'
  ): string {
    const hasMin = min !== null && min !== undefined && !Number.isNaN(min);
    const hasMax = max !== null && max !== undefined && !Number.isNaN(max);

    if (hasMin && hasMax) {
      return min === max ? `${min} min` : `${min}–${max} min`;
    }
    if (hasMin) {
      return `od ${min} min`;
    }
    if (hasMax) {
      return `do ${max} min`;
    }
    return emptyLabel;
  }
}
