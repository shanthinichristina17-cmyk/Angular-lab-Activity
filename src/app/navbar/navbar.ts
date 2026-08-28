import { Component, EventEmitter, Input, Output }  from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../services/product-service';

@Component({
  imports: [FormsModule],
  selector: 'app-navbar',
  standalone: true,
  styleUrl: './navbar.css',
  templateUrl: './navbar.html',
})
export class Navbar {
  constructor(private productService: ProductService) {}
  get cartCount(): number {
  return this.productService.getCart().length;
}
   searchTerm: string = '';
   @Output() searchChange = new EventEmitter<string>();


   onSearchChange() {
  this.searchChange.emit(this.searchTerm);
}
  clearSearch() {
  this.searchTerm = '';
  this.searchChange.emit('');
}
}
