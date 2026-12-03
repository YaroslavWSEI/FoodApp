import { CurrencyPipe } from '@angular/common';
import { Inject, LOCALE_ID, Optional, Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'deliveryFee',
  standalone: true,
})
export class DeliveryFeePipe implements PipeTransform {
  private readonly currencyPipe: CurrencyPipe;

  constructor(@Optional() @Inject(LOCALE_ID) locale?: string) {
    this.currencyPipe = new CurrencyPipe(locale ?? 'en-US');
  }

  /** Formats a delivery fee, showing a free-delivery or fallback label when zero or missing. */
  transform(
    fee: number | null | undefined,
    currencyCode = 'PLN',
    freeLabel = 'Darmowa',
    emptyLabel = 'Brak danych'
  ): string {
    if (fee === null || fee === undefined || Number.isNaN(fee)) {
      return emptyLabel;
    }
    if (fee === 0) {
      return freeLabel;
    }
    return this.currencyPipe.transform(fee, currencyCode) ?? `${fee} ${currencyCode}`;
  }
}
