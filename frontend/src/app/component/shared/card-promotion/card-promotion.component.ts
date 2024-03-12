import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Product } from 'src/app/models/Products';
import { SingleCardComponent } from '../single-card/single-card.component';
import { CartService } from 'src/app/services/cart.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-card-promotion',
  templateUrl: './card-promotion.component.html',
  styleUrls: ['./card-promotion.component.css','./card-promotion-A.component.css','./card-promotion-B.component.css','./card-promotion-C.component.css']
})
export class CardPromotionComponent implements OnInit {

  @Output() add = new EventEmitter<boolean>();
  @Input() product!: Product;
  addCart:boolean=false;
  quantity: number = 0;
  constructor(public dialog: MatDialog, private cartService:CartService,private router: Router) { }

  ngOnInit(): void {
  }
  openDialog() {
    this.dialog.open(SingleCardComponent,{
      data:this.product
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
    }, 1000)
  }

  opertionValue(value: number): void {
    if (this.quantity <= 0 && value < 0)
      return;
    this.quantity += value;
  }

}
