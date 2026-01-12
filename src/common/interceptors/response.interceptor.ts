import { Injectable, NestInterceptor, ExecutionContext, CallHandler, HttpException } from '@nestjs/common';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
 
export interface ResponseFormat<T> {
    success: boolean;
    data?: T;
    message?: string;
    meta?: any;
}
 
@Injectable()
export class ResponseInterceptor<T>
    implements NestInterceptor<T, ResponseFormat<T>> {
    intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
        const request = context.switchToHttp().getRequest();
        const response = context.switchToHttp().getResponse();
        const statusCode = response.statusCode;
        return next.handle().pipe(
            map(data => ({
                statusCode,
                message: true,
                timestamp: Date.now(),
                path: request.url,
                data,
            })),
 
            catchError((error) => {
                let statusCode = 500;
                let message = 'Internal Server Error';
                let errorResponse: any = error?.message || error;
 
                if (error instanceof HttpException) {
                    statusCode = error.getStatus();
                    const res = error.getResponse();
                    message = typeof res === 'string' ? res : res['message'] || message;
                } else if (error instanceof Error) {
                    message = error.message;
                }
 
                const formattedError = {
                    statusCode,
                    success: false,
                    message,
                    timestamp: Date.now(),
                    path: request.url,
                    error: errorResponse,
                };
 
                return throwError(() => new HttpException(formattedError, statusCode));
            }),
        );
    }
}