 import {
  Component,
  OnInit,
  Input
} from '@angular/core';

import { ProductCard } from '../product-card/product-card';
import { DatePipe } from '@angular/common';
import { Product, ProductService } from '../services/product-service';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [ProductCard, DatePipe],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css'
})
export class ProductList implements OnInit {

  products: Product[] = [];

  readonly today = new Date();

  @Input() searchTerm: string = '';

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.products = this.productService.getProducts();

    console.log('ProductList initialized');
  }

  get filteredProducts(): Product[] {
    return this.productService.searchProducts(this.searchTerm);
  }

  updatePrice(): void {
    this.products = this.products.map((product) =>
      product.name === 'Galaxy S26 Ultra'
        ? { ...product, price: 1500 }
        : product
    );
  }
}