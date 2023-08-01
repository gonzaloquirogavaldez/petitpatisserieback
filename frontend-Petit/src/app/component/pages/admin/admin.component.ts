import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { MatTableDataSource } from '@angular/material/table';
import { Category } from 'src/app/models/Categories';
import { CategoriesService } from 'src/app/services/categories.service';

export interface PeriodicElement {
  name: string;
  position: number;
  weight: number;
  symbol: string;
}

const ELEMENT_DATA: PeriodicElement[] = [
  { position: 1, name: 'Hydrogen', weight: 1.0079, symbol: 'H' },
  { position: 2, name: 'Helium', weight: 4.0026, symbol: 'He' },
  { position: 3, name: 'Lithium', weight: 6.941, symbol: 'Li' },
  { position: 4, name: 'Beryllium', weight: 9.0122, symbol: 'Be' },
  { position: 5, name: 'Boron', weight: 10.811, symbol: 'B' },
  { position: 6, name: 'Carbon', weight: 12.0107, symbol: 'C' },
  { position: 7, name: 'Nitrogen', weight: 14.0067, symbol: 'N' },
  { position: 8, name: 'Oxygen', weight: 15.9994, symbol: 'O' },
  { position: 9, name: 'Fluorine', weight: 18.9984, symbol: 'F' },
  { position: 10, name: 'Neon', weight: 20.1797, symbol: 'Ne' },
];
@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.css']
})
export class AdminComponent implements OnInit {

  allCategories: Category[] = [];
  dataCategory:any;

  displayedColumns: string[] = ['position', 'name', 'weight', 'symbol'];
  dataSource = new MatTableDataSource(ELEMENT_DATA);

  displayedCategoryColumns: string[] = ['id', 'name', 'childrenNodes'];


  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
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


  categoryForm: FormGroup = this.fb.group({
    id: ['', [Validators.required]],
    category: ['', [Validators.required, Validators.minLength(3)]],
    typos: this.fb.array([
      ['Metal Gear', Validators.required],
      ['Death Stranding', Validators.required],
    ], Validators.required),
    subTypos: this.fb.array([
      ['Metal Gear', Validators.required],
      ['Death Stranding', Validators.required],
    ], Validators.required)
  })

  nuevoTypo: FormControl = this.fb.control('', Validators.required);
  nuevoSubTypo: FormControl = this.fb.control('', Validators.required);




  constructor(private fb: FormBuilder, private catSev: CategoriesService) { }


  ngOnInit(): void {
    this.getAllCategories();
  }

  getAllCategories() {
    this.catSev.getAllCategories().subscribe(resp => {
      this.allCategories = resp;
      this.dataCategory = resp;
      console.log(this.allCategories);
    })
  }

  //Submint ------------------------------------------------------------
  guardarProduct() {
    if (this.productoForm.invalid) {
      this.productoForm.markAllAsTouched();
      return;
    }
    console.log(this.productoForm.value)
    this.productoForm.reset();
  }
  guardarCategories() {
    if (this.categoryForm.invalid) {
      this.categoryForm.markAllAsTouched();
      return;
    }
    console.log(this.categoryForm.value)
    this.categoryForm.reset();
  }

  agregarTypo() {
    if (this.nuevoTypo.invalid) { return; }
    this.typosArr.push(this.fb.control(this.nuevoTypo.value, Validators.required));

    this.nuevoTypo.reset();
  }

  get typosArr() {
    return this.categoryForm.get('typos') as FormArray;
  }
  get subTypeArr() {
    return this.categoryForm.get('typos') as FormArray;
  }

  //Detecta cambios ------------------------------------------------------
  onSelectChange(event: Event) {
    let data = this.categoryForm.get('id')?.value.split(',')
    this.categoryForm.reset({
      id: data[0],
      category: data[1]
    });
  }

  //Validadores---------------------------------------------
  campoEsValido(campo: string) {
    return this.productoForm.controls[campo].errors && this.productoForm.controls[campo].touched
  }

  campoEsValid(campo: string) {
    return this.categoryForm.controls[campo].errors && this.categoryForm.controls[campo].touched
  }
}
