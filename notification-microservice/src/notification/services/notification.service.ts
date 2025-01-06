import { Injectable } from '@nestjs/common';
import { SQSService } from './sqs.service';
import { EmailGeneratorService } from './email-generator.service';
import { EmailTemplateType } from '../consts/notification.const';
import { SQSQueueType } from '../consts/sqs.utils';
import { SQSEmailPayload } from '../dtos/sqs-email.payload';

@Injectable()
export class NotificationService {
  constructor(
    private readonly sqsService: SQSService,
    private readonly emailGeneratorService: EmailGeneratorService,
  ) {}

  async sendEmail(type: EmailTemplateType, to: string, accessKey?:string): Promise<void> {
    const template = this.emailGeneratorService.getEmailTemplate(type, {accessKey});
    console.log( {
      body: template.body,
      subject: template.subject,
      email: to,
    },);
    this.sqsService.sendToSQS<SQSEmailPayload>(
      SQSQueueType.EMAIL_NOTIFICATION,
      {
        body: template.body,
        subject: template.subject,
        email: to,
      },
    );
  }
}
