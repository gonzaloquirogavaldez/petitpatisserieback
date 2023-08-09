import { Cart } from '../../../data/Cart';
import { Component, OnInit } from '@angular/core';
import { CartItem } from 'src/app/data/CartItem';
import { CartService } from 'src/app/services/cart.service';

@Component({
  selector: 'app-cart-page',
  templateUrl: './cart-page.component.html',
  styleUrls: ['./cart-page.component.css']
})
export class CartPageComponent implements OnInit {

  cart!: Cart;

  constructor(private cartServervice: CartService) {
    this.cartServervice.getCartObsetvable().subscribe((cart) => {
      this.cart = cart;
    })
  }

  ngOnInit(): void {
  }

  removeFromCart(cartItem: CartItem) {
    this.cartServervice.removeFromCart(cartItem.product.id.toString());
  }

  opertionValue(cartItem: CartItem, value: number): void {
    if (cartItem.quantity <= 1 && value < 1)
      return;
    let quantity = cartItem.quantity += value;
    this.cartServervice.changeQuantity(cartItem.product.id.toString(), quantity);
  }

}
