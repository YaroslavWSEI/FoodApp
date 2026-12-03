import { Pipe, PipeTransform } from '@angular/core';
import { OrderStatus } from '../models/order.models';

const STATUS_CLASS_MAP: Record<string, string> = {
  Nowe: 'bg-secondary',
  Przyjęte: 'bg-info text-dark',
  'W przygotowaniu': 'bg-warning text-dark',
  Gotowe: 'bg-primary',
  'W dostawie': 'bg-info',
  Dostarczone: 'bg-success',
  Anulowane: 'bg-danger',
};

@Pipe({
  name: 'orderStatusClass',
  standalone: true,
})
export class OrderStatusClassPipe implements PipeTransform {
  /** Maps an order status label to its Bootstrap badge CSS class. */
  transform(status: OrderStatus | string | null | undefined): string {
    if (!status) return 'bg-secondary';
    return STATUS_CLASS_MAP[status] ?? 'bg-secondary';
  }
}
