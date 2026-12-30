import {Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges} from '@angular/core';
import {Checkbox} from "primeng/checkbox";
import {Divider} from "primeng/divider";
import {NgClass, NgForOf} from "@angular/common";

import {PRODUCT_CATEGORIES, ProductCategoryKey} from "./product-categories";

@Component({
  selector: 'app-all-category',
  standalone: true,
  imports: [
    Divider,
    NgForOf,
    NgClass
  ],
  templateUrl: './all-category.component.html',
  styleUrl: './all-category.component.scss'
})

export class AllCategoryComponent implements OnInit, OnChanges {

  @Input() selectedCategories: ProductCategoryKey[]  = [];
  @Output() categoriesChange = new EventEmitter<ProductCategoryKey[]>();

  readonly categories = PRODUCT_CATEGORIES;

  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChanges) {
    // if (changes['selectedCategory']) {
    //   this.selectedCategory = changes['selectedCategory'].currentValue
    //   console.log(this.selectedCategory);
    // }
  }

  isSelected(key: ProductCategoryKey): boolean {
    return this.selectedCategories.includes(key);
  }


  selectCategory(key: ProductCategoryKey) {
    const next = this.isSelected(key)
      ? this.selectedCategories.filter(x => x !== key)
      : [...this.selectedCategories, key];

    this.categoriesChange.emit(next);
  }

  onReset() {
    this.categoriesChange.emit([]);
  }
}
