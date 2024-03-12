import { CartService } from './../../../services/cart.service';
import { Component, Input, OnInit, Output,EventEmitter } from '@angular/core';
import { Product } from '../../../models/Products';
import { MatDialog } from '@angular/material/dialog';
import { SingleCardComponent } from '../single-card/single-card.component';
import { Router } from '@angular/router';
import { Cart } from 'src/app/data/Cart';

@Component({
  selector: 'app-card',
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.css','./card-A.component.css','./card-B.component.css','./card-C.component.css']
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

  addToCart(prod: any) {
    this.addCart=true;
    this.add.emit(this.addCart);
    let objTem={
      id:prod._id, ...prod
    }
    delete objTem._id
    setTimeout(() => {
      if (prod != undefined)
        this.cartService.addToCart(objTem, this.quantity);
      this.router.navigateByUrl('/cart-page');
    }, 2700)
  }

  opertionValue(value: number): void {
    if (this.quantity <= 0 && value < 0)
      return;
    this.quantity += value;
  }

}
