import { Controller, Post, Req, Request, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from 'src/auth/guards/jwt.guard';
import { CustomRequest } from 'src/auth/interfaces/custom-request.interface';
import { VerificationService } from './services/verification.service';

@Controller('v1/verifications')
export class VerificationController {
  constructor(private readonly verificationService: VerificationService) {}

  @UseGuards(JwtAuthGuard)
  @Post('email')
  async sendEmailVerification(@Request() req: CustomRequest) {
    await this.verificationService.sendEmailVerification(req.claims.userId);
    return {
      message: 'Access granted',
      body: req.claims,
    };
  }
}
