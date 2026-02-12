import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-choose-role',
  standalone: true,
  template: `
    <div class="choose-role-container">
      <h1>Redirecting to your dashboard...</h1>
    </div>
  `,
  styles: [`
    .choose-role-container {
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100vh;
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      background: linear-gradient(135deg, #74ebd5 0%, #acb6e5 100%);
      color: white;
      font-size: 2rem;
      text-align: center;
    }
  `]
})
export class ChooseRole implements OnInit {

  constructor(private router: Router) { }

  ngOnInit() {
    const user = JSON.parse(localStorage.getItem('loggedInUser') || '{}');

    if (!user || !user.role) {
      this.router.navigate(['/login']);
      return;
    }

    if (user.role === 'faculty') {
      this.router.navigate(['/faculty-dashboard']);
    } else {
      this.router.navigate(['/student-dashboard']);
    }
  }
}
