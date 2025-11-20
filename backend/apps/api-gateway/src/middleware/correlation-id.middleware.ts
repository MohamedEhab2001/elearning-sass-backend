import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class CorrelationIdMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    // Check if correlation ID exists in request header, otherwise generate new one
    const correlationId = req.headers['x-request-id'] as string || uuidv4();

    // Attach to request object for use in controllers/services
    req['correlationId'] = correlationId;

    // Set response header
    res.setHeader('x-request-id', correlationId);

    next();
  }
}
