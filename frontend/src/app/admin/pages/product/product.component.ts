import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Observable } from 'rxjs';
import { Category, SubType, Type } from 'src/app/models/Categories';
import { CategoriesService } from 'src/app/services/categories.service';
import { ProductService } from 'src/app/services/product.service';
import { map, startWith } from 'rxjs/operators';
import { Product } from 'src/app/models/Products';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';

import Swal from 'sweetalert2';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.css']
})
export class ProductComponent implements OnInit {
  selectedImageName: string = 'Ninguna imagen seleccionada';
  dataSource!: MatTableDataSource <Product>;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  products: Product[] = [];
  tipos: any[] = [];
  subtipos: any[] = [];
  dataProduct: any;

  dataCategory$: any;
  dataType$: any;
  dataSubType$: any;

  autocompleteCtrl = new FormControl();
  typeControl = new FormControl();
  subTypeControl = new FormControl();

  initialFilteredData!: Observable<Category[]>;
  filteredData!: Observable<Category[]>;
  selectedSubId!: string | undefined;

  addedTipe: any = [];
  addedSubTipe: any = [];

  displayedColumns: string[] = ['Producto', 'Descripcion', 'Imagen','Precio', 'Promo','Stock','Categoria','Tipos','Subtipos', 'Acciones'];

  uploadForm = this.fb.group({
    _id: [''],
    image: [null], // Usamos null como valor inicial para el control de archivo.
    title: ['', [Validators.required, Validators.minLength(3)]],
    ephitet: ['', [Validators.minLength(3)]],
    prize: [0, [Validators.required, Validators.min(1)]],
    stock: [0, [Validators.required, Validators.min(1)]],
    isPromotion: [false],
  });

  Edit = false;
  cargando = false;

  constructor(private fb: FormBuilder, private proSev: ProductService, private categoryS: CategoriesService) {
  }

  ngOnInit(): void {
    this.getCategories();
    this.getProducts()
    this.filteredData = this.autocompleteCtrl.valueChanges
      .pipe(
        startWith(''),
        map((value: string) => value ? this._filterData(value) : this.dataCategory$)
      );
  }

  getCategories() {
    this.categoryS.getAllCategories().subscribe((data: any) => {
      this.dataCategory$ = data.categories;
    });
  }

  private _filterData(value: string): Type[] {
    const filterValue = value.toLowerCase();
    return this.dataCategory$.filter((data: any) => data.name.toLowerCase().includes(filterValue));
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  getProducts() {
    this.proSev.getAll().subscribe((data: any) => {
      this.products = data.products;
      this.dataProduct = data.products;
      this.cargando = false;
      this.dataSource = new MatTableDataSource(this.products);
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
    });
  }

  campoEsValido(campo: string) {
    return this.uploadForm.controls[campo].errors
      && this.uploadForm.controls[campo].touched;
  }

  onFileChange(event: any) {
    const file = event.target.files[0];
    const imageControl = this.uploadForm.get('image');
    if (imageControl) {
      imageControl.setValue(file);
    }
  }

  onSubmit() {

    if (this.uploadForm.valid) {
      const formData = new FormData();

      const id=this.uploadForm.get('_id')
      const imageControl = this.uploadForm.get('image');
      const title = this.uploadForm.get('title')
      const ephitet = this.uploadForm.get('ephitet')
      const prize = this.uploadForm.get('prize')
      const stock = this.uploadForm.get('stock')
      const isPromotion = this.uploadForm.get('isPromotion')
      const serlectId=  (this.selectedSubId!=undefined)? this.selectedSubId : ''

      if (imageControl) {

        formData.append('image', imageControl?.value);
        formData.append('title', title?.value);
        formData.append('ephitet', ephitet?.value);
        formData.append('prize', prize?.value);
        formData.append('stock', stock?.value);
        formData.append('isPromotion', isPromotion?.value);
        formData.append('category',serlectId);

        for (const type of this.addedTipe) {
          formData.append('tipo', type);
        }

        for (const subType of this.addedSubTipe) {
          formData.append('subType', subType);
        }
      }

      Swal.fire({
        title: 'Espere',
        text: 'Guardando informacion',
        icon: 'info',
        allowOutsideClick: false
      });
      Swal.showLoading();

      if( this.uploadForm.controls._id.value == '') {
      this.proSev.postProduct(formData).subscribe(data => {
         Swal.fire({
          text: 'Guardado correctamente',
          icon: 'success',
          allowOutsideClick: false
        }
        );
       this.getProducts();
        },(error: any) => {
          Swal.fire({
            icon: "error",
            title: "Oops...",
            text: error.error.msg,
          });
        });
    }else{
        formData.append('id', id?.value);
        this.proSev.putProduct(id?.value, formData).subscribe(data => {
          Swal.fire({
           text: 'Actualizado correctamente',
           icon: 'success',
           allowOutsideClick: false
         });
         this.getProducts();
        },(error: any) => {
          Swal.fire({
            icon: "error",
            title: "Oops...",
            text: error.error.msg,
          });
        })
      }
      this.nuevoObjeto()
    }
  }


  addDetalle(tipo: Category) {
    this.typeControl.reset();
    this.subTypeControl.reset();
    this.subtipos = []
    this.tipos = []
    this.addedTipe = []
    this.addedSubTipe = []
    this.selectedSubId= undefined;
    if (tipo._id != undefined) {
    this.selectedSubId= tipo._id;
    this.tipos = tipo.types.map(type => type.typeName);
    this.subtipos = tipo.types.map((type: any) => type.subTypes.map((st: any) => st.subTypeName))[0]
    }
  }
  addType(name: string) {
    this.addedTipe.push(name);
    this.addedTipe=this.addedTipe.reduce((acc:any,item:any)=>{
      if(!acc.includes(item)){
        acc.push(item);
      }
      return acc;
    },[])
  }
  addSubType(name: string) {
    this.addedSubTipe.push(name);
    this.addedSubTipe=this.addedSubTipe.reduce((acc:any,item:any)=>{
      if(!acc.includes(item)){
        acc.push(item);
      }
      return acc;
    },[])
  }
  deleteType(art: string) {
    this.addedTipe = this.addedTipe.filter(
      (det: string) => det !== art
    );
  }
  deleteSubType(art: string) {
    this.addedSubTipe = this.addedSubTipe.filter(
      (det: string) => det !== art
    );
  }

  deleteProduct(id: string) {
      Swal.fire({
        title: '¿Está seguro?',
        text: `Estás seguro que desea borrar`,
        icon: 'question',
        showConfirmButton: true,
        showCancelButton: true
      }).then((resp:any) => {
        if (resp.value) {
          this.proSev.deleteProduct(id).subscribe(
            res => {
              this.getProducts();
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
  editProduct(obj:any){
    this.Edit = true;
    console.log(obj)
    this.uploadForm.patchValue({
      _id: obj._id,
      title: obj.title,
      ephitet: (!obj.ephitet) ? '' : obj.ephitet,
      imgDirectory: obj.imgDirectory,
      isPromotion: obj.isPromotion,
      prize: obj.prize,
      stock: obj.stock,
    });
    this.autocompleteCtrl.patchValue(obj.category[0].name)
    this.selectedSubId= obj.category[0]._id;
    this.addedTipe = obj.tipo
    this.addedSubTipe = obj.subType
  }

  get tituloNoValido() {
    const typeNameControl = this.uploadForm.get('title');
    if (typeNameControl) {
      return typeNameControl.invalid && typeNameControl.touched;
    }
    return false; // o cualquier otro valor por defecto que desees
  }
  get ephitetNoValido(){
    const typeNameControl = this.uploadForm.get('ephitet');
    if (typeNameControl) {
      return typeNameControl.invalid && typeNameControl.touched;
    }
    return false; // o cualquier otro valor por defecto que desees
  }
  get prizeNoValido(){
    const typeNameControl = this.uploadForm.get('prize');
    if (typeNameControl) {
      return typeNameControl.invalid && typeNameControl.touched;
    }
    return false; // o cualquier otro valor por defecto que desees
  }
  get stockNoValido(){
    const typeNameControl = this.uploadForm.get('stock');
    if (typeNameControl) {
      return typeNameControl.invalid && typeNameControl.touched;
    }
    return false; // o cualquier otro valor por defecto que desees
  }
  nuevoObjeto(){
    this.uploadForm.reset()
    this.uploadForm.patchValue({
      _id:'',
      isPromotion:false
    })
    this.Edit=false;
    this.typeControl.reset();
    this.subTypeControl.reset();
    this.subtipos = []
    this.tipos = []
    this.addedTipe = []
    this.addedSubTipe = []
    this.selectedSubId= undefined;
  }
}
