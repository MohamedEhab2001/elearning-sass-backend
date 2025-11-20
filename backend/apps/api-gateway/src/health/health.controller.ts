import { Controller, Get } from '@nestjs/common';

@Controller('health')
export class HealthController {
  @Get()
  check() {
    return {
      status: 'ok',
      service: 'api-gateway',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
    };
  }
}

// TODO: Use @nestjs/terminus for richer health checks (DB, microservices, etc.)
// TODO: Add /health/ready and /health/live endpoints for Kubernetes
