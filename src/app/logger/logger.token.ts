// logger.token.ts
import { InjectionToken } from '@angular/core';
import { Logger } from './logger.interface';

export const LOGGER_TOKEN = new InjectionToken<Logger>('LOGGER_TOKEN');
