import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { MongooseModule } from '@nestjs/mongoose';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { UserModule } from '../user/user.module';
import { AppConfigModule, AppConfigService } from '@app/config';
import { MessagingModule } from '@app/messaging';
import { EmailVerificationToken, EmailVerificationTokenSchema } from '../../schemas/email-verification-token.schema';
import { PasswordResetToken, PasswordResetTokenSchema } from '../../schemas/password-reset-token.schema';

@Module({
  imports: [
    UserModule,
    AppConfigModule,
    MessagingModule,
    MongooseModule.forFeature([
      { name: EmailVerificationToken.name, schema: EmailVerificationTokenSchema },
      { name: PasswordResetToken.name, schema: PasswordResetTokenSchema },
    ]),
    JwtModule.registerAsync({
      imports: [AppConfigModule],
      useFactory: (configService: AppConfigService) => ({
        secret: configService.jwt.accessTokenSecret,
        signOptions: { expiresIn: configService.jwt.accessTokenExpiresIn },
      }),
      inject: [AppConfigService],
    }),
    ClientsModule.register([
      {
        name: 'EMAIL_SERVICE',
        transport: Transport.TCP,
        options: {
          host: process.env.EMAIL_SERVICE_HOST || 'localhost',
          port: parseInt(process.env.EMAIL_SERVICE_PORT || '3004', 10),
        },
      },
    ]),
  ],
  controllers: [AuthController],
  providers: [AuthService],
})
export class AuthModule {}
