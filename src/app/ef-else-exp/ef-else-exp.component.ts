import { Component } from '@angular/core';

@Component({
  selector: 'app-ef-else-exp',
  templateUrl: './ef-else-exp.component.html',
  styleUrl: './ef-else-exp.component.css'
})
export class EfElseExpComponent {
inputColor(event:Event){
 this.color=parseInt((event.target as HTMLInputElement).value);
 
}

changeColor(val:number) {
this.color=val;
}
  color=2;

DivColor=true;
toggleDivColor() {
this.DivColor=!this.DivColor;
}
  display=true;

toggleDiv() {

this.display=!this.display;
}
showDiv() {
this.display=true;
}
hideDiv() {
  this.display=false;
}




}
