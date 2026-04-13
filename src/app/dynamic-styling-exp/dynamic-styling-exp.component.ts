import { Component } from '@angular/core';

@Component({
  selector: 'app-dynamic-styling-exp',
  templateUrl: './dynamic-styling-exp.component.html',
  styleUrl: './dynamic-styling-exp.component.css'
})
export class DynamicStylingExpComponent {

bgColor='green';
fontSize='30';
zoom=true;
toggleFont() {
  this.zoom=!this.zoom;
  }
}
