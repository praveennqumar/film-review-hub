import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { ResponseInterceptor } from './common/interceptors/response.interceptor';
import cookieParser from 'cookie-parser';
import { AppLogger } from './logger/app.logger';
import { RequestLoggerMiddleware } from './logger/request-logger.middleware';
import { ErrorLoggingInterceptor } from './logger/error-logging.interceptor';
import { SwaggerModule,DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    bufferLogs: true,
  });

  const logger = app.get(AppLogger);
  logger.setContext('Bootstrap');

  app.useLogger(logger);

  app.useGlobalInterceptors(new ErrorLoggingInterceptor(logger));
  app.useGlobalInterceptors(new ResponseInterceptor());

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
    }),
  );

  // app.useGlobalInterceptors(new ResponseInterceptor());

  app.use(cookieParser());

  // Swagger Configuration
const config = new DocumentBuilder()
  .setTitle('Capstone Project API')
  .setDescription('API documentation')
  .setVersion('2.0')
  .addBearerAuth(
    { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' },
    'jwt-auth', // <-- security name (use same name below)
  )

  .build();

const document = SwaggerModule.createDocument(app, config);
SwaggerModule.setup('apis', app, document);

  await app.listen(process.env.PORT ?? 3000);
}

bootstrap();
