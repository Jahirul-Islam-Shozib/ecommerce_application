import { Component } from '@angular/core';
import {NgForOf} from "@angular/common";
import {RouterLink} from "@angular/router";

@Component({
  selector: 'app-new-products',
  standalone: true,
  imports: [
    NgForOf,
    RouterLink
  ],
  templateUrl: './new-products.component.html',
  styleUrl: './new-products.component.scss'
})
export class NewProductsComponent {
  newProducts = [
    {
      name: 'Zerocal Zero Sugar Orange drink powder',
      query: 'Zerocal Orange Powder Drink',
      price: 375,
      image: 'assets/images/zerocal-orange-jar-pack.png'
    },
    {
      name: 'Revive Glow Up Lotion',
      query: 'Revive Perfect Skin Glow Up SPF 15+ Lotion',
      price: 233,
      image: 'assets/images/Revive-Glowup-Lotion-pack.png'
    },
    {
      name: 'Maya Rosehip Oil & Acne Control Gel Cream',
      query: 'Maya Rosehip Oil & Acne Control Cream',
      price: 230,
      image: 'assets/images/maya/Maya-Rosehip-Cream-Product-img.png'
    },
    {
      name: 'MAYA All Natural Moroccan Argan Oil',
      query: 'Maya A. N Moroccan Argan Oil',
      price: 850,
      image: 'assets/images/maya/Maya-Argan-Oil.png'
    },
    {
      name: 'MAYA All Natural Cold-pressed Castor Oil',
      query: 'Maya All Natural Cold-Pressed Castor Oil',
      price: 450,
      image: 'assets/images/maya/Maya-Castor-Oil.png'
    }
  ];
}
