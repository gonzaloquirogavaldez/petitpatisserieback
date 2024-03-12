import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
import { EmailsService } from 'src/app/services/emails.service';

@Component({
  selector: 'app-news-section',
  templateUrl: './news-section.component.html',
  styleUrls: ['./news-section.component.css']
})
export class NewsSectionComponent implements OnInit {

  @ViewChild('commentNgForm') commentNgForm!: NgForm;

  myForm:FormGroup=this.fb.group({
    name:['',[Validators.required,Validators.minLength(3)]],
    email:['',[Validators.required,Validators.pattern('^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$')]],
  })

  constructor(private fb:FormBuilder,private emailServ: EmailsService) { }

  ngOnInit(): void {
  }

  guardar(){
    if (this.myForm.invalid) {
      return Object.values(this.myForm.controls).forEach(control => {
        control.markAsTouched();
      });
    }
    this.emailServ.news(this.myForm.value).subscribe(res => {
      this.commentNgForm.resetForm();
    }, (error: any) => {
      //console.log(error);
    });
    this.myForm.reset();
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
}
