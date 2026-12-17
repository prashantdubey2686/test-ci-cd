import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { passwordMismatchValidator } from '../../validators/custom-mismatch';

@Component({
  selector: 'app-myform',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './myform.html',
  styleUrl: './myform.css',
})
export class Myform {
  registerForm!: FormGroup;
  constructor(private fb: FormBuilder) {
    this.registerForm = this.fb.group(
      {
        username: ['', Validators.required],
        password: ['', [Validators.required, Validators.minLength(6)]],
        confirmPassword: ['', Validators.required],
      },
     { validators: [passwordMismatchValidator] }
    );
     
  }   
  


  get f(){
    return this.registerForm.controls;
  }


  onSubmit() {
 if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    console.log(this.registerForm.value);
  }

}


