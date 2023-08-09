import { Product } from './../models/Products';

export class CartItem{
  constructor(public product: Product){
  }
  quantity:number=1;
  price:number= this.product.prize;
}
