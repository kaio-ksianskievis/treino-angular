import { Routes } from '@angular/router';
import { Form } from './cadastro_fotos/form';
import { PhotoList } from './photo/photo-list/photo-list';
import { NotFound } from './not-found/not-found';
import { Login } from './login/login';
import { Register } from './register/register';
import { FotoHome } from './foto-home/foto-home';
import { AuthGuard } from './core/authGuard';
import { DetalhesFoto } from './detalhes-foto/detalhes-foto';


export const routes: Routes = [
  {path:"p/add",component:Form,canActivate:[AuthGuard]},
  {path: "user/:username", component:PhotoList},
  {path:"",component:FotoHome,children:[
    {path:"",component:Login},
      {path:"register",component:Register}
    ]},
  {path:"p/:idPhoto",component:DetalhesFoto},
  {path:"**",component:NotFound}
];
