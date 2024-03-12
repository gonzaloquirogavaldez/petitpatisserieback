import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { CategoriesService } from 'src/app/services/categories.service';
import { map, startWith } from 'rxjs/operators';
import Swal from 'sweetalert2';
import { Observable } from 'rxjs';
import { Category, Type } from 'src/app/models/Categories';

@Component({
  selector: 'app-categories',
  templateUrl: './categories.component.html',
  styleUrls: ['./categories.component.css']
})
export class CategoriesComponent implements OnInit {


  displayedColumns: string[] = ['Categorias', 'Tipos', 'Acciones'];
  dataSource!: MatTableDataSource<Category>;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  categoryForm = this.fb.group({
    _id: [null],
    name: ['', Validators.required]
  });

  addTypes!: FormGroup;

  data$: any;
  dataCategory: any;
  keyword = 'denominacion';
  keywordFac = 'nombre';

  categorias: Category[] = [];
  typesArray: any[] = [];
  tipo!: Category;

  autocompleteCtrl = new FormControl();
  initialFilteredData!: Observable<Type[]>;
  filteredData!: Observable<Type[]>;

  Edit = false;
  cargando = false;

  constructor(private categoryS: CategoriesService, private fb: FormBuilder) {

  }

  ngOnInit(): void {
    this.getTypes();
    this.cargando = true;
    this.formDetalle();
    this.getCategories();
    this.filteredData = this.autocompleteCtrl.valueChanges
      .pipe(
        startWith(''),
        map((value: string) => value ? this._filterData(value) : this.data$)
      );
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  getTypes() {
    this.categoryS.getAllTypes().subscribe((res: any) =>{
      //console.log(res)
      this.data$ = res.types;
    });
  }

  private _filterData(value: string): Type[] {
    const filterValue = value.toLowerCase();
    return this.data$.filter((data: any) => data.typeName.toLowerCase().includes(filterValue));
  }

  formDetalle() {
    this.addTypes = this.fb.group({
      type: [null, Validators.required] // Inicializa subType con null o un valor por defecto
    });
  }


  getCategories() {
    this.categoryS.getAllCategories().subscribe((data: any) => {
      this.categorias = data.categories;
      this.dataCategory = data.categories;
      this.cargando = false;
      this.dataSource = new MatTableDataSource(this.categorias);
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
    });
  }

  deleteType(id: string) {
    Swal.fire({
      title: '¿Está seguro?',
      text: `Estás seguro que desea borrar`,
      icon: 'question',
      showConfirmButton: true,
      showCancelButton: true
    }).then(resp => {
      if (resp.value) {
        this.categoryS.deleteCategory(id).subscribe(
          res => {
            this.getCategories();
          },(error: any) => {
            Swal.fire({
              icon: "error",
              title: "Oops...",
              text: error.error.msg,
            });
          });
      }
    });
  }

  addDetalle(tipo: Type) {
    this.typesArray.push(tipo);
    if (this.typesArray.length > 0) {
      this.typesArray = this.typesArray.filter((type, index, self) =>
        index === self.findIndex((s) => s._id === type._id)
      );
    }
    this.autocompleteCtrl.reset()
  }

  deleteDetalle(id: string) {
    this.typesArray = this.typesArray.filter(
      det => det._id !== id
    );
  }

  addType() {
    let type = {
      name: this.categoryForm.controls.name.value,
      types: this.typesArray.map(data => data._id)
    };

    if (this.categoryForm.invalid) {
      return Object.values(this.categoryForm.controls).forEach(control => {
        control.markAsTouched();
      });
    }

    Swal.fire({
      title: 'Espere',
      text: 'Guardando informacion',
      icon: 'info',
      allowOutsideClick: false
    });
    Swal.showLoading();

    if (this.categoryForm.controls._id.value == null) {
      //console.log(type)
     this.categoryS.addCategories(type).subscribe((data: any) => {
        Swal.fire({
          title: type.name,
          text: 'Se actualizo correctamente',
          icon: 'success',
          allowOutsideClick: false
        });
        this.getCategories();
      },(error: any) => {
        console.error('Error al agregar subtipo:', );
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: error.error.msg,
        });
      });
      this.typesArray = [];
    } else {
     let id = this.categoryForm.controls._id.value

      this.categoryS.updateCategory(id, type).subscribe((data: any) => {
        Swal.fire({
          title: type.name,
          text: 'Se actualizo correctamente',
          icon: 'success',
          allowOutsideClick: false
        });
        this.getCategories()
      },(error: any) => {
        console.error('Error al agregar subtipo:', );
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: error.error.msg,
        });
      });
    }
    this.nuevoObjeto();
  }

  get nombreNoValido() {
    const nameControl = this.categoryForm.get('name');
    if (nameControl) {
      return nameControl.invalid && nameControl.touched;
    }
    return false; // o cualquier otro valor por defecto que desees
  }

  editType(obj: any) {
    this.Edit = true;

    this.categoryForm.patchValue({
      _id: obj._id,
      name: obj.name,
    })
    this.typesArray = obj.types
  }

  nuevoObjeto(){
    this.categoryForm.reset()
    this.Edit=false;
    this.typesArray= [];
  }

}
