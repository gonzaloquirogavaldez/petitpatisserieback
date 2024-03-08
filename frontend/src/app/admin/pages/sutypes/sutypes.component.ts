import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SubType } from 'src/app/models/Categories';
import { CategoriesService } from 'src/app/services/categories.service';
import Swal from 'sweetalert2';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-sutypes',
  templateUrl: './sutypes.component.html',
  styleUrls: ['./sutypes.component.css']
})
export class SutypesComponent implements OnInit {

  subtype: SubType[] = [];
  ruBusqueda: any[] = [];
  cargando = false;

  selectSubtipo: SubType = {
    subTypeName: '',
  };
  subtypeForm = this.fb.group({
    subTypeName: ['', Validators.required]
  });

  constructor(private subtypeSer: CategoriesService, private fb: FormBuilder) { }

  ngOnInit(): void {
    this.getSubtype();
    this.cargando = true;
  }

  categoryEsValid(campo: string) {
    return this.subtypeForm.controls[campo].errors && this.subtypeForm.controls[campo].touched;
  }

  getSubtype() {
    this.subtypeSer.getAllSubtypes().subscribe((data: any) => {
      this.subtype = data.subTypes.sort((a:any, b:any) =>{ a.subTypeName.localeCompare(b.subTypeName)});
      this.cargando = false;
    });
  }

  addSubtype() {
    if (this.subtypeForm.invalid) {
      return Object.values(this.subtypeForm.controls).forEach(control => {
        control.markAsTouched();
      });
    }
    const subtype = this.subtypeForm.value;
    Swal.fire({
      title: 'Espere',
      text: 'Guardando insubtypeFormcion',
      icon: 'info',
      allowOutsideClick: false
    });
    Swal.showLoading();
    let parcial: Observable<any>;

    parcial = this.subtypeSer.addSubtype(subtype);

    parcial.subscribe(resp => {
      Swal.fire({
        title: 'Se actualizo correctamente',
        text: '',
        icon: 'success'
      });
      this.getSubtype(),
        this.subtypeForm.reset();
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

  delete(id: any) {
    Swal.fire({
      title: '¿Está seguro?',
      text: `Estás seguro que desea borrar`,
      icon: 'question',
      showConfirmButton: true,
      showCancelButton: true
    }).then(resp => {
      if (resp.value) {
        this.subtypeSer.deleteSubtypes(id).subscribe((res:any) => {
          // console.log(res),
          this.getSubtype();
        },
        (error: any) => {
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


}
