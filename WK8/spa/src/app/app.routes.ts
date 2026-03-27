import { Routes } from '@angular/router';
import { Home } from './Home/home';
import { Profile } from './Profile/profile';
export const routes: Routes = [
 {
 path:'',
 component:Home,
 title:"Home"
 },
 {
 path:'profile',
 component:Profile,
 title:"Profile"
 }]
