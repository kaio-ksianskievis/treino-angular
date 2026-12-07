import { Component} from '@angular/core';
import { RouterLink } from '@angular/router';
import { jwtDecode } from 'jwt-decode';
import { LoginService } from '../login/login-service';

@Component({
  selector: 'app-cadastro_fotos',
  imports: [RouterLink],
  templateUrl: './form.html',
  styleUrl: './form.css',
})
export class Form {
  usermame: string ="";
  constructor(private loginService: LoginService) {
    const token: string | any = this.loginService.getToken();
    if(token != null){
      const user: string | any = jwtDecode(token)
      this.usermame = user.name;
    }
  }
}
