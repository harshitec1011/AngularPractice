import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent {
constructor(private route:ActivatedRoute){}

userName:string|null="";
ngOnInit(){
    // this.userName=this.route.snapshot.paramMap.get('name'); //1st way
    // console.log(this.userName);   

    //2nd way of data transfer from one to another component
    // this.route.queryParams.subscribe(params=>{
    //  this.userName= params['name'];
   // })
}
}


