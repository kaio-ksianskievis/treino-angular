import { Component } from '@angular/core';
import { LoginService } from '../login/login-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login-button',
  imports: [],
  templateUrl: './login-button.html',
  styleUrl: './login-button.css',
})
export class LoginButton {
  constructor(private route: Router) {}

  login(){
    this.route.navigate(['']);
  }
}
