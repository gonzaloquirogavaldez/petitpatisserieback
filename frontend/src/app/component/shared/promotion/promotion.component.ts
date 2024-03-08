import { Component, OnInit } from '@angular/core';
import { Product } from 'src/app/models/Products';
import { ProductService } from 'src/app/services/product.service';

@Component({
  selector: 'app-promotion',
  templateUrl: './promotion.component.html',
  styleUrls: ['./promotion.component.css']
})
export class PromotionComponent implements OnInit {

  products: Product[] = [];

  constructor(private productServ: ProductService) { }

  ngOnInit(): void {
    this.getAll()
  }

  getAll() {
    this.productServ.getAll().subscribe((resp: any) => {
      this.products = resp?.products;
      this.products = this.products.filter(p => p.isPromotion === true && p.stock != 0)
    });
  }

}
