import {Component, HostListener, OnDestroy, OnInit} from '@angular/core';
import {Router, RouterLink} from "@angular/router";
import {ProductService} from "../../service/product.service";
import {BadgeModule} from 'primeng/badge';
import {OverlayBadgeModule} from 'primeng/overlaybadge';
import {CommonModule} from "@angular/common";
import {DialogCartComponent} from "../dialog-cart/dialog-cart.component";
import {CartStateService} from "../../service/cart-state.service";
import {AutocompleteSearchComponent} from "../../workspace/autocomplete-search/autocomplete-search.component";
import {MessageService} from "primeng/api";
import {AuthService, AuthUser} from "../../service/auth.service";
import {Subscription} from "rxjs";

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [
    RouterLink,
    BadgeModule,
    OverlayBadgeModule,
    CommonModule,
    DialogCartComponent,
    AutocompleteSearchComponent,
  ],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})

export class NavbarComponent implements OnInit, OnDestroy {
  cartDialogVisible: boolean = false;
  menuOpen: boolean = false;
  private subs = new Subscription();

  currentUser: AuthUser | null = null;
  isScrolled = false;

  @HostListener('window:scroll', [])
  onScroll() {
    this.isScrolled = window.scrollY > 10;
  }

  constructor(public productService: ProductService,
              public cartState: CartStateService,
              private router: Router,
              private messageService: MessageService,
              private authService: AuthService,
  ) {
  }

  ngOnInit(): void {
    this.loadCurrentUser();
    this.onScroll();

    this.subs.add(
      this.cartState.openCartDialog$.subscribe(() => {
        this.openCart();
      })
    );
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }

  loadCurrentUser(): void {
    this.subs.add(
      this.authService.currentUser$.subscribe(user => {
        this.currentUser = user;
      })
    );
  }

  get isLoggedIn(): boolean {
    return !!this.currentUser;
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    const target = event.target as HTMLElement;
    if (!target.closest('.user-menu')) {
      this.menuOpen = false;
    }
  }

  onMenuClick(action: string) {
    this.menuOpen = false;
    switch (action) {
      case 'profile':
        this.router.navigate(['/profile']);
        break;
      case 'orders':
        this.router.navigate(['/my-orders']);
        break;
      case 'logout':
        this.authService.logout();
        this.router.navigate(['/auth/login']);
        break;
    }
  }

  openCart() {
    if (this.productService.getCartItemCount() === 0) {
      this.messageService.add({
        severity: 'info',
        summary: 'Cart Empty',
        detail: 'Cart has no product. Please select a product.',
        life: 1500
      });
      return;
    }
    this.cartDialogVisible = true;
  }

}
