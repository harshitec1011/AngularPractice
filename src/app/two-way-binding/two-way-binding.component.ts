import { Component } from '@angular/core';


@Component({
  selector: 'app-two-way-binding',
 
  templateUrl: './two-way-binding.component.html',
  styleUrl: './two-way-binding.component.css'
})
export class TwoWayBindingComponent {
name: any;
getValue(event:Event) {
  const val=(event.target as HTMLInputElement).value;
  this.myValue=val;
  console.log("type of event : ",event.target)
  console.log("type of event : ",(event.target as HTMLInputElement).value);

}
myValue='';

}
