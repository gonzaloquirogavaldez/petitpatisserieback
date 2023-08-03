import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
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
  selectedRow: any = null;
  selectedRow2: any = null;

  categorySelected: Category | null = null;
  typeSelected: Type | null = null;
  subTypeSelected: SubType | null = null;
  newOption: any = null;

  categoryForm: FormGroup = this.fb.group({
    tipo: [null],
    id: [null],
    title: ['', [Validators.required]]
  })


  constructor(private fb: FormBuilder, private catSev: CategoriesService) { }


  ngOnInit(): void {
    this.getAllCategories();
    console.log(this.categorySelected)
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

  getAllCategories() {
    this.catSev.getAllCategories().subscribe(resp => {
      let data = resp;
      this.allCategories = data.filter(c => c.name !== 'parent');
      this.printCategories();
    })
  }
  guardarCategories() {
    console.log(this.categoryForm.value);
    if (this.categoryForm.invalid) {
      this.categoryForm.markAllAsTouched();
      return;
    }
    if (this.categoryForm.controls.tipo.value === null) {
      this.catSev.addCategories(this.categoryForm.value).subscribe(
        resp => {
          this.getAllCategories()
        }
      )
    } else if (this.categoryForm.controls.tipo.value === 'tipo') {
      console.log('soy la nueva', this.categorySelected?.id)
      let id = (this.categorySelected?.id != undefined) ? this.categorySelected?.id : '';
      this.catSev.addType(this.categoryForm.value).subscribe(
        resp => this.getAllTypeOfCategory(id, 'category')
      )
    } else if (this.categoryForm.controls.tipo.value === 'subtipo') {
      let id = (this.typeSelected?.id != undefined) ? this.typeSelected?.id : '';
      this.catSev.addSubtype(this.categoryForm.value).subscribe(
        resp => { this.getAllTypeOfCategory(id, 'type') }
      )

    }

    this.categoryForm.reset();
  }

  campoEsValid(campo: string) {
    return this.categoryForm.controls[campo].errors && this.categoryForm.controls[campo].touched
  }


  onFirstLevelChange(value: Category) {
    this.categorySelected = value;
    this.typeSelected = null;
    this.allType = []
    this.categoryForm.reset({
      tipo: 'tipo',
      id: value.id
    });
    this.getAllTypeOfCategory(this.categorySelected.id, 'category');
    this.selectedRow = value;
  }

  onSecondLevelChange(value: Type) {
    this.typeSelected = value;
    this.categoryForm.reset({
      tipo: 'subtipo',
      id: value.id
    });
    this.allSubtype = []
    this.getAllTypeOfCategory(this.typeSelected.id, 'type');
    this.selectedRow2 = value;
  }

  getAllTypeOfCategory(value: string, tipo: string) {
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
      (tipo == 'category') ? this.printTypes() : this.printSubtype();
      this.selectedRow = null;
      this.selectedRow2 = null;
    })
  }

  // impresion tablas

  printCategories() {
    this.dataCategory = new MatTableDataSource<Category>(this.allCategories);
    this.dataCategory.paginator = this.paginator;
    this.dataCategory.sort = this.sort;
  }

  printTypes() {
    this.dataType = new MatTableDataSource<Type>(this.allType);
    this.dataType.paginator = this.paginator;
    this.dataType.sort = this.sort;
  }

  printSubtype() {
    this.dataSubType = new MatTableDataSource<SubType>(this.allSubtype);
    this.dataSubType.paginator = this.paginator;
    this.dataSubType.sort = this.sort;
  }

  //Crud methods
  deleteNode(id: string) {
    console.log(id)
    this.catSev.deleteNodo(id).subscribe((resp: any) => {
      console.log(resp)
    })
  }

  actualizaNodo(element: any) {
    console.log(element)
    /*this.catSev.updateNodo(element.id, element).subscribe((resp: any) => {
      console.log(resp)
    })*/
  }

  addNew() {
    this.categorySelected = null;
    this.typeSelected = null;
    this.subTypeSelected = null;
    this.selectedRow = null;
    this.selectedRow2 = null;
  }

}
