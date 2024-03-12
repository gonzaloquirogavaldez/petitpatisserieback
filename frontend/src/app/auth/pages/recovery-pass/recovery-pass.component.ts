import { isPlatformBrowser } from '@angular/common';
import { Component, Inject, OnInit, PLATFORM_ID, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-recovery-pass',
  templateUrl: './recovery-pass.component.html',
  styleUrls: ['./recovery-pass.component.css','./recovery-pass-A.component.css','./recovery-pass-B.component.css']
})
export class RecoveryPassComponent implements OnInit {

  @ViewChild('commentNgForm') commentNgForm!: NgForm;
  idusu: string | undefined;
  token: string | undefined;
  usuario: any;
  public showPassword: boolean = false;

  myForm: FormGroup = this.fb.group({
    password: ['', [Validators.required, Validators.minLength(6)]],
    password2: ['', [Validators.required, Validators.minLength(6)]],
  });

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    @Inject(PLATFORM_ID) private platformId: Object,
    private authServ: AuthService
  ) { }

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.route.params.subscribe(params => {
        const encodedData = params['idusu'];
        if (encodedData) {
          try {
            const decodedData = atob(encodedData);
            const data = JSON.parse(decodedData);
            this.idusu = data?.id;
            this.token = data?.token;
            if (this.token) {
              localStorage.setItem('token', this.token)
              this.authServ.validarToken().subscribe(resp => {
                if (!resp) {
                  this.router.navigateByUrl('/account/login');
                }
              })
            }
          } catch (error) {
            this.router.navigateByUrl('/account/login');
          }
        }
      });
    }
  }

  restorePass() {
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
    let partes:any = this.idusu?.split('&');
    const password = this.myForm.value

    this.authServ.putUser({...password,id:partes[0]}).subscribe(data=>{
      this.router.navigateByUrl('/account/login');
      localStorage.removeItem('token');
    },(error:any) => {

    })
    this.commentNgForm.resetForm();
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
  public togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }
}
