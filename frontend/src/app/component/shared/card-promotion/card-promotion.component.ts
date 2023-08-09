import { Component, Input, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Product } from 'src/app/models/Products';
import { SingleCardComponent } from '../single-card/single-card.component';
import { CartService } from 'src/app/services/cart.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-card-promotion',
  templateUrl: './card-promotion.component.html',
  styleUrls: ['./card-promotion.component.css']
})
export class CardPromotionComponent implements OnInit {

  @Input() product!: Product;
  quantity: number = 0;
  constructor(public dialog: MatDialog, private cartService:CartService,private router: Router) { }

  ngOnInit(): void {
  }
  openDialog() {
    this.dialog.open(SingleCardComponent,{
      data:this.product
    });
  }

  addToCart(prod: Product ) {
    if (prod != undefined)
      this.cartService.addToCart(this.product, this.quantity);
    this.router.navigateByUrl('/cart-page');
  }

  opertionValue(value: number): void {
    console.log(this.quantity);
    if (this.quantity <= 0 && value < 0)
      return;
    this.quantity += value;
    console.log(this.quantity);
  }
}
