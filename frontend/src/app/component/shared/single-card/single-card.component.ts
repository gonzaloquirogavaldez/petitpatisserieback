import { Component, EventEmitter, Inject, OnInit, Output } from '@angular/core';
import { MatDialog, MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { Product } from 'src/app/models/Products';
import { CartService } from 'src/app/services/cart.service';

@Component({
  selector: 'app-single-card',
  templateUrl: './single-card.component.html',
  styleUrls: ['./single-card.component.css']
})
export class SingleCardComponent implements OnInit {

  @Output() add = new EventEmitter<boolean>();
  addCart: boolean = false;
  quantity: number = 0;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: Product,
    public dialogRef: MatDialogRef<SingleCardComponent>,
    private cartService: CartService,
    private router: Router
  ) { }

  ngOnInit(): void {
  }

  closeDialog(): void {
    this.dialogRef.close();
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
      this.closeDialog();
      this.addCart = false;
      this.router.navigateByUrl('/cart-page');
    }, 2700)
  }
  opertionValue(value: number): void {
    if (this.quantity <= 0 && value < 0)
      return;
    this.quantity += value;

  }
}
