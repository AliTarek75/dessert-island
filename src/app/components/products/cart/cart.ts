import { Component, computed, inject } from '@angular/core';
import { CartService } from '../../../services/cart-service';
import { ListingCard } from '../listing-card/listing-card';
import { PrimaryButton } from '../../primary-button/primary-button';

@Component({
  selector: 'app-cart',
  imports: [ListingCard, PrimaryButton],
  template: `
    <div class="flex flex-col my-5 sm:my-10 min-w-80 md:w-[70%] w-[80%] mx-auto gap-4 p-4 relative bg-amber-50 shadow-xl rounded-2xl max-h-3/4 ">

      <span class="text-3xl border-blue-500 border-b-3 pl-2 pb-2">Your Cart</span>
      
      @if (cartService.total() != 0) {
        <div class="overflow-scroll">
          @for (item of cartService.cart(); track item.id) {
            <app-listing-card [listing]="item"/>
          }
        </div>

        <span class="text-xl pl-2 pt-6 pb-2 border-blue-500 border-t-3">Total: <span class="font-bold"> {{ '$' + total().toFixed(2) }} </span></span>
        <app-primary-button label="Checkout" class=" absolute bottom-5 right-6 " />
      } @else {
        <span class="text-2xl text-center font-bold">Cart Is Empty!</span>
      }

    </div>
    

    
  `,
  styles: ``,
})
export class Cart {
  cartService = inject(CartService);

  total = computed(() => {
    let sum = 0;
    for (let item of this.cartService.cart()) {
      sum += item.amount * item.item.price;
    }
    return sum;
  })


}
