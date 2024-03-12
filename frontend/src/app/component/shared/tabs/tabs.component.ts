import { ProductService } from 'src/app/services/product.service';
import { Category, SubType, Type } from './../../../models/Categories';
import { CategoriesService } from './../../../services/categories.service';
import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Product } from 'src/app/models/Products';

@Component({
  selector: 'app-tabs',
  templateUrl: './tabs.component.html',
  styleUrls: ['./tabs.component.css']
})
export class TabsComponent implements OnInit, OnChanges {

  private _titleFilter!: string;

  @Input()
  set titleFilter(value: string) {
    this._titleFilter = value;
    this.getAllCategories();
  }

  get titleFilter(): string {
    return this._titleFilter;
  }

  subtypes: SubType[] = [];
  types: Type[] = [];
  selectedOption: string = 'Todas';
  selectedSubtype: string = ''
  products: Product[] = [];
  filtersProduct: any[] = [];
  filteredBySubtype: any[] = [];
  addCart: boolean = false;
  loading: boolean = true;
  subtype: boolean = false;
  haveParams: boolean = false;

  category: Category[] = [];

  constructor(private catServ: CategoriesService, private productServ: ProductService, activaredRoute: ActivatedRoute, private router:Router) {
    activaredRoute.params.subscribe((params) => {
      if (params.searchTerm) {
        this.haveParams=true;
        this.productServ.getAll().subscribe((resp: any) => {
          this.products = resp?.products;
          let par = params.searchTerm.split('-');
          this.products = this.products.filter(p => p.category[0].name.toLowerCase() === par[0].toLowerCase())
          let searchTerm = par[1].toLowerCase();
          this.products = this.products.filter(p =>
            p.title.toLowerCase().includes(searchTerm)
          );
          if (this.products.length === 0) {
            this.router.navigate(['/']); // Redirige al home si no hay productos
          }
        });
      }
      else
        this.getAll()
    })
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.titleFilter && !changes.titleFilter.firstChange) {
      this.getAll()
      this.getAllCategories();
    }
  }

  ngOnInit(): void {

  }

  getAllCategories() {
    this.catServ.getAllCategories().subscribe((resp: any) => {
      let category = resp.categories
      this.category = category.filter((c: any) => c.name == this._titleFilter);
      if(this.category != undefined){
        this.types = this.category[0].types
      }
      this.loading = false;
    })
  }

  handleData(data: boolean) {
    this.addCart = data;
  }

  getAll() {
    this.productServ.getAll().subscribe((resp: any) => {
      this.products = resp?.products;
      this.products = this.products.filter(p => (p.category.length === 0)? this._titleFilter : p.category[0].name === this._titleFilter)
    });
  }

  onSelectionChange() {
    this.subtype = false;
    this.filteredBySubtype = []
    if (this.selectedOption == 'Todas') {
      return
    } else {
      let subT: any = this.types.filter(t => t.typeName === this.selectedOption);
      this.subtypes = subT[0].subTypes;
      this.filtersProduct = this.products.filter(item => {
        return item.tipo.includes(this.selectedOption) || item.tipo.some(t => t === this.selectedOption);
      })
    }
  }

  onSelectionSubType() {
    this.subtype = true;
    this.filteredBySubtype = this.filtersProduct.filter(item => {
      return item.subType.includes(this.selectedSubtype);
    });
    //console.log(this.filteredBySubtype)
  }
}
