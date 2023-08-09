import { CartService } from './../../../services/cart.service';
import { Component, Input, OnInit, Output,EventEmitter } from '@angular/core';
import { Product } from '../../../models/Products';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { SingleCardComponent } from '../single-card/single-card.component';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from 'src/app/services/product.service';
import { Cart } from 'src/app/data/Cart';
import { CartItem } from 'src/app/data/CartItem';

@Component({
  selector: 'app-card',
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.css']
})
export class CardComponent implements OnInit {

  @Input() product!: Product;
  @Output() add = new EventEmitter<boolean>();
  cart!: Cart;
  quantity: number = 0;
  addCart:boolean=false;

  constructor(
    public dialog: MatDialog,
    private cartService: CartService,
    private router: Router
  ) {

  }

  ngOnInit(): void {
  }

  openDialog() {
    this.dialog.open(SingleCardComponent, {
      data: this.product
    });
  }

  addToCart(prod: Product) {
    this.addCart=true;
    this.add.emit(this.addCart);

    setTimeout(() => {
      if (prod != undefined)
        this.cartService.addToCart(this.product, this.quantity);
      this.router.navigateByUrl('/cart-page');
    }, 2700)
  }

  opertionValue(value: number): void {
    console.log(this.quantity);
    if (this.quantity <= 0 && value < 0)
      return;
    this.quantity += value;
    console.log(this.quantity);
  }

}
