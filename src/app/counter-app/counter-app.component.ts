import { Component } from '@angular/core';

@Component({
  selector: 'app-counter-app',
  templateUrl: './counter-app.component.html',
  styleUrl: './counter-app.component.css'
})
export class CounterAppComponent {
doReset() {
this.countNumber=0;
}
decrement() {
this.countNumber--;
}
countNumber:number=0;
increment() {
this.countNumber++;
}

// handling increment, decrement and reset in single function
handleCounter(val:string){
  if(val=='add'){
    this.countNumber=this.countNumber+1;
  }else if(val=='minus'  && this.countNumber > 0){
    this.countNumber=this.countNumber-1;
  }else{
    this.countNumber=0;
  }
}

}
