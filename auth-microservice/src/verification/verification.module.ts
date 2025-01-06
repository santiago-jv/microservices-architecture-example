import { Module } from '@nestjs/common';
import { VerificationService } from './services/verification.service';
import { VerificationController } from './verification.controller';
import { AuthModule } from 'src/auth/auth.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Verification } from './verification.entity';
import { UsersModule } from 'src/users/users.module';
import { OtpService } from './services/otp.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { Microservices } from 'src/microservices/microservices.util';

@Module({
  providers: [VerificationService, OtpService],
  controllers: [VerificationController],
  imports: [AuthModule, TypeOrmModule.forFeature([Verification]), UsersModule, ClientsModule.registerAsync({
    clients: [
      {
        name: Microservices.NOTIFICATION,
        imports: [ConfigModule],
        useFactory: async (configService: ConfigService) => ({
          transport: Transport.RMQ,
          options: {
            urls: [configService.get<string>('providers.rabbit.url')],
            queue: configService.get<string>('providers.rabbit.notificationQueue'),
            queueOptions: {
              durable: true,
            },
          },
        }),
        inject: [ConfigService],
      },
    ],
  }),],
})
export class VerificationModule {}
