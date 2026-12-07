import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ValidationMassage } from '../validation-massage/validation-massage';
import { NewUser } from './newUser';
import { Router, RouterLink } from '@angular/router';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';


@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, ValidationMassage, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  registerForm: FormGroup;
  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private http: HttpClient,
  ) {
    this.registerForm = formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      userName: ['', Validators.required],
      fullName: ['', Validators.required],
    });
  }

  signup() {
    if(this.registerForm.valid){
      const newUser = this.registerForm.getRawValue() as NewUser;
      this.http.post('http://localhost:3000/user/signup', newUser).subscribe(() => {
        this.router.navigate(['']);
      });
    }
  }
}
