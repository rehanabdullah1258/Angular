import { DOCUMENT } from '@angular/common';
import { Component, ElementRef, Inject } from '@angular/core';
import { OwlOptions } from 'ngx-owl-carousel-o';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  constructor(
    @Inject(DOCUMENT) private doc: Document,
    private elementRef: ElementRef,
  ) {
  }
  // customOptions: OwlOptions = {
  //   loop: true,
  //   mouseDrag: false,
  //   touchDrag: true,
  //   pullDrag: false,
  //   dots: false,
  //   navSpeed: 700,
  //   navText: ['', ''],
  //   responsive: {
  //     0: {
  //       items: 1
  //     },
  //     400: {
  //       items: 1
  //     },
  //     740: {
  //       items: 1
  //     },
  //     940: {
  //       items: 1
  //     }
  //   },
  //   nav: true
  // }
  objectArray: { title: string,suptitle: string, src: string }[] = [
    { title: 'Quality Cake ... \n with sweet, eggs & breads',suptitle:"Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit quia consequuntur magni dolores eos qui ratione", src: "./../../../assets/img/home-slider/slider-1.jpg" },
    { title: 'Cake Bakery ... \n make delicious products', suptitle:"Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit quia consequuntur magni dolores eos qui ratione" ,src:"./../../../assets/img/home-slider/slider-2.jpg" },
  ];
  


ngOnInit():void{
  var sliderjs = this.doc.createElement('script');
        sliderjs.type = 'text/javascript';
        sliderjs.src = '../../../assets/js/theme.js';
        this.elementRef.nativeElement.appendChild(sliderjs);
}

}
