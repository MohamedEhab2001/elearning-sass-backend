import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { MongooseModule } from '@nestjs/mongoose';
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
  ],
  controllers: [AuthController],
  providers: [AuthService],
})
export class AuthModule {}
