import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { UserClaimsDto } from 'src/dtos/user-claims.dto';

export const UserClaims = createParamDecorator(
  (_: unknown, ctx: ExecutionContext): UserClaimsDto => {
    const request = ctx.switchToHttp().getRequest();
    const headers = request.headers;

    const claims = new UserClaimsDto();
    claims.userId = headers['x-user-id'];

    return claims;
  },
);