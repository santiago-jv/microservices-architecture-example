import { Injectable } from '@nestjs/common';
import * as fs from 'fs';
import * as jwt from 'jsonwebtoken';
import * as path from 'path';

@Injectable()
export class JwtService {
  private readonly privateKey: string;
  private readonly publicKey: string;

  constructor() {
    this.privateKey = fs.readFileSync(path.resolve('private.key'), 'utf8');
    this.publicKey = fs.readFileSync(path.resolve('public.key'), 'utf8');
  }

  generateToken(payload: Record<string, unknown>, expiresIn: string = '12h'): string {
    
    return jwt.sign(payload, this.privateKey, {
      algorithm: 'RS256',
      expiresIn,
    });
  }


  verifyToken(token: string): Record<string, unknown> {
    try {
      return jwt.verify(token, this.publicKey, { algorithms: ['RS256'] });
    } catch (error) {
      throw new Error('Invalid or expired token');
    }
  }
}
