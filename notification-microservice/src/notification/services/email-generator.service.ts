import { Injectable } from '@nestjs/common';
import { EmailTemplateType } from '../consts/notification.const';
import * as fs from 'fs';
import * as path from 'path';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class EmailGeneratorService {
  constructor(private readonly configService: ConfigService) {}

  getEmailTemplate(type: EmailTemplateType, data?:{accessKey?:string}): { body: string; subject: string } {
    switch (type) {
      case EmailTemplateType.EMAIL_VERIFICATION:
        return this.getEmailVerificationTemplate(data.accessKey);
      default:
        throw new Error('Invalid email template type');
    }
  }

  private getEmailVerificationTemplate(accessKey?: string) {
    console.log(__dirname);
    return {
      body: fs
        .readFileSync(
          path.join(
            __dirname,
            '..',
            '..',
            '..',
            'email-templates',
            'email-verification.html',
          ),
          'utf8',
        )
        .replace(
          '{{VERIFICATION_LINK}}',
          this.configService.get('web.url') + '/email-verification?token=' + accessKey,
        ),

      subject: '🚀 Activate Your Shayne Bank Account by Verifying Your Email',
    };
  }
}
