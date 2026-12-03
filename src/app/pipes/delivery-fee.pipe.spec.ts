import { DeliveryFeePipe } from './delivery-fee.pipe';

describe('DeliveryFeePipe', () => {
  const pipe = new DeliveryFeePipe('en-US');

  it('returns Darmowa when fee is 0', () => {
    expect(pipe.transform(0)).toBe('Darmowa');
  });

  it('returns fallback when fee is null, undefined, or NaN', () => {
    expect(pipe.transform(null)).toBe('Brak danych');
    expect(pipe.transform(undefined)).toBe('Brak danych');
    expect(pipe.transform(Number.NaN)).toBe('Brak danych');
  });

  it('formats positive fees with currency', () => {
    expect(pipe.transform(8.99)).toBe('PLN8.99');
  });
});
