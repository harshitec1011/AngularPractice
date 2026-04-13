import { Component } from '@angular/core';

@Component({
  selector: 'app-event-exp',
  templateUrl: './event-exp.component.html',
  styleUrl: './event-exp.component.css'
})
export class EventExpComponent {

  Email=""
  showEmail=""
handleEmail(event: Event) {
  const emailName=(event.target as HTMLInputElement).value;
this.Email=emailName;
}

setEmail() {
  this.Email="hsaknksan";
  }
  getEmail(val:string) {
    console.log(val);
    this.Email=val;
  }

  inputValue:any="";
  displayName="";

handleInputValue(event: Event) {
const val=(event.target as HTMLInputElement).value;
 this.displayName= this.inputValue=val;
}

showName() {
  this.displayName=this.inputValue;
  }
setName(){
  this.inputValue="default name";
}


handleInputEvent(event: Event) {
console.log("handleInputEvent :", event.type);
console.log("handleInputEvent :", (event.target as HTMLInputElement).value);

}
handleEvent(event: MouseEvent) {
console.log("Mouse Event function called...",event.type);
console.log("Mouse Event function called...",event.target);
console.log("Mouse Event function called...",(event.target as Element).className);


}

}
