import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ValidationMassage } from '../validation-massage/validation-massage';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';



@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, ValidationMassage],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  loginForm: FormGroup;
  constructor(public formBuilder: FormBuilder,public http: HttpClient,public navigate: Router ) {
    this.loginForm = this.formBuilder.group({
      username: ['', Validators.required],
      password: ['', Validators.required],
    });

  }
  login() {
    const username  = this.loginForm.getRawValue().username;
    const password = this.loginForm.getRawValue().password;
    this.http.post('http://localhost:3000/user/login',{userName:username, password:password})
      .subscribe({next: res => {this.navigate.navigate(["user",username])},
        error: HttpErrorResponse => {
        this.loginForm.reset();
        alert("Username or password is incorrect.");
      }});
  }
}
