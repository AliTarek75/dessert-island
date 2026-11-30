import { Component, inject, signal } from '@angular/core';
import { Product } from '../../../models/products.model';
import { ProductCard } from '../product-card/product-card';
import { CartService } from '../../../services/cart-service';
import { ProductsService } from '../../../services/products-service';

@Component({
  selector: 'app-products-list',
  imports: [ProductCard],
  template: ` 
    <div class="grid grid-cols-1 xl:grid-cols-3 lg:grid-cols-2 p-4 gap-4">
      @for (item of this.products.products(); track item.id) {
        <app-product-card [product]="item" />
      }
    </div>
  `,
  styles: ``,
})
export class ProductsList {
  cartService = inject(CartService);

  products = inject(ProductsService);
  

}
