import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from './task.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { User } from 'src/users/user.entity';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private tasksRepo: Repository<Task>,
  ) {}

  async create(createTaskDto: CreateTaskDto, user: User): Promise<Task> {
    const task = this.tasksRepo.create({ ...createTaskDto, user });
    return this.tasksRepo.save(task);
  }

  async findAllForUser(userId: number): Promise<Task[]> {
    return this.tasksRepo.find({
      where: { user: { id: userId } },
    });
  }

  async findOneForUser(id: number, userId: number): Promise<Task> {
    const task = await this.tasksRepo.findOne({
      where: { id, user: { id: userId } },
    });
    if (!task) throw new NotFoundException('Task not found');
    return task;
  }

  async updateForUser(
    id: number,
    userId: number,
    dto: UpdateTaskDto,
  ): Promise<Task> {
    const task = await this.findOneForUser(id, userId);
    Object.assign(task, dto);
    return this.tasksRepo.save(task);
  }

  async removeForUser(
    id: number,
    userId: number,
  ): Promise<{ message: string }> {
    const task = await this.findOneForUser(id, userId);
    await this.tasksRepo.remove(task);
    return { message: 'Task deleted successfully' };
  }

}
