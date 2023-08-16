import { Component, OnInit } from '@angular/core';
import { Product } from 'src/app/models/Products';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from 'src/app/services/product.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  products: Product[] = [];
  addCart: boolean = false;

  constructor(private productServ: ProductService, activaredRoute: ActivatedRoute) {
    activaredRoute.params.subscribe((params) => {
      console.log(params);
      if (params.searchTerm)
        this.productServ.getAllProductBySearchTerm(params.searchTerm).subscribe(filteredProducts => {
          this.products = filteredProducts;
        });
      else if (params.tag)
        this.getAll()
      else
        this.getAll()
    })
  }

  ngOnInit(): void {
  }

  handleData(data: boolean) {
    this.addCart = data;
    console.log(data);
  }

  getAll() {
    this.productServ.getAll().subscribe(resp => {
      this.products = resp;
    });
  }
}
