import { Controller, } from '@nestjs/common';
import { NotificationService } from './services/notification.service';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { SendEmailDto } from 'src/config/queues/dtos/send-email.dto';

@Controller()
export class NotificationController {
  constructor(private readonly notificationService: NotificationService) {}

    @MessagePattern('send_email') 
    async handleMessage(@Payload() message: SendEmailDto) {
      console.log('Mensaje recibido:', message);
      this.notificationService.sendEmail(message.type, message.to, message.accessKey);
      return { ack: true }; 
    }
}
