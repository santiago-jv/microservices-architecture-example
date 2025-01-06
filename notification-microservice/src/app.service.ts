import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello() {
    return  {
      balance:1000
    }
  }
}
