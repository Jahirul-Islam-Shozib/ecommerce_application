import {Component} from '@angular/core';
import {NgClass, NgForOf} from "@angular/common";
import {RouterLink} from "@angular/router";
import {CampaignSectionComponent} from "../campaign-section/campaign-section.component";
import {TopBrandsComponent} from "../top-brands/top-brands.component";
import {NewProductsComponent} from "../new-products/new-products.component";
import {PopularProductsComponent} from "../popular-products/popular-products.component";
import {PRODUCT_CATEGORIES, ProductCategoryKey} from "../all-category/product-categories";

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [
    NgForOf,
    NgClass,
    RouterLink,
    CampaignSectionComponent,
    TopBrandsComponent,
    NewProductsComponent,
    PopularProductsComponent,
  ],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss'
})
export class HomePageComponent {
  benefits = [
    {
      icon: 'pi pi-verified',
      title: 'Trusted brands',
      text: 'Genuine products you can rely on.'
    },
    {
      icon: 'pi pi-tag',
      title: 'Everyday value',
      text: 'Great prices for employees.'
    },
    {
      icon: 'pi pi-shopping-bag',
      title: 'Easy ordering',
      text: 'Cart to checkout in a few clicks.'
    },
    {
      icon: 'pi pi-comments',
      title: 'Here to help',
      text: 'Support when you need it.'
    }
  ];

  private readonly featuredCategoryKeys: ProductCategoryKey[] = [
    'BEVERAGES',
    'RICE_GRAINS',
    'COOKING_ITEMS',
    'SPICES_MASALA',
    'SNACKS',
    'SKIN_CARE',
    'CLEANING',
    'PERSONAL_CARE',
  ];

  readonly categories = PRODUCT_CATEGORIES.filter(({ key }) => this.featuredCategoryKeys.includes(key));
}
