import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-main',
  templateUrl: './main.component.html',
  styleUrls: ['./main.component.css']
})
export class MainComponent implements OnInit {
  @ViewChild('commentNgForm') commentNgForm!: NgForm;

  idusu!: string;
  myForm:FormGroup=this.fb.group({
    email:['',[Validators.required,Validators.pattern('^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$')]],
  })

  constructor(private fb:FormBuilder, private router:Router, private authServ: AuthService) { }
  ngOnInit(): void {
  }

  restorePass(){
    if (this.myForm.invalid) {
      return Object.values(this.myForm.controls).forEach(control => {
        control.markAsTouched();
      });
    }
    const email=this.myForm.value;

    this.authServ.recuperarPass(email).subscribe(res => {
      this.router.navigateByUrl('/account/login');
      this.commentNgForm.resetForm();
    }, (error: any) => {
      console.log(error);
    });
    this.router.navigateByUrl('/account/login')
  }

  get emailNoValido() {
    const nameControl = this.myForm.get('email');
    if (nameControl) {
      return nameControl.invalid && nameControl.touched;
    }
    return false; // o cualquier otro valor por defecto que desees
  }
}
