// file-logger.service.ts
import { Injectable } from '@angular/core';
import { Logger } from './logger.interface';

@Injectable()
export class FileLoggerService implements Logger {
  log(message: string): void {
    console.log('FileLogger (saved to file):', message);
  }
}
