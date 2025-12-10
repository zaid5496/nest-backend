import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepo: Repository<User>,
  ) {}

  findByEmail(email: string) {
    return this.usersRepo.findOne({
      where: { email },
      select: ['id', 'email', 'password'], // 👈 include password here for auth
    });
  }

  create(user: Partial<User>) {
    const entity = this.usersRepo.create(user);
    return this.usersRepo.save(entity);
  }

  findById(id: number) {
    return this.usersRepo.findOne({ where: { id } });
  }
}
