import { Component } from '@angular/core';

@Component({
  selector: 'app-switch-case-exp',
  templateUrl: './switch-case-exp.component.html',
  styleUrl: './switch-case-exp.component.css'
})
export class SwitchCaseExpComponent {
  mycolor='';
viewColor(val:string) {
this.mycolor=val;
}

inputColor(event: Event) {
this.color=(event.target as HTMLInputElement).value;
}
switchColor(val: string) {
this.color=val;
}
color='';

}
