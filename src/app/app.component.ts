import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: false,
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  constructor(private router: Router) {}

  goToList(): void {
    this.router.navigate(['/missions']);
  }

  goToFilter(): void {
    this.router.navigate(['/missions/filter']);
  }
}
