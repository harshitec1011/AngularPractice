import { Component, effect, signal } from '@angular/core';

@Component({
  selector: 'app-effect-exp',
  templateUrl: './effect-exp.component.html',
  styleUrl: './effect-exp.component.css'
})
export class EffectExpComponent {


  userName=signal('Harshit');
displayHeading=false;
count=signal(0);

toggleColor() {
  this.displayHeading=!this.displayHeading;
  }

  countValue() {
    this.count.set(this.count()+1);
    }

  constructor(){
    effect(()=>{
      if(this.count()==2){
        this.displayHeading=true;
        setTimeout(() => {
          this.displayHeading=false;
        }, 2000);

      }else{
        this.displayHeading=false;
      }
       
       })
  }

}
