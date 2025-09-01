import { Component ,ElementRef} from '@angular/core';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent {
  constructor(private elementRef:ElementRef){}
  ngOnInit():void{
    var s = document.createElement('script');
          s.type = 'text/javascript';
          s.src = '../../../../assets/js/theme.js';
          this.elementRef.nativeElement.appendChild(s);
  }
}
