import { Injectable } from '@nestjs/common';
import { User } from './user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { FindOneOptions, Repository } from 'typeorm';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User) private readonly userRepository: Repository<User>,
  ) {}

  public async createUser(user: User) {
    return this.userRepository.save(user);
  }
  public async findOneBy(query: FindOneOptions<User>) {
    return this.userRepository.findOne(query);
  }
}
