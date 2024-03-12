import { Cart } from '../../../data/Cart';
import { Component, OnInit } from '@angular/core';
import { CartItem } from 'src/app/data/CartItem';
import { CartService } from 'src/app/services/cart.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cart-page',
  templateUrl: './cart-page.component.html',
  styleUrls: ['./cart-page.component.css','./cart-page-A.component.css','./cart-page-B.component.css','./cart-page-C.component.css']
})
export class CartPageComponent implements OnInit {

  cart!: Cart;

  constructor(private cartServervice: CartService, private router: Router) {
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

  createOrden() {
      this.router.navigateByUrl('/pay-page')
  }

}
