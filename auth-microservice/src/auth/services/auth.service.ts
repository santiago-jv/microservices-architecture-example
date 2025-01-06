import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { UserRegisterRequestDto } from '../dtos/request/user-register-request.dto';
import { User } from 'src/users/user.entity';
import { UserService } from 'src/users/user.service';
import { SessionService } from './session.service';
import { Session } from '../session.entity';
import { JwtService } from './jwt.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly sessionService: SessionService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  public async register(data: UserRegisterRequestDto) {
    const {
      email,
      firstName,
      lastName,
      documentNumber,
      documentType,
      phoneNumber,
      ipAddress,
      userAgent,
    } = data;

    const newUser = new User();

    newUser.email = email;
    newUser.documentNumber = documentNumber;
    newUser.documentType = documentType;
    newUser.firstName = firstName;
    newUser.lastName = lastName;
    newUser.phoneNumber = phoneNumber;

    let user = await this.userService.findOneBy({
      where: {
        documentNumber,
        documentType,
      },
    });

    if (!user) {
      user = await this.userService.createUser(newUser);
    }

    const token = this.jwtService.generateToken({
      userId: user.id,
      'consumer-identifier': this.configService.get(
        'kong.consumerIdentifierKey',
      ),
    });

    const newSession = new Session();

    newSession.ipAddress = ipAddress;
    newSession.sessionToken = token;
    newSession.isActive = true;
    newSession.user = user;
    newSession.userAgent = userAgent;

    this.sessionService.createSession(newSession);

    return { userId: user.id, token, phoneVerified:user.phoneVerified, emailVerified: user.emailVerified };
  }

  public async login() {}
}
