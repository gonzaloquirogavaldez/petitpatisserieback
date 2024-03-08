import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators';
import { CategoriesService } from 'src/app/services/categories.service';
import Swal from 'sweetalert2';
import { SubType, Type } from 'src/app/models/Categories';

@Component({
  selector: 'app-types',
  templateUrl: './types.component.html',
  styleUrls: ['./types.component.css']
})
export class TypesComponent implements OnInit {

  displayedColumns: string[] = ['Tipos', 'Subtipos', 'Acciones'];
  dataSource!: MatTableDataSource<Type>;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  typeForm = this.fb.group({
    _id: [''],
    typeName: ['', Validators.required]
  });

  addSubtypes!: FormGroup;

  data$: any;
  dataType: any;
  keyword = 'denominacion';
  keywordFac = 'nombre';

  tipos: Type[] = [];
  subTypesArray: any[] = [];
  tipo!: Type;

  autocompleteCtrl = new FormControl();
  initialFilteredData!: Observable<SubType[]>;
  filteredData!: Observable<SubType[]>;

  Edit = false;
  cargando = false;

  constructor(private categoryS: CategoriesService, private fb: FormBuilder) {

  }

  ngOnInit(): void {
    this.getSubtypes();
    this.cargando = true;
    this.formDetalle();
    this.getTypes();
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

  getSubtypes() {
    this.categoryS.getAllSubtypes().subscribe((res: any) => {
      this.data$ = res.subTypes;
    });
  }

  private _filterData(value: string): SubType[] {
    const filterValue = value.toLowerCase();
    return this.data$.filter((data: any) => data.subTypeName.toLowerCase().includes(filterValue));
  }

  formDetalle() {
    this.addSubtypes = this.fb.group({
      subType: [null, Validators.required] // Inicializa subType con null o un valor por defecto
    });
  }


  getTypes() {
    this.categoryS.getAllTypes().subscribe((data: any) => {
      this.tipos = data.types;
      this.dataType = data.types;
      this.cargando = false;
      this.dataSource = new MatTableDataSource(this.tipos);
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
        this.categoryS.deleteType(id).subscribe(
          res => {
            this.getTypes();
          },
          (error: any) => {
            console.error('Error al agregar subtipo:', );
            Swal.fire({
              icon: "error",
              title: "Oops...",
              text: error.error.msg,
            });
          }
          );
      }
    });
  }

  addDetalle(subtipo: SubType) {
    this.subTypesArray.push(subtipo);
    if (this.subTypesArray.length > 0) {
      this.subTypesArray = this.subTypesArray.filter((subType, index, self) =>
        index === self.findIndex((s) => s._id === subType._id)
      );
    }
      this.autocompleteCtrl.reset();
  }

  deleteDetalle(id: string) {
    this.subTypesArray = this.subTypesArray.filter(
      det => det._id !== id
    );
  }

  addType() {
    let type = {
      typeName: this.typeForm.controls.typeName.value,
      subTypes: this.subTypesArray.map(data => data._id)
    };

    if (this.typeForm.invalid) {
      return Object.values(this.typeForm.controls).forEach(control => {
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

   if (this.typeForm.controls._id.value == '' ||this.typeForm.controls._id.value == null) {
      this.categoryS.addType(type).subscribe((data: any) => {
        Swal.fire({
          title: type.typeName,
          text: 'Se actualizo correctamente',
          icon: 'success',
          allowOutsideClick: false
        });
        this.getTypes();
      },(error: any) => {
        console.error('Error al agregar subtipo:', );
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: error.error.msg,
        });
      }

      );
      this.subTypesArray = [];
    } else {
      let id = this.typeForm.controls._id.value

      this.categoryS.updateType(id, type).subscribe((data: any) => {
        Swal.fire({
          title: type.typeName,
          text: 'Se actualizo correctamente',
          icon: 'success',
          allowOutsideClick: false
        });
        this.getTypes();
      },(error: any) => {
        console.error('Error al agregar subtipo:', );
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: error.error.msg,
        });
      }
      );
    }
    this.typeForm.reset()
    this.subTypesArray= [];
  }

  get nombreNoValido() {
    const typeNameControl = this.typeForm.get('typeName');
    if (typeNameControl) {
      return typeNameControl.invalid && typeNameControl.touched;
    }
    return false; // o cualquier otro valor por defecto que desees
  }

  editType(obj: any) {
    this.Edit = true;

    this.typeForm.patchValue({
      _id: obj._id,
      typeName: obj.typeName,
    })
    this.subTypesArray = obj.subTypes
  }

  nuevoObjeto(){
    this.typeForm.reset()
    this.Edit=false;
    this.subTypesArray= [];
  }

}
