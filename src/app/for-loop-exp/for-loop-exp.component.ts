import { Component } from '@angular/core';

@Component({
  selector: 'app-for-loop-exp',
  templateUrl: './for-loop-exp.component.html',
  styleUrl: './for-loop-exp.component.css'
})
export class ForLoopExpComponent {
  Name:string='';
getName(name:string) {
  this.Name=name;
}
users=['rohit', 'aman','Ram', 'John','Ravin', 'Ansh']
students=[
  {name: 'Harsh', age:25,email:'harsh@gmail.com'},
  {name: 'aman', age:35,email:'aman@gmail.com'},
  {name: 'navin', age:45,email:'navin@gmail.com'},
  {name: 'ramesh', age:55,email:'ramesh@gmail.com'},
  {name: 'suresh', age:15,email:'suresh@gmail.com'}

];

man=['a','a','c','d','e' ];
}
