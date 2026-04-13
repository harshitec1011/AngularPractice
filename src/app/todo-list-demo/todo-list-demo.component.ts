import { Component } from '@angular/core';

@Component({
  selector: 'app-todo-list-demo',
  templateUrl: './todo-list-demo.component.html',
  styleUrl: './todo-list-demo.component.css'
})
export class TodoListDemoComponent {


task:any=''
taskList:{id:number,task:string}[]=[];

addTask() {
  this.taskList.push({id:this.taskList.length+1,task:this.task})
  console.log(this.taskList);
  this.task=''
  }

  deleteTask(taskId:any) {
    this.taskList=this.taskList.filter(t=>t.id!==taskId);
    console.log(this.taskList.filter(t=>taskId.id==taskId));
    
    }

}


