import { Component } from '@angular/core';

@Component({
  selector: 'app-for-loop-contextual-variable',
  templateUrl: './for-loop-contextual-variable.component.html',
  styleUrl: './for-loop-contextual-variable.component.css'
})
export class ForLoopContextualVariableComponent {
users=['Harsh','Ram','John','Anil','Sam','Rohit','Ankit', 'Varun']
// users=[]; //is users is enpty in .html file @empty(){} is used to show mssg on screen
}
