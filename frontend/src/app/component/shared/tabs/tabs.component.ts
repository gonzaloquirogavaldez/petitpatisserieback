import { ProductService } from 'src/app/services/product.service';
import { Category } from './../../../models/Categories';
import { CategoriesService } from './../../../services/categories.service';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Product } from 'src/app/models/Products';

@Component({
  selector: 'app-tabs',
  templateUrl: './tabs.component.html',
  styleUrls: ['./tabs.component.css']
})
export class TabsComponent implements OnInit {

  category: Category[] = [];
  products: Product[] = [];
  addCart: boolean = false;

  constructor(private catServ:CategoriesService,private productServ: ProductService, activaredRoute: ActivatedRoute) {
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
    this.getAllCategories();
  }

  getAllCategories() {
    this.catServ.getAllCategories().subscribe(resp => {
      this.category = resp;
    })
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
