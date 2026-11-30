import { Injectable, Signal, signal } from '@angular/core';
import { Product } from '../models/products.model';
import { ProductListing } from '../models/product-listing.model';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  cart = signal<ProductListing[]>([]);
  total = signal<number>(0);
  
  remove(item : Product) {
    const exists = this.cart().find(x => x.id === item.id);
    
    if (!exists) return;
    
    if (item.stock !== undefined) {
      item.stock += exists.amount;
    } 
    
    this.cart.update(list => list.filter(x => x.id !== item.id));
    this.total.update(t => t - exists.amount);
  }
  
  reduceFromCart(item : Product) {
    const exists = this.cart().find(x => x.id === item.id);

    if (!exists) return;
    
    if (item.stock !== undefined) {
      item.stock++;
    } 
    
    exists.amount--;
    
    if (exists.amount === 0) {
      this.cart.update(list => list.filter(x => x.id !== item.id));
    }
        
    this.cart.update(list => [...list]);
    this.total.update(t => t - 1);
  }

  addToCart(item : Product) {
    
    if (item.stock === undefined || item.stock <= 0) {
      alert("Sorry, " + item.title + " is currently out of stock");
      return;
    }
    
    if (item.stock !== undefined) {
      item.stock--;
    }
    
    const exists = this.cart().find(x => x.id === item.id);

    if (exists) {
      exists.amount++;
    } else {
      let newListing : ProductListing = {
        id: item.id,
        item: item,
        amount: 1, 
      }
      this.cart.update(list => [...list, newListing]);
    }
    
    this.cart.update(list => [...list]);
    this.total.update(t => t + 1);
  }
}
