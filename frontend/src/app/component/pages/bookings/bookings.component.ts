import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, NgForm, Validators } from '@angular/forms';
import { EmailsService } from 'src/app/services/emails.service';

@Component({
  selector: 'app-bookings',
  templateUrl: './bookings.component.html',
  styleUrls: ['./bookings.component.css','./bookings-A.component.css','./bookings-B.component.css']
})
export class BookingsComponent implements OnInit {

  horas: string[] = [];
  fechaSeleccionada: string = '';
  @ViewChild('commentNgForm') commentNgForm!: NgForm;
  myForm = this.fb.group({
    nombreApellido: ['', Validators.required],
    correo: ['', [Validators.required, Validators.email, Validators.pattern('^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$')]],
    diaSeleccionado: ['', Validators.required],
    cantidadComensales: [0, [Validators.required, Validators.min(1)]],
    dni: ['', [Validators.required, Validators.pattern('^[0-9]{7,8}$')]],
    telefono: ['', [Validators.required, Validators.pattern('^[0-9]{9,10}$')]],
    horaSeleccionada: ['', Validators.required],
    lugarSeleccionado: ['', Validators.required],
    visitaEspecifica: ['No'],
    visitaNinos: ['No'],
    esFestejo: ['No'],
    edadNinos: ['', Validators.pattern('^[0-9]*$')],
    motivo: ['']
  });

  constructor(private fb: FormBuilder, private emailServ: EmailsService) { }

  ngOnInit(): void {
    this.generateHours();
  }

  decreaseQuantity() {
    const currentQuantity = this.myForm.get('cantidadComensales')?.value;
    if (currentQuantity !== null && currentQuantity !== undefined && currentQuantity > 0) {
      this.myForm.patchValue({
        cantidadComensales: currentQuantity - 1
      });
    }
  }

  increaseQuantity() {
    const currentQuantity = this.myForm.get('cantidadComensales')?.value;
    if (currentQuantity !== null && currentQuantity !== undefined) {
      this.myForm.patchValue({
        cantidadComensales: currentQuantity + 1
      });
    }
  }

  enviando = false;
  mensajeReserva = '';

  reservar() {
    if (this.enviando) return;
    this.mensajeReserva = '';
    if (this.myForm.invalid) {
      return Object.values(this.myForm.controls).forEach(control => {
        control.markAsTouched();
      });
    }
    this.enviando = true;
    const datos = this.myForm.value;
    const fecha = datos.diaSeleccionado;
    const diaSeleccionado = [fecha.getFullYear(), fecha.getMonth() + 1, fecha.getDate()]
      .map(n => String(n).padStart(2, '0')).join('-');
    this.emailServ.booking({ ...datos, diaSeleccionado }).subscribe(() => {
      this.enviando = false;
      this.mensajeReserva = 'Solicitud enviada. La reserva queda pendiente de confirmación.';
      this.commentNgForm.resetForm();
      this.newFor()
    }, (error: any) => {
      this.enviando = false;
      this.mensajeReserva = error.status === 400
        ? 'Revisá los datos de la reserva e intent? de nuevo.'
        : 'No pudimos verificar el envío. Intentá más tarde o contactanos.';
    });
  }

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
  get diaSeleccionadoNovalido() {
    const nameControl = this.myForm.get('diaSeleccionado');
    if (nameControl) {
      return nameControl.invalid && nameControl.touched;
    }
    return false; // o cualquier otro valor por defecto que desees

  }
  get cantidadComensalesNovalido() {
    const nameControl = this.myForm.get('cantidadComensales');
    if (nameControl) {
      return nameControl.invalid && nameControl.touched;
    }
    return false; // o cualquier otro valor por defecto que desees

  }
  get dniNovalido() {
    const nameControl = this.myForm.get('dni');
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
  get horaSeleccionadaNovalido() {
    const nameControl = this.myForm.get('horaSeleccionada');
    if (nameControl) {
      return nameControl.invalid && nameControl.touched;
    }
    return false; // o cualquier otro valor por defecto que desees

  }
  get lugarSeleccionadoNovalido() {
    const nameControl = this.myForm.get('lugarSeleccionado');
    if (nameControl) {
      return nameControl.invalid && nameControl.touched;
    }
    return false; // o cualquier otro valor por defecto que desees

  }
  get edadNinosNovalido() {
    const nameControl = this.myForm.get('edadNinos');
    if (nameControl) {
      return nameControl.invalid && nameControl.touched;
    }
    return false; // o cualquier otro valor por defecto que desees

  }

  newFor(){
    this.myForm.patchValue({
      nombreApellido: '',
      correo: '',
      diaSeleccionado: '',
      cantidadComensales: 0,
      dni: '',
      telefono: '',
      horaSeleccionada: '',
      lugarSeleccionado: '',
      visitaEspecifica: 'No',
      visitaNinos: 'No',
      esFestejo: 'No',
      edadNinos: '',
      motivo: '',
    });
  }
}
