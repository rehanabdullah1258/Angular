import { Component,ElementRef } from '@angular/core';

@Component({
  selector: 'app-main-home',
  templateUrl: './main-home.component.html',
  styleUrls: ['./main-home.component.css']
})
export class MainHomeComponent {
  constructor(private elementRef:ElementRef){}
  ngOnInit():void{
    var s = document.createElement('script');
          s.type = 'text/javascript';
          s.src = '../../../../assets/js/theme.js';
          this.elementRef.nativeElement.appendChild(s);
  }
}
