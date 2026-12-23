import { EmailsService } from 'src/app/services/emails.service';
import { Component, ElementRef, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
import { MatTabChangeEvent } from '@angular/material/tabs';
import {Router } from '@angular/router';
import { Map, tileLayer, marker, icon, Marker } from 'leaflet'
import { Subscription } from 'rxjs';
import { AuthService } from 'src/app/auth/services/auth.service';
import { Cart } from 'src/app/data/Cart';
import { CartService } from 'src/app/services/cart.service';
import { MapService } from 'src/app/services/map.service';

@Component({
  selector: 'app-consumption',
  templateUrl: './consumption.component.html',
  styleUrls: ['./consumption.component.css','./consumption-A.component.css','./consumption-B.component.css','./consumption-C.component.css','./consumption-D.component.css']
})
export class ConsumptionComponent implements OnInit, AfterViewInit {
  tabIndex: number = 0; // Índice inicial del tab
  tabActivo: string = 'Datos'; // Esta propiedad almacenará el nombre del tab activo
  imagenesTabs: Record<string, string> = {
    'Datos': 'account_circle',
    'Entrega': 'shopping_cart',
    'Pagar': 'attach_money',
    'Confirmar': 'check_circle_outline',
  };

  iconoTexto(tab: string): string {
    const iconos: Record<string, string> = {
      Datos: '●',
      Entrega: '▣',
      Pagar: '$',
      Confirmar: '✓'
    };
    return iconos[tab] || '•';
  }

  @ViewChild('commentNgForm') commentNgForm!: NgForm;
  @ViewChild('map') mapElement!: ElementRef;

  map!: Map;
  marker!: Marker;
  horas: string[] = [];
  fechaSeleccionada: string = '';
  center: any = [-32.8906681, -68.8403352];
  ubi: any;
  cart!: Cart;
  resolved: boolean = false;
  authSubscription!: Subscription;
  dataUser: any;
  form1Changed: boolean = false;
  form2Changed: boolean = false;
  form3Changed: boolean = false;
  form4Changed: boolean = true;
  isVisible: boolean = false;
  isVisiblePay: boolean = false;

  myForm = this.fb.group({
    nombreApellido: ['', Validators.required],
    correo: ['', [Validators.required, Validators.email, Validators.pattern('^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$')]],
    piso: [''],
    telefono: ['', [Validators.required, Validators.pattern('^[0-9]{9,10}$')]],
    direccion: ['', [Validators.required]],
    departamento: ['', [Validators.required]],
    comentario: ['', [Validators.minLength(3), Validators.maxLength(200)]]
  });

  myForm2 = this.fb.group({
    diaSeleccionado: ['', Validators.required],
    horaSeleccionada: ['', Validators.required],
    tipoEnvio: ['', Validators.required],
    direccion2: ['', [Validators.required]],
  });

  myForm3 = this.fb.group({
    tipoPago: ['', Validators.required],
  });

  constructor(private fb: FormBuilder, private authServ: AuthService, private mapServ: MapService, private router: Router, private cartServervice: CartService, private emailServ: EmailsService) {
    this.cartServervice.getCartObsetvable().subscribe((cart) => {
      this.cart = cart;
      if (this.cart.items.length == 0) {
          this.backPage();
      }
    })
  }

  ngOnInit(): void {
    this.generateHours();
    // Suscribirse a los cambios en los formularios
    this.myForm.valueChanges.subscribe(() => {
      this.form1Changed = false;
      this.form2Changed = true;
      this.form3Changed = true;
      this.form4Changed = true;
    });

    this.myForm2.valueChanges.subscribe(() => {
      this.form1Changed = true;
      this.form2Changed = false;
      this.form3Changed = true;
      this.form4Changed = true;
    });

    this.myForm3.valueChanges.subscribe(() => {
      this.form1Changed = true;
      this.form2Changed = true;
      this.form3Changed = false;
      this.form4Changed = true;
    });
  }

  /* rutas  navegacion*/
  backPage() {
    this.router.navigateByUrl('/');
  }
  continuar() {
    // Asegurarse de no exceder el último tab
    if (this.tabIndex < 3) {
      this.tabIndex += 1; // Cambia al siguiente tab
    }
  }
  isActiveTab(index: number): boolean {
    return index === this.tabIndex;
  }
  onTabChange(event: MatTabChangeEvent): void {
    this.tabActivo = event.tab.textLabel || '';
    if (event.index === 1) {
      setTimeout(() => {
        this.map.invalidateSize();
      }, 0);
    }
  }
  habilitarIndices() {
    this.form1Changed = false;
    this.form2Changed = false;
    this.form3Changed = false;
  }


  /* maps*/
  ngAfterViewInit(): void {
    this.map = new Map(this.mapElement.nativeElement).setView(this.center, 15);
    this.inicializarMapa();
    // Obtiene la ubicación actual del usuario
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const userLocation = [position.coords.latitude, position.coords.longitude];
        this.actualizarMarcador(userLocation);
      },
      () => {
        // En caso de error o si la geolocalización no está habilitada, establece una ubicación predeterminada
        const defaultLocation = [-32.8833, -68.8167];
        this.actualizarMarcador(defaultLocation);
      }
    );

  }
  inicializarMapa() {
    // Añade el mapa base de OpenStreetMap
    tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 25,
    }).addTo(this.map);

    this.marker = marker(this.center, {
      draggable: true,
      icon: icon({
        iconUrl: 'assets/img/sources/marker-icon.png', // Ruta correcta del ícono
        iconSize: [41, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34],
        shadowSize: [41, 41]
      })
    }).addTo(this.map);

    // Obtiene la ubicación actual y mueve el marcador
    this.obtenerUbicacionActual();

    // Maneja el evento de arrastre del marcador
    this.marker.on('dragend', (event: any) => {
      const newPosition = this.marker.getLatLng();
      ////console.log('Nuevas coordenadas:', newPosition.lat, newPosition.lng);
      this.mapServ.location([newPosition.lat, newPosition.lng]).subscribe((u: any) => {
        const address = u.address
        this.ubi = (address) ? address : { nombre: u.display_name, prev: u.name }
        ////console.log(this.ubi)
        const number = (this.ubi.house_number) ? this.ubi.house_number : '';
        const city = (this.ubi.city) ? this.ubi.city : this.ubi.state_district;
        this.myForm2.patchValue({
          direccion2: `${this.ubi.road} ${number}, ${city}, ${this.ubi.state}`
        })
      })
    });
  }
  obtenerUbicacionActual() {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const latLng: any = [position.coords.latitude, position.coords.longitude];
          this.marker.setLatLng(latLng);
          this.map.setView(latLng, this.map.getZoom());
        },
        (error) => {
          console.error('Error al obtener la ubicación actual:', error);
        }
      );
    } else {
      console.error('Geolocalización no compatible en este navegador.');
    }
  }
  actualizarMarcador(location: any,) {
    if (this.map) {
      // Mueve el marcador a la nueva ubicación
      this.marker.setLatLng(location);
      // Centra el mapa en la nueva ubicación
      this.map.setView(location, 15);
    }
  }


  /*Validacion Forms*/
  reservar() {
    if (this.myForm.invalid) {
      return Object.values(this.myForm.controls).forEach(control => {
        control.markAsTouched();
      });
    }
    this.habilitarIndices()
    this.tabIndex += 1;
    (this.dataUser) ? this.dataUser = { ...this.dataUser, ...this.myForm.value } : this.dataUser = this.myForm.value
  }
  reservar2() {
    if (this.myForm2.invalid) {
      return Object.values(this.myForm2.controls).forEach(control => {
        control.markAsTouched();
      });
    }
    this.habilitarIndices()
    this.tabIndex += 1;
    (this.dataUser) ? this.dataUser = { ...this.dataUser, ...this.myForm2.value } : this.dataUser = this.myForm2.value
  }
  async reservar3() {
    //console.log(this.cart)
    if (this.myForm3.invalid) {
      Object.values(this.myForm3.controls).forEach(control => {
        control.markAsTouched();
      });
      return;
    }
    this.habilitarIndices();
    (this.dataUser) ? this.dataUser = { ...this.dataUser, ...this.myForm3.value } : this.dataUser = this.myForm3.value
    let resp = this.verificarPropiedades(this.dataUser);
    if (resp) {
      const { tipoPago } = this.dataUser;
      const pay: any = {
        cbu: async () => {
          try {
            const resp = await this.emailServ.payEmail({ ...this.dataUser, order: this.cart }).toPromise();
            let msg = resp.msg;
            localStorage.removeItem('Cart');
            return msg;
          } catch (error) {
            return error;
          }
        },
        efectivo: async () => {
          try {
            const resp = await this.emailServ.payEmail({ ...this.dataUser, order: this.cart }).toPromise();
            let msg = resp.msg;
            localStorage.removeItem('Cart');
            return msg;
          } catch (error) {
            console.error(error);
            return error;
          }
        },
        'mercado-pago': async () => {
          try {
            const res: any = await this.cartServervice.payCard({...this.cart, user : this.dataUser}).toPromise();
            localStorage.removeItem('Cart');
            window.location.href = res.redirectUrl;
            return 'mp';
          } catch (error) {
            console.error(error);
            return 'error';
          }
        },
      };
      const defaultPay = false;
      const payMethod: any = pay[tipoPago] || defaultPay;
      await payMethod();
    this.tabIndex += 1;
    }

    Object.values(this.myForm.controls).forEach(control => {
      control.markAsTouched();
    });
    Object.values(this.myForm2.controls).forEach(control => {
      control.markAsTouched();
    });
    Object.values(this.myForm3.controls).forEach(control => {
      control.markAsTouched();
    });
    return
  }


  verificarPropiedades(objeto: any) {
    const propiedadesObligatorias = [
      'comentario',
      'correo',
      'departamento',
      'diaSeleccionado',
      'direccion',
      'direccion2',
      'horaSeleccionada',
      'nombreApellido',
      'piso',
      'telefono',
      'tipoEnvio',
      'tipoPago',
    ]
    return propiedadesObligatorias.every(propiedad => objeto.hasOwnProperty(propiedad));
  }

  buscar(event: Event): void {
    event.preventDefault(); // Evita que el formulario se envíe al presionar "Enter"

    // Aquí coloca tu lógica de búsqueda
    if (this.myForm2 !== null && this.myForm2 instanceof FormGroup) {
      // Ahora puedes acceder a las propiedades de myForm2 con seguridad
      const direccion2Valor = this.myForm2.get('direccion2')?.value;

      this.mapServ.getPlace(direccion2Valor).subscribe(data => {
        const [dire] = data;
        const location = (dire != undefined) ? [dire.lat, dire.lon] : "no se encuentra ,a ubicacion"
        this.actualizarMarcador(location);
      })
    } else {
      // Maneja el caso en que myForm2 es null
      console.error('Error: myForm2 es null');
    }
    // Realiza la búsqueda con la dirección2Valor
  }

  /*manejos de horas y fechas*/
  generateHours() {
    for (let i = 8; i <= 21; i++) {
      const hour = `${i.toString().padStart(2, '0')}:00`;
      this.horas.push(hour);
    }
  }
  filtroFecha: (date: Date | null) => boolean = (date: Date | null) => {
    if (!date) {
      return false; // No permitir fechas nulas
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return date >= today;
  };

  /* Metodo Pago*/
  createOrden() {
    this.cartServervice.payCard(this.cart).subscribe(res => {
      localStorage.removeItem('Cart');
      window.open(res.redirectUrl.init_point)
    })
  }

  openSnackBar() {
    this.isVisible = true;
  }

  openSnackBar2() {
    this.isVisiblePay = true;
  }

  close() {
    this.isVisible = false;
    this.isVisiblePay = false;
  }

  /*Validaciones Input*/
  get nombreApellidoNovalido() {
    const nameControl = this.myForm.get('nombreApellido');
    if (nameControl) {
      return nameControl.invalid && nameControl.touched;
    }
    return false; // o cualquier otro valor por defecto que desees

  }
  get correoNovalido() {
    const nameControl = this.myForm.get('correo');
    if (nameControl) {
      return nameControl.invalid && nameControl.touched;
    }
    return false; // o cualquier otro valor por defecto que desees

  }
  get telefonoNovalido() {
    const nameControl = this.myForm.get('telefono');
    if (nameControl) {
      return nameControl.invalid && nameControl.touched;
    }
    return false; // o cualquier otro valor por defecto que desees

  }
  get direccionNovalido() {
    const nameControl = this.myForm.get('direccion');
    if (nameControl) {
      return nameControl.invalid && nameControl.touched;
    }
    return false; // o cualquier otro valor por defecto que desees

  }
  get direccionDepartamento() {
    const nameControl = this.myForm.get('departamento');
    if (nameControl) {
      return nameControl.invalid && nameControl.touched;
    }
    return false; // o cualquier otro valor por defecto que desees
  }
  get diaSeleccionadoNovalido() {
    const nameControl = this.myForm2.get('diaSeleccionado');
    if (nameControl) {
      return nameControl.invalid && nameControl.touched;
    }
    return false; // o cualquier otro valor por defecto que desees

  }
  get horaSeleccionadaNovalido() {
    const nameControl = this.myForm2.get('horaSeleccionada');
    if (nameControl) {
      return nameControl.invalid && nameControl.touched;
    }
    return false; // o cualquier otro valor por defecto que desees

  }
  get envioSeleccionadoNovalido() {
    const nameControl = this.myForm2.get('tipoEnvio');
    if (nameControl) {
      return nameControl.invalid && nameControl.touched;
    }
    return false; // o cualquier otro valor por defecto que desees
  }
  get direccion2Novalido() {
    const nameControl = this.myForm2.get('direccion2');
    if (nameControl) {
      return nameControl.invalid && nameControl.touched;
    }
    return false; // o cualquier otro valor por defecto que desees

  }
  get tipoPagoNovalido() {
    const nameControl = this.myForm3.get('tipoPago');
    if (nameControl) {
      return nameControl.invalid && nameControl.touched;
    }
    return false; // o cualquier otro valor por defecto que desees
  }

}
