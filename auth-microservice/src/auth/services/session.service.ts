import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FindOneAndUpdateOptions, FindOptionsWhere, Repository } from 'typeorm';
import { Session } from '../session.entity';

@Injectable()
export class SessionService {
  constructor(
    @InjectRepository(Session)
    private readonly sessionRepository: Repository<Session>,
  ) {}

  public async createSession(session: Session) {
    await this.updateSession({ user: session.user }, { isActive: false });
    return this.sessionRepository.save(session);
  }

  public async updateSession(
    query: FindOptionsWhere<Session>,
    session: Partial<Session>,
  ) {
    return this.sessionRepository.update(query, session);
  }
}
