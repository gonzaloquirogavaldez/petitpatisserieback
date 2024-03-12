import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css', './login.component.css','./login.component.css']
})
export class LoginComponent implements OnInit {
  @ViewChild('commentNgForm') commentNgForm!: NgForm;

  public showPassword: boolean = false;

  myForm:FormGroup=this.fb.group({
    email:['',[Validators.required,Validators.pattern('^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$')]],
    password:['',[Validators.required,Validators.minLength(6)]],
  })

  constructor(private fb:FormBuilder, private router:Router, private authServ:AuthService,private cd: ChangeDetectorRef) { }

  ngOnInit(): void {
  }

  public togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  login(){
    if (this.myForm.invalid) {
      return Object.values(this.myForm.controls).forEach(control => {
        control.markAsTouched();
      });
    }
    const {email, password} = this.myForm.value;
    this.authServ.login(email,password).subscribe(resp=>{
      if (resp.ok === true) {
        const isAuthenticated = resp.rol === true;

        if (isAuthenticated) {
          this.router.navigateByUrl('/admin');
        } else {
          this.router.navigateByUrl('/');
        }
      }else{
        alert("Invalid Credentials")
      }
    })
    this.commentNgForm.resetForm();
  }

  get emailNoValido() {
    const nameControl = this.myForm.get('email');
    if (nameControl) {
      return nameControl.invalid && nameControl.touched;
    }
    return false; // o cualquier otro valor por defecto que desees
  }

  get passNoValido() {
    const nameControl = this.myForm.get('password');
    if (nameControl) {
      return nameControl.invalid && nameControl.touched;
    }
    return false; // o cualquier otro valor por defecto que desees
  }

}
