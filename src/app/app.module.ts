import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { CarouselModule } from 'ngx-owl-carousel-o';


import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './componetes/home/home.component';
import { AboutComponent } from './componetes/about/about.component';
import { MenuComponent } from './componetes/menu/menu.component';
import { ContactComponent } from './componetes/contact/contact.component';
import { CakeComponent } from './componetes/cake/cake.component';
import { ShopComponent } from './componetes/shop/shop.component';
import { BlogComponent } from './componetes/blog/blog.component';
import { ErrorComponent } from './componetes/error/error.component';
import { HttpClientModule } from '@angular/common/http';
import { ServicesComponent } from './componetes/services/services.component';
// import { LazyComponent } from './componetes/lazy/lazy.component';
import { ChildComponent } from './componetes/child/child.component';


@NgModule({
  declarations: [
    
    AppComponent,
    HomeComponent,
    AboutComponent,
    MenuComponent,
    // LazyComponent,
    ContactComponent,
    CakeComponent,
    ShopComponent,
    BlogComponent,
    ErrorComponent,
    ServicesComponent,
    ChildComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    CarouselModule  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
