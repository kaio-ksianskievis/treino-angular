import { Routes } from '@angular/router';
import { Form } from './form/form';
import { PhotoList } from './photo/photo-list/photo-list';
import { NotFound } from './not-found/not-found';
import { Login } from './login/login';
import { Register } from './register/register';
import { FotoHome } from './foto-home/foto-home';


export const routes: Routes = [
  {path:"kaio",component:Form},
  {path: "user/:username", component:PhotoList},
  {path:"",component:FotoHome,children:[
    {path:"",component:Login},
      {path:"register",component:Register}
    ]},
  {path:"**",component:NotFound}
];
