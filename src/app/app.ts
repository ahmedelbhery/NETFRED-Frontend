import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <div style="min-height: 100vh; background: #0a0e27;">
      <router-outlet></router-outlet>
    </div>
  `
})
export class AppComponent {}