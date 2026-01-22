import { Component ,Inject} from '@angular/core';
import { LOGGER_TOKEN } from './logger/logger.token';
import { Logger } from './logger/logger.interface';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: false,
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'testApp';

   constructor(
    @Inject(LOGGER_TOKEN) private logger: Logger
  ) {}

  log() {
    this.logger.log('Hello from service token demo!');
  }
}
