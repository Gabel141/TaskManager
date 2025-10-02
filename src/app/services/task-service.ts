import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  private tasks = [
    {name: "Sample", isDone: false}
  ];

  getTasks() {
    return this.tasks;
  }

  addToTaskList(taskName: any) {
    this.tasks.push({name: taskName, isDone: false});
  }

  getTotalTasks() {
    let total = 0;
    for (let task of this.tasks) {
      total += 1;
    }
    return total;
  }

}
