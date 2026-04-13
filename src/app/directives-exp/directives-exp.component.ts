import { Component } from '@angular/core';

@Component({
  selector: 'app-directives-exp',
  templateUrl: './directives-exp.component.html',
  styleUrl: './directives-exp.component.css'
})
export class DirectivesExpComponent {

students=["Ankit","Aman","Rohit","Sam","Ram","Anup","Ankit","John"]
studentsData=[
  {
    name:'Ankit',
    age:'33',
    email:'ankit@gmail.com'
  },
  {
    name:'Aman',
    age:'23',
    email:'aman@gmail.com'
  },
  {
    name:'Ram',
    age:'24',
    email:'Ram@gmail.com'
  },
  {
    name:'Rahul',
    age:'25',
    email:'rahul@gmail.com'
  },
  {
    name:'Rohit',
    age:'32',
    email:'rohit@gmail.com'
  }
]
login=true;
block=1;

blockValue() {
  this.block++;
  }

  color="black";

}
