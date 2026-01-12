import { Injectable, NestMiddleware } from '@nestjs/common';
import { AppLogger } from './app.logger';

@Injectable()
export class RequestLoggerMiddleware implements NestMiddleware {
  constructor(private readonly logger: AppLogger) {}

  use(req: any, res: any, next: () => void) {
    const { method, url } = req;

    res.on('finish', () => {
      const status = res.statusCode;
      this.logger.log(`${method} ${url} ${status}`, 'RequestLogger');
    });

    next();
  }
}
