import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './componetes/home/home.component';
import { AboutComponent } from './componetes/about/about.component';
import { MenuComponent } from './componetes/menu/menu.component';
import { ContactComponent } from './componetes/contact/contact.component';
import { CakeComponent } from './componetes/cake/cake.component';
import { ShopComponent } from './componetes/shop/shop.component';
import { BlogComponent } from './componetes/blog/blog.component';
import { ErrorComponent } from './componetes/error/error.component';
import { ServicesComponent } from './componetes/services/services.component';

const routes: Routes = [
  {
    path:'',
    component:HomeComponent
  },
  {
    path:'home',
    component:HomeComponent
  },
  {
    path:'about',
    component:AboutComponent
  },
  {
    path:'menu',
   component:MenuComponent
  },
  {
    path: 'contact',
   component:ContactComponent
  },
  {
    path:'cake',
    component:CakeComponent
  },
 
  {
    path:'shop',
    component:ShopComponent
  },
  {
    path:'blog',
    component:BlogComponent
  },

  {
    path:'Services',
    component:ServicesComponent
  },
  {
    path:'error',
    component:ErrorComponent
  },
  // { path : 'lazy' , loadChildren:() => import('./componetes/lazy/lazy.module').then(m => m.LazyModule) },
  { path: 'mainhome', loadChildren: () => import('./componetes/main-home/main-home.module').then(m => m.MainHomeModule) },
  {
    path:"**",
    redirectTo:"error"
  },

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
