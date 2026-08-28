import { Component, signal } from '@angular/core';
import  {Navbar} from './navbar/navbar';
import { ProductList } from './product-list/product-list';



@Component({
  selector: 'app-root',
  imports: [Navbar,ProductList],
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('webapp');

  protected readonly searchTerm = signal('');

  onSearchChange(term: string) {
    this.searchTerm.set(term);
  }



  /* = 0;
   protected readonly searchTerm = signal('');*/

/*onSearchChange(term: string) {
    this.searchTerm.set(term);
  }

 /* onAddToCart(item: { name: string; qty: number }): void {
  this.cartCount += item.qty;

  console.log(`${item.qty} x ${item.name} added`);
  console.log('Cart Count:', this.cartCount);
  }*/
}


    
  

