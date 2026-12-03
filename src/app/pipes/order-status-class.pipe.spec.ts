import { OrderStatusClassPipe } from './order-status-class.pipe';

describe('OrderStatusClassPipe', () => {
  const pipe = new OrderStatusClassPipe();

  it('maps known order statuses to Bootstrap badge classes', () => {
    expect(pipe.transform('Nowe')).toBe('bg-secondary');
    expect(pipe.transform('Przyjęte')).toBe('bg-info text-dark');
    expect(pipe.transform('W przygotowaniu')).toBe('bg-warning text-dark');
    expect(pipe.transform('Gotowe')).toBe('bg-primary');
    expect(pipe.transform('W dostawie')).toBe('bg-info');
    expect(pipe.transform('Dostarczone')).toBe('bg-success');
    expect(pipe.transform('Anulowane')).toBe('bg-danger');
  });

  it('falls back to bg-secondary for unknown or empty statuses', () => {
    expect(pipe.transform('Nieznany')).toBe('bg-secondary');
    expect(pipe.transform(null)).toBe('bg-secondary');
    expect(pipe.transform(undefined)).toBe('bg-secondary');
  });
});
