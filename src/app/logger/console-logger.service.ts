// console-logger.service.ts
import { Injectable } from '@angular/core';
import { Logger } from './logger.interface';

@Injectable()
export class ConsoleLoggerService implements Logger {
  log(message: string): void {
    console.log('ConsoleLogger:', message);
  }
}
