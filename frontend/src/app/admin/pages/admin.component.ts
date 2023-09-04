import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { map, startWith, tap } from 'rxjs/operators';
import { AuthService } from 'src/app/auth/services/auth.service';
import { Category, SubType, Type } from 'src/app/models/Categories';
import { Product } from 'src/app/models/Products';
import { CategoriesService } from 'src/app/services/categories.service';
import { ProductService } from 'src/app/services/product.service';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.css']
})
export class AdminComponent implements OnInit, AfterViewInit {

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  displayedColumns: string[] = ['name', 'actions'];
  displayedColumnsProduct: string[] = ['title', 'epithet', 'prize', 'stock', 'isPromotion', 'categories', 'types', 'subtypes', 'actions'];

  clickedRows = new Set<Category>();
  dataProducts: any;
  dataCategory: any;
  dataType: any;
  dataSubType: any;
  edit = false;
  editProduct: string = '';
  bodyToEdited!: Category;
  filteredCategories!: Observable<Category[]>;
  filteredTypes!: Observable<Category[]>;
  filteredSubtipos!: Observable<Category[]>;
  parenTypesCategoris: Category[] = [];
  parenSubTypesCategoris: Category[] = [];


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

  // variable production
  allProducts: Product[] = [];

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


  productForm: FormGroup = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    ephitet: ['', [Validators.required, Validators.minLength(3)]],
    imgDirectory: [''],
    prize: [0, [Validators.required, Validators.min(0)]],
    stock: [0, [Validators.required, Validators.min(0)]],
    isPromotion: [false],
    favorite: [false],
    stars: [0],
    size: ['', [Validators.required]],
    cookTime: [''],
    category: this.fb.array([], Validators.required),
    origins: [''],
    type: this.fb.array([], Validators.required),
    subtype: this.fb.array([], Validators.required)
  });


  nuevoCategoria: FormControl = this.fb.control('');
  nuevoTipo: FormControl = this.fb.control('');
  nuevoSubtipo: FormControl = this.fb.control('');

  get usuario(){
    return this.authServ.usuario;
  }

  constructor(
    private fb: FormBuilder,
    private catSev: CategoriesService,
    private proSev: ProductService,
    private router : Router,
    private authServ:AuthService ) { }


  ngOnInit(): void {
    this.getAllCategories();
    this.getAllProducts();
    this.filteredCategories = this.nuevoCategoria.valueChanges.pipe(
      startWith(''),
      map(category =>
        typeof category === 'string' ? this._filteredCategories(category) : this.allCategories.slice()
      )
    );

  }

  ngAfterViewInit() {
  }

logout(){
this.router.navigateByUrl('/account/login');
};


  /*--------------------Productos-----------------*/
  private _filteredCategories(value: string): Category[] {
    return this.allCategories.filter(category => typeof category?.name === 'string' && category.name.toLowerCase().includes(value.toLowerCase()));
  }

  private _filteredTipos(value: string): Category[] {
    return this.parenTypesCategoris.filter(type =>
      typeof type?.name === 'string' && type.name.toLowerCase().includes(value.toLowerCase())
    );
  }

  private _filteredSubtipos(value: string): Category[] {
    return this.parenSubTypesCategoris.filter(subtipo =>
      typeof subtipo?.name === 'string' && subtipo.name.toLowerCase().includes(value.toLowerCase())
    );
  }

  get categoryArr() {
    return this.productForm.get('category') as FormArray;
  }
  get typeArr() {
    return this.productForm.get('type') as FormArray;
  }

  get subtypeArr() {
    return this.productForm.get('subtype') as FormArray;
  }

  campoEsValido(campo: string) {
    return this.productForm.controls[campo].errors
      && this.productForm.controls[campo].touched;
  }

  //obten producto
  getAllProducts() {
    this.proSev.getAll().subscribe(resp => {
      this.allProducts = resp;
      this.printProductos()
    });
  }
  newProdct() {
    this.editProduct = '';
    this.editProduct = '';
    this.productForm.reset({
      cookTime: '',
      favorite: false,
      isPromotion: false,
      origin: '',
      start: 0
    });
    this.categoryArr.clear();
    this.typeArr.clear();
    this.subtypeArr.clear();
  }

  actualizaProducto(prod: any) {
    this.editProduct = prod.id;
    console.log(this.editProduct);
    this.productForm.patchValue({
      title: prod.title,
      ephitet: prod.ephitet,
      imgDirectory: prod.imgDirectory,
      prize: prod.prize,
      stock: prod.stock,
      isPromotion: prod.isPromotion,
      favorite: prod.favorite,
      stars: prod.stars,
      size: prod.size,
      cookTime: prod.cookTime,
      origins: prod.origins,
    });

    // Limpiar los controles existentes antes de agregar nuevos
    this.categoryArr.clear();
    this.typeArr.clear();
    this.subtypeArr.clear();

    const childrenCategory: any[] = [];
    const childrenType: any[] = [];

    // Llenar la categoría y obtener los childrenType
    prod.category.forEach((cat: any) => {
      childrenCategory.push(cat.id);
      this.categoryArr.push(this.fb.group({
        id: [cat.id],
        name: [cat.name, Validators.required],
        parentNode: [cat.parentNode, Validators.required],
        childrenNodes: [cat.childrenNodes, Validators.required],
      }));
    });

    // Llenar los tipos
    childrenCategory.forEach((element: any) => {
      this.catSev.getChildOfNodo(element).subscribe((resp: any) => {
        const type = resp[Object.keys(resp)[0]];
        const array = type.filter((i: any) => prod.type.some((j: string) => j === i.name));
        array.forEach((cat: any) => {
          childrenType.push(cat.id);
          this.typeArr.push(this.fb.group({
            id: [cat.id],
            name: [cat.name, Validators.required],
            parentNode: [cat.parentNode, Validators.required],
            childrenNodes: [cat.childrenNodes, Validators.required],
          }));
        });

        // Llenar los subtipos
        childrenType.forEach((element: any) => {
          this.catSev.getChildOfNodo(element).subscribe((resp: any) => {
            const subtype = resp[Object.keys(resp)[0]];
            const subtypeArray = subtype.filter((i: any) => prod.subtype.some((j: string) => j === i.name));
            subtypeArray.forEach((cat: any) => {
              this.subtypeArr.push(this.fb.group({
                id: [cat.id],
                name: [cat.name, Validators.required],
                parentNode: [cat.parentNode, Validators.required],
                childrenNodes: [cat.childrenNodes, Validators.required],
              }));
            });
          });
        });
      });
    });
  }


  deleteProduct(element: Product) {
    const confirmDelete = window.confirm(`Estas Seguro de eliminar ${element.title}?`);

    if (confirmDelete) {
      this.proSev.deleteProduct(element.id.toString()).subscribe((resp: any) => {
        this.getAllProducts();
      });
    } else {
      return
    }
  }

  agregarCategoria() {
    if (this.nuevoCategoria.invalid) { return; }
    const newFavorito = {
      id: this.nuevoCategoria.value.id, // Genera un ID único, puedes ajustar esta lógica según tus necesidades
      name: this.nuevoCategoria.value.name,
      parentNode: this.nuevoCategoria.value.parentNode,
      childrenNodes: this.nuevoCategoria.value.childrenNodes
    };

    const categoryExists = this.categoryArr.controls.some(control => control.value.id === newFavorito.id);

    if (!categoryExists) {
      const newCategoryGroup = this.fb.group({
        id: [newFavorito.id],
        name: [newFavorito.name, Validators.required],
        parentNode: [newFavorito.parentNode, Validators.required],
        childrenNodes: [newFavorito.childrenNodes, Validators.required],
      });

      this.categoryArr.push(newCategoryGroup);

      this.catSev.getChildOfNodo(this.nuevoCategoria.value.id).subscribe((resp: any) => {
        for (const key in resp) {
          if (resp.hasOwnProperty(key)) {
            const categories = resp[key];
            this.parenTypesCategoris.push(...categories.filter((category: any) => !this.parenTypesCategoris.some(existingType => existingType.id === category.id)));
          }
        }
        this.updateFilteredTypes();
        console.log(this.parenTypesCategoris);
      });
    }

    this.nuevoCategoria.reset();
  }

  borrar(id: string) {
    const deletedChildrenIds = this.eliminarHijosRelacionados(id);

    this.categoryArr.controls.forEach((control, index) => {
      if (control.value.id === id || deletedChildrenIds.includes(control.value.id)) {
        this.categoryArr.removeAt(index);
      }
    });

    this.typeArr.controls = this.typeArr.controls.filter(control => {
      return !deletedChildrenIds.includes(control.value.id);
    });

    this.subtypeArr.controls = this.subtypeArr.controls.filter(control => {
      return !deletedChildrenIds.includes(control.value.id) && !deletedChildrenIds.includes(control.value.parentNode);
    });

    this.updateFilteredTypes();
    this.updateFilteredSubtypes();
  }
  guardar() {
    const prod = this.productForm.value;
    const { category, subtype, type } = prod;

    if (category.length == 0) {
      return;
    }
    if (this.editProduct === '') {
      const objGuardar = {
        ...prod,
        category: category.map((c: any) => c.id),
        type: (type != null) ? type.map((c: any) => c.name) : [],
        subType: (subtype != null) ? subtype.map((c: any) => c.name) : [],
        cookTime: '',
        favorite: false,
        isPromotion: (prod.isPromotion == null) ? false : prod.isPromotion,
        origins: '',
        stars: 0
      }
      delete objGuardar.subtype;
      this.proSev.postProduct(objGuardar).subscribe(resp => {
        this.getAllProducts();
      });
    } else {
      const objGuardar = {
        ...prod,
        id: this.editProduct,
        category: category.map((c: any) => c.id),
        type: (type != null) ? type.map((c: any) => c.name) : [],
        subType: (subtype != null) ? subtype.map((c: any) => c.name) : [],
        cookTime: '',
        favorite: false,
        isPromotion: (prod.isPromotion == null) ? false : prod.isPromotion,
        origin: '',
        start: 0
      }
      delete objGuardar.subtype;
      this.proSev.putProduct(objGuardar).subscribe(resp => {
        this.getAllProducts();
      });
    }
    this.editProduct = '';
    this.productForm.reset();
    this.categoryArr.clear();
    this.typeArr.clear();
    this.subtypeArr.clear();

  }

  agregarTipo() {
    if (this.nuevoTipo.invalid) {
      return;
    }
    console.log(this.nuevoTipo.value.parentNode);
    const newType = {
      id: this.nuevoTipo.value.id,
      name: this.nuevoTipo.value.name,
      parentNode: this.nuevoTipo.value.parentNode,
      childrenNodes: this.nuevoTipo.value.childrenNodes
    };

    // Verifica si el tipo ya existe en el FormArray antes de agregarlo
    const typeExists = this.typeArr.controls.some(control => control.value.id === newType.id);

    if (!typeExists) {
      const newTypeGroup = this.fb.group({
        id: [newType.id],
        name: [newType.name, Validators.required],
        parentNode: [newType.parentNode],
        childrenNodes: [newType.childrenNodes, Validators.required],
      });

      this.typeArr.push(newTypeGroup);

      this.catSev.getChildOfNodo(this.nuevoTipo.value.id).subscribe((resp: any) => {
        for (const key in resp) {
          if (resp.hasOwnProperty(key)) {
            const subtipos = resp[key];
            this.parenSubTypesCategoris.push(...subtipos.filter((subtipo: any) => !this.parenSubTypesCategoris.some(existingSubtype => existingSubtype.id === subtipo.id)));
          }
        }
        this.updateFilteredSubtypes();
        console.log(this.parenSubTypesCategoris);
      });
    }
    this.nuevoTipo.reset();
  }

  borrarTipo(id: string) {
    const deletedChildrenIds = this.eliminarHijosRelacionados(id);

    this.typeArr.controls.forEach((control, index) => {
      if (control.value.id === id) {
        this.typeArr.removeAt(index);
      }
    });

    this.parenSubTypesCategoris = this.parenSubTypesCategoris.filter(type => type.id !== id);

    this.filteredTypes = this.nuevoTipo.valueChanges.pipe(
      startWith(''),
      map(category =>
        typeof category === 'string' ? this._filteredTipos(category) : this.parenTypesCategoris.slice()
      )
    );

    this.updateFilteredTypes();
  }

  agregarSubtipo() {
    if (this.nuevoSubtipo.invalid) {
      return;
    }

    const newSubtipo = {
      id: this.nuevoSubtipo.value.id,
      name: this.nuevoSubtipo.value.name,
      parentNode: this.nuevoSubtipo.value.parentNode,
      childrenNodes: this.nuevoSubtipo.value.childrenNodes
    };

    // Verifica si el subtipo ya existe en el FormArray antes de agregarlo
    const subtipoExists = this.subtypeArr.controls.some(control => control.value.id === newSubtipo.id);

    if (!subtipoExists) {
      this.subtypeArr.push(this.fb.group({
        id: [newSubtipo.id],
        name: [newSubtipo.name, Validators.required],
        parentNode: [newSubtipo.parentNode],
        childrenNodes: [newSubtipo.childrenNodes, Validators.required],
      }));
    }

    this.nuevoSubtipo.reset();
  }

  borrarSubtipo(id: string) {
    this.subtypeArr.controls.forEach((control, index) => {
      if (control.value.id === id) {
        this.subtypeArr.removeAt(index);
      }
    });
    this.updateFilteredSubtypes();
  }


  private eliminarHijosRelacionados(id: string): string[] {
    const childrenIdsToDelete: string[] = [];

    // Buscar el elemento con el ID proporcionado
    const categoryToDelete = this.categoryArr.controls.find(control => control.value.id === id);
    const typeToDelete = this.typeArr.controls.find(control => control.value.id === id);
    const subtypeToDelete = this.subtypeArr.controls.find(control => control.value.id === id);

    // Obtener los IDs de los hijos relacionados
    if (categoryToDelete) {
      childrenIdsToDelete.push(...categoryToDelete.value.childrenNodes);
    }
    if (typeToDelete) {
      childrenIdsToDelete.push(...typeToDelete.value.childrenNodes);
    }
    if (subtypeToDelete) {
      childrenIdsToDelete.push(...subtypeToDelete.value.childrenNodes);
    }

    this.categoryArr.controls = this.categoryArr.controls.filter(control => {
      return !childrenIdsToDelete.includes(control.value.id);
    });

    this.typeArr.controls = this.typeArr.controls.filter(control => {
      return !childrenIdsToDelete.includes(control.value.id);
    });

    this.subtypeArr.controls = this.subtypeArr.controls.filter(control => {
      return !childrenIdsToDelete.includes(control.value.id);
    });
    return childrenIdsToDelete;
  }

  private updateFilteredTypes() {
    this.filteredTypes = this.nuevoTipo.valueChanges.pipe(
      startWith(''),
      map(category => {
        const selectedCategories = this.categoryArr.controls.map(control => control.value.id);
        return this.parenTypesCategoris.filter(type =>
          selectedCategories.includes(type.parentNode) && (typeof category !== 'string' || type.name.toLowerCase().includes(category.toLowerCase()))
        );
      })
    );
  }

  // Dentro de updateFilteredSubtypes()
  private updateFilteredSubtypes() {
    this.filteredSubtipos = this.nuevoSubtipo.valueChanges.pipe(
      startWith(''),
      map(category => {
        const selectedTypes = this.typeArr.controls.map(control => control.value.id);
        return this.parenSubTypesCategoris.filter(subtype =>
          selectedTypes.includes(subtype.parentNode) && (typeof category !== 'string' || subtype.name.toLowerCase().includes(category.toLowerCase()))
        );
      })
    );
  }
  /*-------------------Category-----------------*/

  getAllCategories() {
    this.catSev.getAllCategories().subscribe(resp => {
      const data = resp;
      this.allCategories = data.filter(c => c.name !== 'parent');
      this.printCategories();
    });
  }

  guardarCategories() {
    if (this.categoryForm.invalid) {
      this.categoryForm.markAllAsTouched();
      return;
    }

    const tipoValue = this.categoryForm.controls.tipo.value;
    const titleValue = this.categoryForm.controls.title.value;

    if (tipoValue === null && !this.edit) {
      this.catSev.addCategories(this.categoryForm.value).subscribe(resp => {
        this.getAllCategories();
      });
    } else if (tipoValue === 'tipo') {
      this.catSev.addType(this.categoryForm.value).subscribe(resp => {
        let idSelected = (this.categorySelected?.id != undefined) ? this.categorySelected?.id : '';
        this.getAllTypeOfCategory(idSelected, 'category');
        this.selectedRow = null;
      });
    } else if (tipoValue === 'subtipo') {
      this.catSev.addSubtype(this.categoryForm.value).subscribe(resp => {
        let idSelected = (this.typeSelected?.id != undefined) ? this.typeSelected?.id : '';
        this.getAllTypeOfCategory(idSelected, 'type');
        this.selectedRow = null;
        this.selectedRow2 = null;
      });
    }

    if (this.edit) {
      const idParent = (this.bodyToEdited?.parentNode !== undefined) ? this.bodyToEdited.parentNode : '';
      const tipo = this.categoryForm.value.tipo;
      const updatedCategory: Category = { ...this.bodyToEdited, name: titleValue };
      this.catSev.updateCategory(updatedCategory).subscribe(resp => {
        if (tipo === 'category') {
          this.getAllCategories();
        } else if (tipo === 'type') {
          this.getAllTypeOfCategory(idParent, 'category');
          this.selectedRow = null;
        } else if (tipo === 'subtipo') {
          this.getAllTypeOfCategory(idParent, 'type');
          this.selectedRow = null;
          this.selectedRow2 = null;
        }
      });

      this.edit = false;
    }

    this.categoryForm.reset();
  }

  categoryEsValid(campo: string) {
    return this.categoryForm.controls[campo].errors && this.categoryForm.controls[campo].touched;
  }

  onFirstLevelChange(value: Category) {
    this.categorySelected = value;
    this.edit = false;
    this.typeSelected = null;
    this.categoryForm.reset({
      tipo: 'tipo',
      id: value.id,
      title: ""
    });
    this.getAllTypeOfCategory(this.categorySelected.id, 'category');
    this.selectedRow = value;
  }

  onSecondLevelChange(value: Type) {
    this.typeSelected = value;
    this.edit = false;
    this.categoryForm.reset({
      tipo: 'subtipo',
      id: value.id,
      title: ""
    });
    this.getAllTypeOfCategory(this.typeSelected.id, 'type');
    this.selectedRow2 = value;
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
      (tipo == 'category') ? this.printTypes() : this.printSubtype();
    })
  }

  // impresion tablas

  printProductos() {
    console.log(this.allProducts)
    this.dataProducts = new MatTableDataSource<Product>(this.allProducts);
    this.dataProducts.paginator = this.paginator;
    this.dataProducts.sort = this.sort;
  }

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
  deleteNode(id: string, tipo: string, event: Event) {
    const confirmDelete = window.confirm(`Seguro que quieres eliminar...`);

    if (confirmDelete) {
      if (tipo == 'category') {
        console.log(tipo);
        this.catSev.deleteNodo(id).subscribe((resp: any) => {
          this.getAllCategories();
          this.categorySelected = null;
          this.typeSelected = null;
          this.subTypeSelected = null;
        });
      }
      else if (tipo == 'type') {
        console.log(tipo);
        let idSelected = (this.categorySelected?.id != undefined) ? this.categorySelected?.id : '';
        this.catSev.deleteNodo(id).subscribe((resp: any) => {
          this.getAllTypeOfCategory(idSelected, 'category'),
            this.selectedRow = null
          this.categorySelected = null;
          this.typeSelected = null;
          this.subTypeSelected = null;
        });
      }
      else if (tipo == 'subType') {
        console.log(tipo);
        let idSelected = (this.typeSelected?.id != undefined) ? this.typeSelected?.id : '';
        this.catSev.deleteNodo(id).subscribe((resp: any) => {
          this.getAllTypeOfCategory(idSelected, 'type')
          this.selectedRow = null;
          this.selectedRow2 = null;
          this.categorySelected = null;
          this.typeSelected = null;
          this.subTypeSelected = null;
        });
      }
    } else {
      return
    }

    this.categoryForm.reset();
  }

  actualizaNodo(element: any, tipo: string, event: Event) {
    event.stopPropagation();
    this.edit = true
    this.bodyToEdited = element;
    this.categoryForm.reset({
      tipo: tipo,
      title: element.name,
    })
  }

  addNew() {
    this.categorySelected = null;
    this.typeSelected = null;
    this.subTypeSelected = null;
    this.selectedRow = null;
    this.selectedRow2 = null;
  }

}
