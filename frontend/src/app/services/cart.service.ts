import { Injectable } from '@angular/core';
import { Cart } from '../data/Cart';
import { BehaviorSubject, Observable } from 'rxjs';
import { Product } from '../models/Products';
import { CartItem } from '../data/CartItem';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private cart: Cart = this.getCartToLocalStorage();
  private cartSubject: BehaviorSubject<Cart> = new BehaviorSubject(this.cart);
  private url:string=environment.apiUrl

  constructor(private http: HttpClient) { }

  addToCart(product: Product, quantity: number): void {
    const cartItem = this.cart.items.find(item => item.product.id === product.id);
    if (cartItem) {
      return;
    }

    if (quantity != 0) {
      const newCartItem = new CartItem(product)
      this.cart.items.push({...newCartItem,quantity: quantity, price: product.prize * quantity});
    } else {
      this.cart.items.push(new CartItem(product));
    }

    this.setCartToLocalStorage();
  }

  removeFromCart(productId: string): void {
    this.cart.items = this.cart.items.filter(i => i.product.id.toString() != productId);
    this.setCartToLocalStorage();
  }

  changeQuantity(productId: string, quantity: number) {
    let cartItem = this.cart.items.find(i => i.product.id.toString() === productId);
    if (!cartItem)
      return;
    cartItem.quantity = quantity;
    cartItem.price = quantity * cartItem.product.prize;
    this.setCartToLocalStorage();
  }

  clearCart() {
    this.cart = new Cart();
    this.setCartToLocalStorage();
  }

  getCartObsetvable(): Observable<Cart> {
    return this.cartSubject.asObservable();
  }

  private setCartToLocalStorage(): void {
    const totalPrice = this.cart.items.reduce((prevSum, currentItem) => prevSum + currentItem.price, 0);
    const totalCount = this.cart.items.reduce((prevSum, currentItem) => prevSum + currentItem.quantity, 0);

    const cart = {
      items: this.cart.items,
      totalPrice: totalPrice,
      totalCount: totalCount
    };

    const cartJson = JSON.stringify(cart);
    localStorage.setItem('Cart', cartJson);
    this.cartSubject.next(cart);
  }

  private getCartToLocalStorage(): Cart {
    const cartJson = localStorage.getItem('Cart');
    return cartJson ? JSON.parse(cartJson) : new Cart();
  }

  payCard(cart:any): Observable<any>{
    return this.http.post(`${this.url}/pay/create-order`, cart);
  }
}
