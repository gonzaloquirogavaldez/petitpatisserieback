import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-main',
  templateUrl: './main.component.html',
  styleUrls: ['./main.component.css']
})
export class MainComponent implements OnInit {

  myForm:FormGroup=this.fb.group({
    email:['',[Validators.required,Validators.pattern('^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$')]],
  })

  constructor(private fb:FormBuilder, private router:Router) { }
  ngOnInit(): void {
  }

  restorePass(){
    console.log(this.myForm.value)
    this.router.navigateByUrl('/account/login')
  }

}
