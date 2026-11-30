import { Routes } from '@angular/router';
import { ProductsList } from './components/products/products-list/products-list';
import { Cart } from './components/products/cart/cart';

export const routes: Routes = [
    {
        path: '',
        pathMatch: 'full',
        component: ProductsList
    },
    {
        path: 'cart',
        component: Cart
    },
];
