import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { getConfiguration } from './config/configuration';
import { UsersModule } from './users/users.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { VerificationModule } from './verification/verification.module';
import typeormConfig from './config/typeorm-config';

@Module({
  imports: [AuthModule,
    ConfigModule.forRoot({
      ignoreEnvFile: true,
      isGlobal: true,
      load: [getConfiguration, typeormConfig],
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => {
        return configService.get('typeorm');
    },
      inject: [ConfigService],
      
    }),
    UsersModule,
    VerificationModule,
   
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
