import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css','./register-A.component.css','./register-B.component.css']
})
export class RegisterComponent implements OnInit {
  @ViewChild('commentNgForm') commentNgForm!: NgForm;
  public showPassword: boolean = false;

  myForm: FormGroup = this.fb.group({
    name: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.pattern('^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$')]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    password2: ['', [Validators.required, Validators.minLength(6)]],
  })

  constructor(private fb: FormBuilder, private router: Router, private authServ: AuthService) { }

  ngOnInit(): void {
  }

  public togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  register() {
    if (this.myForm.invalid) {
      return Object.values(this.myForm.controls).forEach(control => {
        control.markAsTouched();
      });
    }

    // Check if passwords match
    const pass = this.myForm.get('password')?.value;
    const pass2 = this.myForm.get('password2')?.value;

    if (pass !== pass2) {
      this.myForm.get('password2')?.setErrors({ notEqual: true });
      return;
    }
    const { name, email, password } = this.myForm.value;

    this.authServ.register({ name, email, password }).subscribe(res => {
      this.router.navigateByUrl('/account/login');
      this.myForm.reset();
      this.commentNgForm.resetForm();
    }, (error: any) => {
      //console.log(error);
    });
  }

  get nameNoValido() {
    const nameControl = this.myForm.get('name');
    if (nameControl) {
      return nameControl.invalid && nameControl.touched;
    }
    return false; // o cualquier otro valor por defecto que desees

  }
  get emailNoValido() {
    const nameControl = this.myForm.get('email');
    if (nameControl) {
      return nameControl.invalid && nameControl.touched;
    }
    return false; // o cualquier otro valor por defecto que desees

  }
  get passwordValido() {
    const nameControl = this.myForm.get('password');
    if (nameControl) {
      return nameControl.invalid && nameControl.touched;
    }
    return false; // o cualquier otro valor por defecto que desees

  }
  get password2NoValido() {
    const nameControl = this.myForm.get('password');
    if (nameControl) {
      return nameControl.invalid && nameControl.touched;
    }
    return false; // o cualquier otro valor por defecto que desees

  }
}
