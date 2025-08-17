import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { signal, computed, effect } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'angular-signal-example';

  theme = signal('light');

  label = this.theme();

  price = 19;
  quanity = signal(1);
  totalPrice = computed(() => this.price * this.quanity());

  constructor() {
    effect(() => {
      this.label = this.theme();
    });
    
  }

  changeQuantity(event: Event) {
    this.quanity.set((event.target as HTMLInputElement).valueAsNumber);
  }
  toggleTheme(){ 
    this.theme.update(currentvalue => currentvalue === 'light' ? 'dark' : 'light');
  }
}
