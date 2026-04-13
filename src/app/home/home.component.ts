import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
constructor(private router:Router){}


//2nd way of data transefer from one to another component
// goToProfile() {
// this.router.navigate(['profile'],{queryParams:{name:'Harsh Singh'}});
// }


}
