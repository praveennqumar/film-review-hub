import { ConsoleLogger, Injectable } from '@nestjs/common';

@Injectable()
export class AppLogger extends ConsoleLogger {
  // allow structured metadata as second param
  log(message: string, meta?: any, context?: string) {
    super.log(this.format(message, meta), context ?? this.context);
  }
  error(message: string, trace?: string, context?: string) {
    super.error(this.format(message, trace), trace, context ?? this.context);
  }
  warn(message: string, meta?: any, context?: string) {
    super.warn(this.format(message, meta), context ?? this.context);
  }
  debug(message: string, meta?: any, context?: string) {
    super.debug(this.format(message, meta), context ?? this.context);
  }

  private format(message: string, meta?: any) {
    if (!meta) return message;
    try {
      return `${message} -> ${JSON.stringify(meta)}`;
    } catch {
      return message;
    }
  }
}
