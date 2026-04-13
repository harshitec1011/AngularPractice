import { Component, computed, effect, signal, WritableSignal } from '@angular/core';

@Component({
  selector: 'app-signals-exp',
  templateUrl: './signals-exp.component.html',
  styleUrl: './signals-exp.component.css'
})
export class SignalsExpComponent {


// a=10;
// b=23;
// c=this.a+this.b;
// ComputedData() {
// console.log("value of c "+this.c);
// this.a
  
// }
a=signal(10);
b=signal(20);
c=computed(()=>this.a()+this.b());

ComputedData() {
console.log("value of c "+this.c());
this.a.set(100);
console.log(this.c());
}

ComputedX() {
console.log(this.a());
this.a.set(50);
console.log(this.c());
}

  x:number=10;
   count=signal(11);
  data:WritableSignal<number | string> =signal(10);//this line used in update method

updatePropertyValue() {
  this.x=this.x+2;
}
updateSinglalValue(val:string){
  this.data.set(val); 
  //this.data.update((val)=>val+1);
  //set method is used to update values & update method also used but in that we need to declare datatype and only on datatype declaration works well
}

decreaseSinglalValue() {
this.count.set(this.count()-1);
}


constructor(){
  effect(()=>{
    console.log(this.count())
  })

  
 }
// --------------------
// another way of increment and decrement

num=0;
valueOfNumber(val:string) {

if(val=='dec'){
this.num=this.num-1;
}
else{
this.num=this.num+1;
}
}


}
