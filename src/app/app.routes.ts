import { Routes } from '@angular/router';
import { Form } from './form/form';
import { PhotoList } from './photo/photo-list/photo-list';
import { NotFound } from './not-found/not-found';
import { Login } from './login/login';


export const routes: Routes = [
  {path:"kaio",component:Form},
  {path: "user/:username", component:PhotoList},
  {path:"",component:Login},
  {path:"**",component:NotFound}
];
