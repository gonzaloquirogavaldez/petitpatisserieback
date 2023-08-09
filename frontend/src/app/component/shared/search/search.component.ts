import { ProductService } from 'src/app/services/product.service';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Category } from 'src/app/models/Categories';

@Component({
  selector: 'app-search',
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.css']
})
export class SearchComponent implements OnInit {

  category?: Category[];
  searchTerm = '';
  selectedCategory=''

  constructor(activatedRoute: ActivatedRoute, private router: Router, private productService:ProductService) {
    activatedRoute.params.subscribe((params) => {
      if (params.searchTerm) this.searchTerm = params.searchTerm;
    });
    //this.category=this.productService.getAllCategories();
  }

  ngOnInit(): void {
  }

  search(term: string): void {
    if (term)
      this.router.navigateByUrl('/search/' + term);
  }

  redirectToCategory() {
    this.router.navigateByUrl(`/category/${this.selectedCategory.toLowerCase()}`);
  }
}
