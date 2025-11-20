import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { EmailService } from './email.service';
import { SendRawEmailDto, SendTemplateEmailDto } from './dto/send-email.dto';

@Controller()
export class EmailController {
  constructor(private readonly emailService: EmailService) {}

  @MessagePattern('email_send_raw')
  async sendRawEmail(@Payload() dto: SendRawEmailDto) {
    return this.emailService.sendRawEmail(dto);
  }

  @MessagePattern('email_send_template')
  async sendTemplateEmail(@Payload() dto: SendTemplateEmailDto) {
    return this.emailService.sendTemplate(dto);
  }

  @MessagePattern('email_health_check')
  async healthCheck() {
    return {
      status: 'ok',
      service: 'email-service',
      timestamp: new Date().toISOString(),
    };
  }
}
