import {Component, EventEmitter, Output} from '@angular/core';
import {NgForOf} from "@angular/common";
import {Router, RouterLink} from "@angular/router";

@Component({
  selector: 'app-top-brands',
  standalone: true,
  imports: [
    NgForOf,
    RouterLink
  ],
  templateUrl: './top-brands.component.html',
  styleUrl: './top-brands.component.scss'
})
export class TopBrandsComponent {
  @Output() selectedBrand  = new EventEmitter();

  constructor(private router: Router) { }

  brands = [
    {
      name: 'Ruchi',
      image: 'assets/images/category-logo/ruchi-logo.png'
    },
    {
      name: 'Radhuni',
      image: 'assets/images/category-logo/radhuni-logo.jpg'
    },
    {
      name: 'Meril',
      image: 'assets/images/category-logo/meril-logo.png'
    },
    {
      name: 'Sepnil',
      image: 'assets/images/category-logo/sepnil-logo.png'
    },
    {
      name: 'Maya',
      image: 'assets/images/category-logo/maya-logo.jpg'
    }
  ];

  getBrandProduct(brand: any) {
    this.router.navigate(['/products'], {
      queryParams: {
        brand: brand.name
      }
    });
  }
}
