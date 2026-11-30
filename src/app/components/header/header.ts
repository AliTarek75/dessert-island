import { Component, inject, signal } from '@angular/core';
import { PrimaryButton } from '../primary-button/primary-button';
import { CartService } from '../../services/cart-service';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-header',
  imports: [PrimaryButton, RouterLink],
  template: ` 

  <div class="bg-amber-50 px-3 py-4 shadow-lg flex items-center sticky top-0 z-5">
    <img src="icon.png" class="h-10 pr-2" />
    <button class="text-xl"
      routerLink="/"
    >The Dessert Island</button>

    <app-primary-button
      class="ml-auto"
      [label]=" 'Cart(' + cartService.total() + ')' ",
      routerLink="/cart"
    />
  </div> 

  `,
  styles: ``,
})
export class Header {
  title = signal("Hello World")
  cartService = inject(CartService);
  testing() {
    alert(241)
  }
}
