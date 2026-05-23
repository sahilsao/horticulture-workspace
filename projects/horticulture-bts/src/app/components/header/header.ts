import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  appTitle = 'My App';
  userEmail = 'john.doe@example.com';

  constructor(private router: Router) {}

  logout() {
    // your logout logic here
    this.router.navigate(['/login']);
  }
}
