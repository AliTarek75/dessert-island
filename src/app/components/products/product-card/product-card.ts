import { Component, inject, input } from '@angular/core';
import { Product } from '../../../models/products.model';
import { PrimaryButton } from '../../primary-button/primary-button';
import { CartService } from '../../../services/cart-service';

@Component({
  selector: 'app-product-card',
  imports: [PrimaryButton],
  template: ` 

  <div class="flex bg-amber-50 shadow-xl p-4 rounded-2xl h-full relative">
    
    <img class="h-30 object-cover rounded-2xl" [src]="product().image" />
    
    <div class="flex flex-col ml-4 w-full">
      
      <span class=" text-2xl pt-4"> {{ product().title }} </span>
      <span class=" text-sm"> {{ product().description }} </span>
      <span> {{ "$"+product().price }} </span>

      <app-primary-button label="Add to Cart" [disabled]="product().stock === 0" class="relative ml-auto mt-auto" (btn)="cartService.addToCart(product())" />

      @if (this.product(); as prod) {
      <span class="absolute right-2 top-3 text-sm font-bold" [class] = "
        prod.stock? (prod.stock > 3? 'text-green-600' : 'text-orange-400') : 'text-red-600'
      ">
          @if (prod.stock && prod.stock > 3) {
            In Stock
          } @else if (prod.stock && prod.stock > 0) {
            Only {{ prod.stock }} left
          } @else {
            Out of Stock
          }
        </span>
      }

    </div>

  </div>

  `,
  styles: ``,
})
export class ProductCard {

  cartService = inject(CartService);
  product = input.required<Product>();

  
}
