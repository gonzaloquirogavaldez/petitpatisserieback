import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from 'src/app/services/product.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  selectedTab: string = 'Café';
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
      this.selectedTab = 'Café';
    } else if (index === 1) {
      this.selectedTab = 'Pastelería';
    }
  }

  onSearchChange(searchValue: string) {
    if (searchValue)
      this.router.navigateByUrl('/search/' + `${this.selectedTab}-${searchValue}`.toLowerCase());
  }
}
