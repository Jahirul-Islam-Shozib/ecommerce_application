import {Component, EventEmitter, Input, Output, Signal} from '@angular/core';
import {CommonModule} from '@angular/common';
import {Router} from '@angular/router';
import {switchMap} from 'rxjs';
import {MessageService} from 'primeng/api';
import {Dialog} from 'primeng/dialog';
import {Toast} from 'primeng/toast';
import {AuthService, AuthUser} from '../../service/auth.service';
import {NotificationMailService} from '../../service/notification-mail.service';
import {OrdersService} from '../../service/order.service';
import {CartItem, ProductService} from '../../service/product.service';

@Component({
  selector: 'app-dialog-cart',
  standalone: true,
  imports: [CommonModule, Dialog, Toast],
  providers: [MessageService],
  templateUrl: './dialog-cart.component.html',
  styleUrl: './dialog-cart.component.scss'
})
export class DialogCartComponent {
  @Input() visible = false;
  @Output() closeCart = new EventEmitter<boolean>();

  readonly cartItems: Signal<CartItem[]>;
  loading = false;
  successDialogVisible = false;
  confirmationEmailSent = false;
  readonly failedProductImages = new Set<string>();

  constructor(
    private productService: ProductService,
    private authService: AuthService,
    private messageService: MessageService,
    private router: Router,
    private orderService: OrdersService,
    private notificationMailService: NotificationMailService,
  ) {
    this.cartItems = this.productService.getCart;
  }

  get totalPrice(): number {
    return this.cartItems().reduce(
      (total, item) => total + item.product.discountedPrice * item.quantity,
      0,
    );
  }

  onProductImageError(productId: string): void {
    this.failedProductImages.add(productId);
  }

  increase(item: CartItem): void {
    this.productService.addToCart(item.product);
  }

  decrease(item: CartItem): void {
    this.productService.decreaseFromCart(item.product);
  }

  remove(item: CartItem): void {
    this.productService.removeFromCart(item.product);
  }

  clearCart(): void {
    this.productService.clearCart();
  }

  onCloseCart(): void {
    this.closeCart.emit(false);
  }

  placeOrder(): void {
    const employee = this.authService.currentUser;

    if (!employee) {
      this.onCloseCart();
      this.router.navigate(['/auth/login'], {
        queryParams: {redirectUrl: this.router.url},
      });
      return;
    }

    if (!employee.email) {
      this.messageService.add({
        severity: 'error',
        summary: 'Email unavailable',
        detail: 'No email address is associated with your account.',
      });
      return;
    }

    this.loading = true;
    let orderCreated = false;

    this.orderService.createOrder(this.buildOrderPayload(employee)).pipe(
      switchMap(() => {
        orderCreated = true;
        return this.sendRequisitionEmail(employee);
      }),
    ).subscribe({
      next: () => {
        this.completeOrder(true);
        this.messageService.add({
          severity: 'success',
          summary: 'Order placed successfully.',
        });
      },
      error: err => {
        if (orderCreated) {
          this.completeOrder(false);
        } else {
          this.loading = false;
        }

        this.messageService.add({
          severity: orderCreated ? 'warn' : 'error',
          summary: orderCreated ? 'Order placed, but email failed' : 'Order failed',
          detail: err?.error?.message,
        });
      },
    });
  }

  private completeOrder(emailSent: boolean): void {
    this.loading = false;
    this.visible = false;
    this.confirmationEmailSent = emailSent;
    this.successDialogVisible = true;
    this.clearCart();
  }

  private sendRequisitionEmail(employee: AuthUser) {
    return this.notificationMailService.sendEmail({
      to: employee.email,
      subject: 'Personal Product requisition',
      text: this.buildEmailText(employee),
      html: this.buildEmailHtml(employee),
      process_now: true,
    });
  }

  private buildOrderPayload(employee: AuthUser) {
    const now = new Date();
    const dateSegment =
      String(now.getMonth() + 1).padStart(2, '0') +
      String(now.getDate()).padStart(2, '0');
    const randomSegment = Math.random().toString(36).substring(2, 5).toUpperCase();

    return {
      orderId: `ORD-${dateSegment}-${randomSegment}`,
      employeeInfo: employee,
      deliveryOption: {
        pickupPoint: 'Not selected',
        deliveryDay: this.getDeliveryDate(),
        paymentMethod: 'cod',
        deliveryNote: '',
      },
      orderSummary: {
        items: this.cartItems().map(item => ({
          productId: item.product._id,
          productName: item.product.name,
          weightValue: item.product.weightValue,
          weightUnit: item.product.weightUnit,
          quantity: item.quantity,
          pricePerUnit: item.product.discountedPrice,
          brand: item.product.brand,
          image: item.product.image,
          totalPrice: item.quantity * item.product.discountedPrice,
        })),
        totalPrice: this.totalPrice,
        tax: 0,
        discount: 0,
        subtotal: this.totalPrice,
      },
      status: 'Pending',
      createdAt: now.toISOString(),
    };
  }

  private getDeliveryDate(): string {
    const deliveryDate = new Date();

    if (deliveryDate.getHours() >= 10) {
      deliveryDate.setDate(deliveryDate.getDate() + 1);
    }

    const day = String(deliveryDate.getDate()).padStart(2, '0');
    const month = String(deliveryDate.getMonth() + 1).padStart(2, '0');
    return `${day}/${month}/${deliveryDate.getFullYear()}`;
  }

  private buildEmailHtml(employee: AuthUser): string {
    const rows = this.cartItems().map((item, index) => `
      <tr>
        <td style="border:1px solid #6b7280;padding:8px;text-align:center;white-space:nowrap;">${index + 1}</td>
        <td style="border:1px solid #6b7280;padding:8px;">${item.product.name}</td>
        <td style="border:1px solid #6b7280;padding:8px;text-align:center;white-space:nowrap;">${item.product.weightValue}${item.product.weightUnit}</td>
        <td style="border:1px solid #6b7280;padding:8px;text-align:center;white-space:nowrap;">${item.quantity}</td>
      </tr>`).join('');

    return `
      <div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;color:#111;line-height:1.35;">
        <div style="margin-bottom:16px;">
          <div><b>Company Name:</b> ${employee.company}</div>
          <div><b>Employee ID:</b> ${employee.employeeId}&nbsp;&nbsp;&nbsp;&nbsp;<b>Location:</b> Pacific Tower</div>
          <div><b>Name:</b> ${employee.name}</div>
          <div><b>Department:</b> ${employee.department}</div>
          <div><b>Designation:</b> ${employee.designation ?? ''}</div>
          <div><b>Contact Number:</b> ${employee.phone ?? ''}</div>
        </div>
        <table style="border-collapse:collapse;width:auto;border:1px solid #6b7280;">
          <thead>
            <tr style="background:#f3f4f6;">
              <th style="border:1px solid #6b7280;padding:8px;text-align:center;">Sl</th>
              <th style="border:1px solid #6b7280;padding:8px;text-align:left;">Product Name</th>
              <th style="border:1px solid #6b7280;padding:8px;text-align:center;">Product Amount</th>
              <th style="border:1px solid #6b7280;padding:8px;text-align:center;">Quantity</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>`;
  }

  private buildEmailText(employee: AuthUser): string {
    const items = this.cartItems().map((item, index) =>
      `${index + 1}\t${item.product.name}\t${item.product.weightValue}${item.product.weightUnit}\t${item.quantity}`,
    ).join('\n');

    return `Company Name: ${employee.company}
            Employee ID: ${employee.employeeId}    Location: Pacific Tower
            Name: ${employee.name}
            Department: ${employee.department}
            Designation: ${employee.designation ?? ''}
            Contact Number: ${employee.phone ?? ''}

            Sl\tProduct Name\tProduct Amount\tQuantity
            ${items}`;
  }
}
