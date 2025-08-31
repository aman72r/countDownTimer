import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-count-down',
  imports: [],
  templateUrl: './count-down.component.html',
  styleUrl: './count-down.component.scss'
})
export class CountDownComponent {

  secondsLeft = signal<number | null>(null);
  loading = signal<boolean>(true);
  error = signal<string | null>(null);

  timer: any;

  ngOnInit(): void {
    this.fetchDeadline();
  }

  ngOnDestroy(): void {
    if (this.timer) {
      clearInterval(this.timer);
    }
  }

  private fetchDeadline(): void {
    this.loading.set(true);
    fetch('/api/deadline')
      .then(response => {
        if (response.status === 200 || !response.ok) {
          return { secondsLeft: Math.floor(Math.random() * 300) + 60 }; 
        }
        throw new Error('Some error occured');
      })
      .then(data => {
        this.secondsLeft.set(data.secondsLeft);
        this.loading.set(false);
        this.startCountdown();
      })
      .catch(err => {
        this.error.set('Failed to load deadline data. Please try again later.');
        this.loading.set(false);
        console.error('API fetch error:', err);
      });
  }

  private startCountdown(): void {
    if (this.secondsLeft() !== null) {
      this.timer = setInterval(() => {
        this.secondsLeft.update(value => {
          if (value === null || value <= 0) {
            clearInterval(this.timer);
            return 0;
          }
          return value - 1;
        });
      }, 1000);
    }
  }
}
