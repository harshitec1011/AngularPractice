import { Component } from '@angular/core';

@Component({
  selector: 'app-interpolation-exp',
  templateUrl: './interpolation-exp.component.html',
  styleUrl: './interpolation-exp.component.css'
})
export class InterpolationExpComponent {
  title = 'Learning Interpolation';
  name='harshit Singh';
  firstname='Harshit';
  lastname='Singh'

  getfullname(){
    return `${this.firstname} ${this.lastname}`;
  }
  
 

  imageUrl="assets/images/phone.jpeg";
  imageLink="assets/images/image1.png";
  images=[
    'assets/images/image1.png',
    'assets/images/image2.png',
    'assets/images/image3.png',
    'assets/images/image4.png'
    
  ];
}
