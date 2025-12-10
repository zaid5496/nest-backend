import { Test, TestingModule } from '@nestjs/testing';
import { TasksService } from './tasks.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Task } from './task.entity';
import { Repository } from 'typeorm';

const mockTaskRepo = () => ({
  create: jest.fn(),
  save: jest.fn(),
  find: jest.fn(),
  findOne: jest.fn(),
  remove: jest.fn(),
});

type MockRepo<T = any> = Partial<Record<keyof Repository<T>, jest.Mock>>;

describe('TasksService', () => {
  let service: TasksService;
  let repo: MockRepo<Task>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TasksService,
        {
          provide: getRepositoryToken(Task),
          useValue: mockTaskRepo(),
        },
      ],
    }).compile();

    service = module.get<TasksService>(TasksService);
    repo = module.get<MockRepo<Task>>(getRepositoryToken(Task));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('create should call repository', async () => {
    const user: any = { id: 1 };
    const dto = { title: 'Test task' };
    (repo.create as jest.Mock).mockReturnValue({ ...dto, user });
    (repo.save as jest.Mock).mockResolvedValue({ id: 1, ...dto, user });

    const result = await service.create(dto as any, user);
    expect(repo.create).toHaveBeenCalledWith({ ...dto, user });
    expect(result.id).toBe(1);
  });
});
