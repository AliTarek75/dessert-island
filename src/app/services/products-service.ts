import { Injectable, signal } from '@angular/core';
import { Product } from '../models/products.model';

@Injectable({
  providedIn: 'root',
})
export class ProductsService {
    products = signal<Product[]>([])

    constructor() {
      this.test()
    }
    
    // Simulated product list mapped from an API using custom price and stock numbers (the API doesn't have them)
    async test() {
      let res = await fetch('https://www.themealdb.com/api/json/v1/1/filter.php?c=Dessert');
      const data = await res.json();

      const products = data.meals.slice(0, 18).map((meal: any, index: number) => ({
        id: Number(meal.idMeal),
        title: meal.strMeal,
        image: meal.strMealThumb,
        price: +(4.99 + (index % 8)).toFixed(2),
        stock: index === 1 ? 0 : (index*7)%17
      }));
        
      this.products.set(products);
    }

}
