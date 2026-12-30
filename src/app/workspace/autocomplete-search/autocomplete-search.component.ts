import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {AutoComplete} from "primeng/autocomplete";
import {FormsModule} from "@angular/forms";
import {PrimeTemplate} from "primeng/api";
import {NgIf} from "@angular/common";
import {Router} from "@angular/router";
import {Product, ProductService} from "../../service/product.service";

export interface AutoCompleteCompleteEvent {
  originalEvent: Event;
  query: string;
}

@Component({
  selector: 'app-autocomplete-search',
  standalone: true,
  imports: [
    AutoComplete,
    FormsModule,
    PrimeTemplate,
    NgIf
  ],
  templateUrl: './autocomplete-search.component.html',
  styleUrl: './autocomplete-search.component.scss'
})
export class AutocompleteSearchComponent implements OnInit {
  @Input() showSearchButton = false;
  @Input() placeholder = 'Search products...';

  selectedProduct!: any;
  searchedProducts: any;
  filteredProducts: any[] = [];

  constructor(private router: Router,
              private productService: ProductService,) {
  }

  ngOnInit(): void {
    this.productService.getAllProducts().subscribe(data => {
      this.searchedProducts = data.data;
    });
  }

  filterProduct(event: any) {
    const query: string = (event.query || '').toLowerCase().trim();

    // split query into words
    const words: string[] = query.split(/\s+/);

    this.filteredProducts = (this.searchedProducts || []).filter((product: any) => {
      const name: string = product?.name?.toLowerCase() || '';

      // return true only if *every* word is contained in the product name
      return words.every((word: string) => name.includes(word));
    });
  }

  onProductSelect(event: any) {
    const selected: Product = event?.value ?? event;

    console.log('Selected product:', selected);

    if (!selected?._id) {
      console.warn('Selected product has no _id');
      return;
    }

    // 🔥 Redirect to /products and let products page show the list
    this.router.navigate(['/products'], {
      queryParams: {productId: selected._id}
    });
  }

  clearSelectedProduct() {
    this.selectedProduct = null;
    this.filteredProducts = [];

    const currentPath = this.router.url.split('?')[0].split('#')[0];
    if (currentPath !== '/') {
      this.router.navigate(['/products']);
    }
  }

  onSearchEnter(event: Event) {
    if (!this.showSearchButton) {
      return;
    }

    event.preventDefault();
    this.submitSearch();
  }

  submitSearch() {
    if (this.selectedProduct && typeof this.selectedProduct === 'object' && this.selectedProduct._id) {
      this.onProductSelect({ value: this.selectedProduct });
      return;
    }

    const query = typeof this.selectedProduct === 'string' ? this.selectedProduct.trim() : '';
    if (!query) {
      return;
    }

    this.router.navigate(['/products'], {
      queryParams: { q: query }
    });
  }
}
