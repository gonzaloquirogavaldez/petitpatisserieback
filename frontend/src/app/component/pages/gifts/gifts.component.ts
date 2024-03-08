import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from 'src/app/services/product.service';

@Component({
  selector: 'app-gifts',
  templateUrl: './gifts.component.html',
  styleUrls: ['./gifts.component.css']
})
export class GiftsComponent implements OnInit {

  selectedTab: string = 'Desayunos';
  addCart: boolean = false;
  products:any = [];
  titleFilter: string = '';

  constructor(private productServ: ProductService,private router: Router) {
  }

  ngOnInit(): void {
  }

  handleData(data: boolean) {
    this.addCart = data;
  }

  getAll() {
    this.productServ.getAll().subscribe(resp => {
      this.products = resp;
    });
  }

  onTabChanged(index: number) {
    if (index === 0) {
      this.selectedTab = 'Desayunos';
    } else if (index === 1) {
      this.selectedTab = 'Picadas';
    }else if (index === 2) {
      this.selectedTab = 'Merchandising';
    }
  }

  onSearchChange(searchValue: string) {
    if (searchValue)
      this.router.navigateByUrl('/search/' + `${this.selectedTab}-${searchValue}`.toLowerCase());
  }
}
