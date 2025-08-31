import { Component } from '@angular/core';
import { CountDownComponent } from "./components/count-down/count-down.component";


@Component({
  selector: 'app-root',
  imports: [CountDownComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'countdownTimer';
}
