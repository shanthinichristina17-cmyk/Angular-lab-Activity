 import {
  Component,
  Input,
  OnChanges,
  OnInit,
  DoCheck,
  AfterContentInit,
  AfterViewInit,
  SimpleChanges
} from '@angular/core';

import {
  CurrencyPipe,
  DecimalPipe,
  NgClass,
  NgStyle,
  UpperCasePipe
} from '@angular/common';

import { Highlight } from '../directives/highlight';
import { ShortTextPipe } from '../pipes/short-text-pipe';
import { ProductService } from '../services/product-service';

@Component({
  selector: 'app-product-card',
  imports: [
    NgClass,
    NgStyle,
    Highlight,
    UpperCasePipe,
    CurrencyPipe,
    DecimalPipe,
    ShortTextPipe
  ],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css'
})
export class ProductCard
  implements OnChanges, OnInit, DoCheck, AfterContentInit, AfterViewInit {

  constructor(private productService: ProductService) {}

  @Input() productName = '';
  @Input() price = 0;
  @Input() imageUrl = '';
  @Input() inStock: boolean = true;
  @Input() description: string = '';

  showFullDescription = false;

  toggleDescription() {
    this.showFullDescription = !this.showFullDescription;
  }

  notifyAddToCart(qty: string): void {
    const quantity = Number(qty) || 1;

    console.log(
      'Added to cart:',
      this.productName,
      'Quantity:',
      quantity
    );

    this.productService.addToCart(
      this.productName,
      quantity
    );
  }

  ngOnChanges(changes: SimpleChanges): void {

    if (changes['productName']) {
      console.log(
        'Product Name:',
        'Previous =', changes['productName'].previousValue,
        'Current =', changes['productName'].currentValue
      );
    }

    if (changes['price']) {
      console.log(
        'Price:',
        'Previous =', changes['price'].previousValue,
        'Current =', changes['price'].currentValue
      );
    }

    if (changes['imageUrl']) {
      console.log(
        'Image URL:',
        'Previous =', changes['imageUrl'].previousValue,
        'Current =', changes['imageUrl'].currentValue
      );
    }
  }

  ngOnInit(): void {
    console.log('ProductCard ngOnInit:', this.productName);
  }

  ngDoCheck(): void {
    console.log('ProductCard ngDoCheck:', this.productName);
  }

  ngAfterContentInit(): void {
    console.log('ProductCard ngAfterContentInit:', this.productName);
  }

  ngAfterViewInit(): void {
    console.log('ProductCard ngAfterViewInit:', this.productName);
  }

  readonly usdToLkr = 320;

  get priceInLkr() {
    return this.price * this.usdToLkr;
  }

  get totalInLkr() {
    return (this.price + 50) * this.usdToLkr;
  }
}