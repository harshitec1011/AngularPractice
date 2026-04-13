import { Component } from '@angular/core';

@Component({
  selector: 'app-clickables',
  templateUrl: './clickables.component.html',
  styleUrl: './clickables.component.css'
})
export class ClickablesComponent {
preventDefaultAction($event: MouseEvent) {
alert('Method not implemented.');
console.log("Default action prevented.");
}

  countingValue=0;
counting() {
 this.countingValue++;
}

  onDivClick() {
    console.log("Div clicked!");
  }

  onButtonClick(event: Event) {
    event.stopPropagation();  // Stops event from reaching parent
    console.log("Button clicked!");
  }

  doubleClicked() {
    alert('Button double-clicked!');
  }
  

divClicked() {
  alert('Div Clicked!');
}
  count=0;
counter() {
this.count++;
}
  isDisabled=false;

toggleStatus() {
this.isDisabled=!this.isDisabled;
}



showMessage(message: string) {
alert(message);
}
handleClickEvent() {
console.log("handleClickEvent ");
  this.otherHandleClickEvent()
}
otherHandleClickEvent(){
  console.log("otherHandleClickEvent clicked!!!")
}

logEvent(event: Event) {
  console.log(event);
}

}
