import { DeliveryTimePipe } from './delivery-time.pipe';

describe('DeliveryTimePipe', () => {
  const pipe = new DeliveryTimePipe();

  it('formats a min-max range', () => {
    expect(pipe.transform(25, 40)).toBe('25–40 min');
  });

  it('collapses identical min and max into a single duration', () => {
    expect(pipe.transform(30, 30)).toBe('30 min');
  });

  it('handles single-sided bounds and missing values', () => {
    expect(pipe.transform(20, null)).toBe('od 20 min');
    expect(pipe.transform(null, 45)).toBe('do 45 min');
    expect(pipe.transform(null, null)).toBe('Brak danych');
  });
});
