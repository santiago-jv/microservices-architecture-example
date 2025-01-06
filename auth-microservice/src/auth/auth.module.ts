import { Module } from '@nestjs/common';
import { AuthService } from './services/auth.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Session } from './session.entity';
import { SessionService } from './services/session.service';
import { UsersModule } from 'src/users/users.module';
import { JwtService } from './services/jwt.service';
import { AuthController } from './auth.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Session]), UsersModule],
  controllers: [AuthController],
  providers: [AuthService, SessionService, JwtService],
  exports: [JwtService],
})
export class AuthModule {}
