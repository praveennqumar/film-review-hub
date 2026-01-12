import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { AppLogger } from './app.logger';
import { catchError, throwError } from 'rxjs';

@Injectable()
export class ErrorLoggingInterceptor implements NestInterceptor {
  constructor(private readonly logger: AppLogger) {}

  intercept(context: ExecutionContext, next: CallHandler) {
    return next.handle().pipe(
      catchError((err) => {
        this.logger.error(
          err.message,
          err.stack,
          context.getClass().name,
        );
        return throwError(() => err);
      }),
    );
  }
}
