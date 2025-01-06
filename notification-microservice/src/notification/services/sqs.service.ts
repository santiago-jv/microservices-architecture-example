import { Injectable } from '@nestjs/common';
import { SQSClient, SendMessageCommand } from '@aws-sdk/client-sqs';
import { SQSQueueType } from '../consts/sqs.utils';

@Injectable()
export class SQSService {
  private sqsClient: SQSClient;
  constructor() {
    this.sqsClient = new SQSClient({
      region: 'us-east-1',
      credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
      },
    });
  }

  private getQueueUrl(queueType: SQSQueueType): string {
    switch (queueType) {
      case SQSQueueType.EMAIL_NOTIFICATION:
        return process.env.SQS_EMAIL_QUEUE_URL;
      default:
        throw new Error('Invalid queue type');
    }
  }

  async sendToSQS<T>(queueType:SQSQueueType,message: T): Promise<void> {
    const params = {
      QueueUrl: this.getQueueUrl(queueType),
      MessageBody: JSON.stringify(message),
    };

    try {
      const command = new SendMessageCommand(params);
      const result = await this.sqsClient.send(command);
      console.log('Message sent to SQS:', result.MessageId);
    } catch (error) {
      console.error('Error sending message to SQS:', error);
      throw new Error('Failed to send message to SQS');
    }
  }
}
