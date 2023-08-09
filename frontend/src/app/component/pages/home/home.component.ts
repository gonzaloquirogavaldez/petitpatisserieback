import { Component, OnInit } from '@angular/core';
import { Product } from 'src/app/models/Products';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from 'src/app/services/product.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  products: Product[] = [];
  addCart: boolean = false;

  constructor(private productServ: ProductService, activaredRoute: ActivatedRoute) {
    /*activaredRoute.params.subscribe((params) => {
      if (params.searchTerm)
        this.products = this.productServ.getAllProductBySearchTerm(params.searchTerm);
      else if (params.tag)
        //this.products = this.productServ.getAllProductByCategory(params.tag)
        return;
      else
        this.products = this.productServ.getAll()
    })*/
  }

  ngOnInit(): void {
  }

  handleData(data:boolean) {
    this.addCart=data;
    console.log(data);
  }

}
