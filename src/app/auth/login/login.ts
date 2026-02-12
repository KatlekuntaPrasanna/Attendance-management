import { Component } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterModule, FormsModule, NgIf],
  template: `
  <div class="auth-container">
    <div class="bg-image"></div>

    <div class="auth-box">
      <h2>Login</h2>

      <div *ngIf="message" class="message">{{ message }}</div>

      <form (ngSubmit)="login()">

        <label>Role</label>
        <select [(ngModel)]="role" name="role" required>
          <option value="">Select Role</option>
          <option value="student">Student</option>
          <option value="faculty">Faculty</option>
        </select>

        <label>Username</label>
        <input type="text" [(ngModel)]="username" name="username" required>

        <div *ngIf="role === 'student'">
          <label>Roll Number</label>
          <input type="text" [(ngModel)]="rollNo" name="rollNo">
        </div>

        <label>Password</label>
        <input type="password" [(ngModel)]="password" name="password" required>

        <label>Captcha</label>
        <div class="captcha-box">
          <span class="captcha-text">{{ generatedCaptcha }}</span>
          <button type="button" (click)="generateCaptcha()">⟳</button>
        </div>

        <input type="text" [(ngModel)]="captchaInput" name="captchaInput" required placeholder="Enter Captcha">

        <button type="submit">Login</button>
      </form>

      <p class="redirect">
        Don't have an account? <a routerLink="/register">Register here</a>
      </p>
    </div>
  </div>
  `,
  styles: [`
  .auth-container {
  position: relative;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  overflow: hidden;
}

/* Premium Campus Background */
.bg-image {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(rgba(11,31,58,0.85), rgba(11,31,58,0.85)),
    url('https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1600&auto=format&fit=crop');
  background-size: cover;
  background-position: center;
  z-index: 0;
}

/* Login Card */
.auth-box {
  position: relative;
  z-index: 1;
  width: 380px;
  padding: 45px 40px;
  background: white;
  border-radius: 14px;
  box-shadow: 0 15px 40px rgba(0,0,0,0.25);
  text-align: center;
}

/* Title */
.auth-box h2 {
  color: #0b1f3a;
  margin-bottom: 25px;
  font-weight: 600;
  letter-spacing: 0.5px;
}

/* Labels */
.auth-box label {
  display: block;
  text-align: left;
  margin-bottom: 6px;
  font-weight: 600;
  color: #0b1f3a;
  font-size: 14px;
}

/* Inputs & Select */
.auth-box input,
.auth-box select {
  width: 100%;
  padding: 11px;
  margin-bottom: 16px;
  border-radius: 6px;
  border: 1px solid #ddd;
  font-size: 14px;
  transition: 0.3s;
}

.auth-box input:focus,
.auth-box select:focus {
  outline: none;
  border-color: #d4af37;
  box-shadow: 0 0 8px rgba(212,175,55,0.3);
}

/* Captcha */
.captcha-box {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 15px;
}

.captcha-text {
  font-weight: bold;
  font-size: 1.1rem;
  padding: 10px 25px;
  border-radius: 8px;
  background: #f5f7fb;
  color: #0b1f3a;
  border: 1px solid #eee;
  letter-spacing: 2px;
}

.captcha-box button {
  padding: 6px 12px;
  border-radius: 5px;
  border: none;
  background: #0b1f3a;
  color: white;
  cursor: pointer;
  transition: 0.3s;
}

.captcha-box button:hover {
  background: #09172b;
}

/* Login Button */
.auth-box button[type="submit"] {
  width: 100%;
  padding: 12px;
  background: #d4af37;
  color: #0b1f3a;
  border: none;
  border-radius: 8px;
  font-size: 15px;
  font-weight: bold;
  cursor: pointer;
  transition: 0.3s;
}

.auth-box button[type="submit"]:hover {
  background: #c19b2e;
  transform: translateY(-2px);
  box-shadow: 0 6px 15px rgba(212,175,55,0.4);
}

/* Redirect Text */
.redirect {
  margin-top: 18px;
  font-size: 14px;
}

.redirect a {
  color: #d4af37;
  font-weight: 600;
  text-decoration: none;
}

.redirect a:hover {
  text-decoration: underline;
}

/* Message */
.message {
  margin-bottom: 15px;
  padding: 10px;
  background: #f0f4ff;
  color: #0b1f3a;
  border-left: 4px solid #d4af37;
  border-radius: 4px;
  font-weight: 500;
}

  `]
})
export class Login {

  role = '';
  username = '';
  rollNo = '';
  password = '';
  captchaInput = '';
  generatedCaptcha = '';
  message = '';

  constructor(private router: Router) {
    this.generateCaptcha();
  }

  generateCaptcha() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    this.generatedCaptcha = '';
    for (let i = 0; i < 5; i++) {
      this.generatedCaptcha += chars.charAt(Math.floor(Math.random() * chars.length));
    }
  }

  login() {
    if (!this.username || !this.password || !this.captchaInput || (this.role === 'student' && !this.rollNo)) {
      this.message = 'Please fill all fields!';
      return;
    }

    if (this.captchaInput !== this.generatedCaptcha) {
      this.message = 'Captcha is incorrect!';
      this.captchaInput = '';
      this.generateCaptcha();
      return;
    }

    const users = JSON.parse(localStorage.getItem('users') || '[]');

    const user = users.find((u: any) =>
      u.username === this.username &&
      u.password === this.password &&
      (this.role === 'faculty' || u.rollNo === this.rollNo)
    );

    if (!user) {
      this.message = 'Invalid credentials!';
      this.generateCaptcha();
      this.captchaInput = '';
      return;
    }

    // Save logged-in session
    localStorage.setItem('loggedInUser', JSON.stringify({
      username: user.username,
      rollNo: user.rollNo,
      role: user.role,
      email: user.email,
      subject: user.subject || null
    }));

    this.message = 'Login successful! Redirecting...';

    setTimeout(() => {
      if (user.role === 'faculty') {
        this.router.navigate(['/faculty-dashboard']);
      } else {
        this.router.navigate(['/student-dashboard']);
      }
    }, 1200);
  }
}


