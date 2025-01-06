import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NotificationController } from './notification.controller';
import { Notification } from './notification.entity';
import { NotificationService } from './services/notification.service';
import { SQSService } from './services/sqs.service';
import { EmailGeneratorService } from './services/email-generator.service';

@Module({
  imports: [TypeOrmModule.forFeature([Notification])],
  controllers: [NotificationController],
  providers: [NotificationService, SQSService, EmailGeneratorService],
})
export class NotificationModule {}
