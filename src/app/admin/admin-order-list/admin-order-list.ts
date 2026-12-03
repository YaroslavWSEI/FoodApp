import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { OrderService } from '../../services/order.service';
import { OrderStatus } from '../../models/order.models';
import { OrderStatusClassPipe } from '../../pipes/order-status-class.pipe';

@Component({
  selector: 'app-admin-order-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, OrderStatusClassPipe],
  templateUrl: './admin-order-list.html'
})
export class AdminOrderListComponent {
  private orderService = inject(OrderService);

  statusFilter = signal<string>('');

  statuses: OrderStatus[] = [
    'Nowe', 'Przyjęte', 'W przygotowaniu', 'Gotowe', 'W dostawie', 'Dostarczone', 'Anulowane'
  ];

  filtered = computed(() => {
    const f = this.statusFilter();
    const all = this.orderService.allOrders();
    return f ? all.filter(o => o.status === f) : all;
  });
}
