import { Component, inject, input } from '@angular/core';
import { ProductListing } from '../../../models/product-listing.model';
import { PrimaryButton } from '../../primary-button/primary-button';
import { CartService } from '../../../services/cart-service';

@Component({
  selector: 'app-listing-card',
  imports: [PrimaryButton],
  template: `
    <div class=" bg-amber-50 flex rounded-2xl p-4  ">

      <img class="h-30 md:h-18 object-cover rounded-xl" [src]="listing().item.image" />

      <div class="flex flex-col ml-6 w-full relative">

        <span class="text-xl"> {{ listing().item.title }} </span>
        <span class="text-sm"> Amount: {{ listing().amount }} </span>
        <span class="text-sm"> Price: {{ '$'+listing().item.price }} | Total: {{ '$'+((listing().item.price*listing().amount).toFixed(2)) }} </span>
        <div class="sm:ml-auto flex gap-2 relative right-0 top-3 md:absolute md:top-auto md:bottom-0">
          <app-primary-button small="true" secondary="true" label="+" (btn)="cartService.addToCart(listing().item)" />
          <app-primary-button small="true" secondary="true" label="-" (btn)="cartService.reduceFromCart(listing().item)" />
          <app-primary-button small="true" secondary="true" label="Remove" (btn)="cartService.remove(listing().item)" />
        </div>

      </div>

    </div>
    <!-- <div class="h-px w-full bg-black mx-auto"></div> -->
  `,
  styles: ``,
})
export class ListingCard {
  listing = input.required<ProductListing>();
  cartService = inject(CartService);
}
