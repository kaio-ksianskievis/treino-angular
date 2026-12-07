import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { tap } from 'rxjs';

import { ValidationMassage } from '../validation-massage/validation-massage';
import {LoginService} from './login-service'
import { Register } from '../register/register';



@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, ValidationMassage, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  loginForm: FormGroup;
  constructor(
    public formBuilder: FormBuilder,
    public http: HttpClient,
    public navigate: Router,
    public loginService: LoginService,
  ) {
    this.loginForm = this.formBuilder.group({
      username: ['', Validators.required],
      password: ['', Validators.required],
    });
  }
  login() {
    if(this.loginForm.valid) {
      const username = this.loginForm.getRawValue().username;
      const password = this.loginForm.getRawValue().password;
      this.http
        .post(
          'http://localhost:3000/user/login',
          { userName: username, password: password },
          { observe: 'response' },
        )
        .pipe(
          tap((res) => {
            const token = res.headers.get('x-access-token');
            this.loginService.setToken(token);
          }),
        )
        .subscribe({
          next: (res) => {
            this.navigate.navigate(['user', username]);
          },
          error: (HttpErrorResponse) => {
            this.loginForm.reset();
            alert('Username or password is incorrect.');
          },
        });
    }

  }

  protected readonly Register = Register;
}
