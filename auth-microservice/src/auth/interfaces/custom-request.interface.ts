import { TokenClaimsDto } from '../dtos/request/token-claims.dto';

export interface CustomRequest extends Request {
  claims: TokenClaimsDto;
}
