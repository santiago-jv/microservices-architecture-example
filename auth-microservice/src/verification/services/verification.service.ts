import { Inject, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UserService } from 'src/users/user.service';
import { Verification } from '../verification.entity';
import { Repository } from 'typeorm';
import { VerificationType } from '../enums/verification-type.enum';
import { OtpService } from './otp.service';
import { JwtService } from 'src/auth/services/jwt.service';
import { ClientProxy } from '@nestjs/microservices';
import {
  Microservices,
  NotificationEmailTemplate,
  NotificationEvent,
} from 'src/microservices/microservices.util';
import { SendEmailDto } from 'src/microservices/dtos/send-email.dto';

@Injectable()
export class VerificationService {
  constructor(
    private readonly userService: UserService,
    @InjectRepository(Verification)
    private readonly verificationRepository: Repository<Verification>,
    private readonly otpService: OtpService,
    private readonly jwtService: JwtService,
    @Inject(Microservices.NOTIFICATION)
    private readonly notificationClient: ClientProxy,
  ) {}

  public async sendEmailVerification(userId: number) {
    const user = await this.userService.findOneBy({
      where: {
        id: userId,
      },
    });
    const verification = new Verification();
    verification.user = user;
    verification.purpose = VerificationType.EmailVerification;
    verification.isActive = false;
    verification.accessKey = this.getAccessKey(
      verification.purpose,
      verification.id,
    );

    const tenMinutesLater = new Date(Date.now() + 10 * 60 * 1000);
    verification.expiresAt = tenMinutesLater;

    const newVerification =
      await this.verificationRepository.save(verification);

    newVerification.isActive = true;

    this.notificationClient.emit<any, SendEmailDto>(
      NotificationEvent.SEND_EMAIL,
      {
        accessKey: verification.accessKey,
        to: user.email,
        type: NotificationEmailTemplate.EMAIL_VERIFICATION,
      },
    );

    this.verificationRepository.save(newVerification);
  }

  private getAccessKey(
    verificationType: VerificationType,
    verificationId: number,
  ) {
    switch (verificationType) {
      case VerificationType.EmailVerification:
        return this.jwtService.generateToken({ verificationId }, '10m');
      case VerificationType.PhoneVerification:
        return this.otpService.generateOtp();
      default:
        throw new Error('Invalid verification type');
    }
  }
}
