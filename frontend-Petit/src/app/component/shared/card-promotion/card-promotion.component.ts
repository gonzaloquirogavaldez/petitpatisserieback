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

  //@Input() product!: Product;
  quantity: number = 0;
  product=
    {
      id: 3,
      title: 'Brownie Cuarteto',
      ephitet: 'Lorem Ipsum es simplemente el texto de relleno de las imprentas y archivos de texto. Lorem Ipsum ha sido el texto de relleno estándar de las industrias desde el año 1500, cuando un impresor (N. del T. persona que se dedica a la imprenta) desconocido usó una galería de textos y los mezcló de tal manera que logró hacer un libro de textos especimen. No sólo sobrevivió 500 años, sino que tambien ingresó como texto de relleno en documentos electrónicos, quedando esencialmente igual al original. Fue popularizado en los 60s con la creación de las hojas "Letraset", las cuales contenian pasajes de Lorem Ipsum, y más recientemente con software de autoedición, como por ejemplo Aldus PageMaker, el cual incluye versiones de Lorem Ipsum.',
      category: ['clásicas','brownies','temáticas'],
      ref: '',
      imgDirectory: 'assets/products/BROWNIE CUARTETO 1.svg',
      prize: 800,
      amount: 0,
      //la posivilidad de clasificar por estrellas;
      favorite: false,
      starts: 5.0,
      //origins: string[],
      cookTime: '20-40'
    }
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
