import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TaskService, Task } from '../../services/task.service';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.css'
})
export class TaskListComponent implements OnInit {
  tasks: Task[] = [];

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
    this.taskService.getTasks().subscribe({
      next: (data) => this.tasks = data,
      error: (e) => console.error(e)
    });
  }

  deleteTask(id: string | undefined): void {
    if (!id) return;
    if (confirm('Are you sure you want to delete this task?')) {
      this.taskService.deleteTask(id).subscribe({
        next: () => this.loadTasks(),
        error: (e) => console.error(e)
      });
    }
  }

  toggleComplete(task: Task): void {
    if(!task._id) return;
    const updatedTask = { ...task, completed: !task.completed };
    this.taskService.updateTask(task._id, updatedTask).subscribe({
      next: () => this.loadTasks(),
      error: (e) => console.error(e)
    });
  }
}
