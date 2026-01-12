import { Module } from '@nestjs/common';
import { AppLogger } from './app.logger';

@Module({
  providers: [AppLogger],
  exports: [AppLogger], // <- important: export it so other modules can use it
})
export class LoggerModule {}
