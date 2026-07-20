import { Injectable } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Injectable()
export class TasksService {
  private tasks = [];

  getTasks() {
    return this.tasks;
  }

  getTask(id: number) {
    const task = this.tasks.find((task) => task.id === id);

    if (!task) {
      return {
        message: 'Task not found',
      };
    }

    return task;
  }

  createTask(data: CreateTaskDto) {
    const newTask = {
      id: this.tasks.length + 1,

      title: data.title,

      description: data.description,

      status: 'pending',
    };

    this.tasks.push(newTask);

    return newTask;
  }

  completeTask(id: number) {
    const task = this.tasks.find((task) => task.id === id);

    if (!task) {
      return {
        message: 'Task not found',
      };
    }

    task.status = 'completed';

    return task;
  }

  getPendingTasks() {
    return this.tasks.filter((task) => task.status === 'pending');
  }

  deleteTask(id: number) {
    this.tasks = this.tasks.filter((task) => task.id !== id);

    return {
      message: 'Deleted',
    };
  }
}
