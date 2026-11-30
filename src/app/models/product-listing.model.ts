import { Product } from "./products.model";

export interface ProductListing {
    id: number,
    item: Product,
    amount: number,
}