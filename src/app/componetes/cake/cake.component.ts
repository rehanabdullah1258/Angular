import { Component,ElementRef } from '@angular/core';

@Component({
  selector: 'app-cake',
  templateUrl: './cake.component.html',
  styleUrls: ['./cake.component.css']
})
export class CakeComponent {
  constructor(private elementRef:ElementRef){}
ngOnInit():void{
  var s = document.createElement('script');
        s.type = 'text/javascript';
        s.src = '../../../../assets/js/theme.js';
        this.elementRef.nativeElement.appendChild(s);
}
}
