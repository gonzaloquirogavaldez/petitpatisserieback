import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { Category, SubType, Type } from 'src/app/models/Categories';
import { CategoriesService } from 'src/app/services/categories.service';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.css']
})
export class AdminComponent implements OnInit, AfterViewInit {

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  displayedColumns: string[] = ['name', 'actions'];
  clickedRows = new Set<Category>();

  dataCategory: any;
  dataType: any;
  dataSubType: any;

  //displayedCategoryColumns: string[] = ['id', 'name', 'childrenNodes'];

  applyFilter(event: Event, tabla: string) {
    const filterValue = (event.target as HTMLInputElement).value;
    switch (tabla) {
      case 'category':
        this.dataCategory.filter = filterValue.trim().toLowerCase();
        break;
      case 'type':
        this.dataType.filter = filterValue.trim().toLowerCase();
        break;
      case 'subtype':
        this.dataSubType.filter = filterValue.trim().toLowerCase();
        break;
    }
  }

  // Formularios iniciales
  productoForm: FormGroup = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    ephitet: ['', [Validators.required, Validators.minLength(3)]],
    imgDirectory: [''],
    prize: [0, [Validators.min(0), Validators.required]],
    stock: [0, [Validators.min(0)]],
    isPromotion: [false],
    //favorite:[false],
    //stars:[4,[Validators.min(0)]],
    size: ['', [Validators.required]],
    //cookTime:["2 horas"],
    category: /*this.fb.array([
      ["31f0da17-fc73-40d7-862a-50f5d31d58f1", Validators.required],
      ["a1966f99-43c3-46dd-80d1-1e35ce7a08fc",Validators.required]
    ],Validators.required),//[["31f0da17-fc73-   40d7-862a-50f5d31d58f1", "a1966f99-43c3-46dd-80d1-1e35ce7a08fc"]],
    type: this.fb.array([
      ["31f0da17-fc73-40d7-862a-50f5d31d58f1", Validators.required],
      ["a1966f99-43c3-46dd-80d1-1e35ce7a08fc",Validators.required]
    ],Validators.required),
    subtype: this.fb.array([
      ["31f0da17-fc73-40d7-862a-50f5d31d58f1", Validators.required],
      ["a1966f99-43c3-46dd-80d1-1e35ce7a08fc",Validators.required]
    ],Validators.required),*/[],
    origins: ["Cocina"]
  })

  //variable category
  allCategories: Category[] = [];
  allType: Type[] = [];
  allSubtype: SubType[] = [];

  categorySelected: Category | null = null;
  typeSelected: Type | null = null;
  subTypeSelected: SubType | null = null;
  //type: any;
  //subType: any;

  categoryForm: FormGroup = this.fb.group({
    category: ['', [Validators.required]],
    type: ['', [Validators.required]],
    subtype: ['', [Validators.required]],
  })


  constructor(private fb: FormBuilder, private catSev: CategoriesService) { }


  ngOnInit(): void {
    this.getAllCategories();
  }

  ngAfterViewInit() {
    this.dataCategory.paginator = this.paginator;
  }

  /*--------------------Productos-----------------*/
  guardarProduct() {
    if (this.productoForm.invalid) {
      this.productoForm.markAllAsTouched();
      return;
    }
    console.log(this.productoForm.value)
    this.productoForm.reset();
  }

  campoEsValido(campo: string) {
    return this.productoForm.controls[campo].errors && this.productoForm.controls[campo].touched
  }

  /*-------------------Category-----------------*/
  guardarCategories() {
    if (this.categoryForm.invalid) {
      this.categoryForm.markAllAsTouched();
      return;
    }
    console.log(this.categoryForm.value)
    this.categoryForm.reset();
  }

  getAllCategories() {
    this.catSev.getAllCategories().subscribe(resp => {
      let data = resp;
      this.allCategories = data.filter(c => c.name !== 'parent');
      //console.log(this.allCategories);
      this.printCategories();
    })
  }

  printCategories() {
    this.dataCategory = new MatTableDataSource<Category>(this.allCategories);
    this.dataCategory.paginator = this.paginator;
    this.dataCategory.sort = this.sort;
    console.log(this.allCategories)
  }


  campoEsValid(campo: string) {
    return this.categoryForm.controls[campo].errors && this.categoryForm.controls[campo].touched
  }
  onSelectChange(event: Event) {
    /*/console.log(this.category)
    let data = this.categoryForm.get('id')?.value.split(',')
    this.categoryForm.reset({
      id: data[0],
      category: data[1]
    });*/
  }

  onFirstLevelChange(value: Category) {
    this.categorySelected = value;
    this.getAllTypeOfCategory(this.categorySelected.id, 'category');
    /*
    this.selectedSecondLevelOption = null;
    this.selectedThirdLevelOption = null;
    if (value?.id !== -1) {
      this.getSecondLevelOptions(value?.id);
    }*/
  }

  onSecondLevelChange(value: Type) {
    this.typeSelected = value;
    this.getAllTypeOfCategory(this.typeSelected.id, 'type');
  }

  getAllTypeOfCategory(value: string, tipo: string) {
    console.log(value, tipo);
    this.catSev.getChildOfNodo(value).subscribe((resp: any) => {
      for (const key in resp) {
        if (resp.hasOwnProperty(key)) {
          const categories = resp[key];
          if (tipo === 'category') {
            this.allType = categories;
          } else if (tipo === 'type') {
            this.allSubtype = categories;
          }
          break;
        }
      }

      (tipo=='category')?this.printTypes():this.printSubtype();
    })
  }

  printTypes() {
    this.dataType = new MatTableDataSource<Type>(this.allType);
    this.dataType.paginator = this.paginator;
    this.dataType.sort = this.sort;
    console.log(this.allType)
  }

  printSubtype(){
    this.dataSubType = new MatTableDataSource<SubType>(this.allSubtype);
    this.dataSubType.paginator = this.paginator;
    this.dataSubType.sort = this.sort;
    console.log(this.allType)
  }


}
