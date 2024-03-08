import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, NgForm, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { EmailsService } from 'src/app/services/emails.service';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent implements OnInit {
  @ViewChild('commentNgForm') commentNgForm!: NgForm;

  myForm = this.fb.group({
    nombreApellido: ['', Validators.required],
    correo: ['', [Validators.required, Validators.email, Validators.pattern('^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$')]],
    telefono: ['', [Validators.required, Validators.pattern('^[0-9]{9,10}$')]],
    mensaje: ['', [Validators.minLength(3),Validators.maxLength(200)]]
  });

  constructor(private fb: FormBuilder, private emailServ: EmailsService) { }

  ngOnInit(): void {
  }
  contacto() {
    if (this.myForm.invalid) {
      return Object.values(this.myForm.controls).forEach(control => {
        control.markAsTouched();
      });
    }
    this.emailServ.contact(this.myForm.value).subscribe(res => {
      this.commentNgForm.resetForm();
    }, (error: any) => {
      console.log(error);
    });
  }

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
  get telefonoNovalido() {
    const nameControl = this.myForm.get('telefono');
    if (nameControl) {
      return nameControl.invalid && nameControl.touched;
    }
    return false; // o cualquier otro valor por defecto que desees

  }
  get mensajeNovalido() {
    const nameControl = this.myForm.get('mensaje');
    if (nameControl) {
      return nameControl.invalid && nameControl.touched;
    }
    return false; // o cualquier otro valor por defecto que desees

  }
}
