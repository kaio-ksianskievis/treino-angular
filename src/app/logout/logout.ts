import { Component } from '@angular/core';
import { Router } from '@angular/router';

import { LoginService } from '../login/login-service';

@Component({
  selector: 'app-logout',
  imports: [],
  templateUrl: './logout.html',
  styleUrl: './logout.css',
})
export class Logout {
  constructor(private router: Router, private loginService: LoginService) {}

  logout(){
    this.loginService.deleteToken()
    this.router.navigate(['/']);
  }

}
