import { Component } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NgIf, NgFor } from '@angular/common';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [RouterModule, FormsModule, NgIf, NgFor],
  template: `
  <div class="auth-container">
    <div class="bg-image"></div>

    <div class="auth-box">
      <h2>Register</h2>

      <div *ngIf="message" class="message">{{ message }}</div>

      <form (ngSubmit)="register()">

        <label>Username</label>
        <input type="text" [(ngModel)]="username" name="username" required>

        <label>Roll Number / Employee ID</label>
        <input type="text" [(ngModel)]="rollNo" name="rollNo" required>

        <label>Role</label>
        <select [(ngModel)]="role" name="role" required>
          <option value="">Select Role</option>
          <option value="student">Student</option>
          <option value="faculty">Faculty</option>
        </select>

        <!-- ✅ SUBJECT MULTI SELECT FOR FACULTY -->
        <div *ngIf="role === 'faculty'">
        <label>Select Subjects</label>

          <select multiple (change)="onSubjectSelect($event)">
            <option *ngFor="let sub of allSubjects" [value]="sub">
              {{ sub }}
            </option>
          </select>

          <p><strong>Selected:</strong> {{ selectedSubjects.join(', ') }}</p>
        </div>


        <label>Email</label>
        <input type="email" [(ngModel)]="email" name="email" required>

        <label>Password</label>
        <input type="password" [(ngModel)]="password" name="password" required>

        <label>Re-enter Password</label>
        <input type="password" [(ngModel)]="confirmPassword" name="confirmPassword" required>

        <label>Captcha</label>
        <div class="captcha-box">
          <span class="captcha-text">{{ generatedCaptcha }}</span>
          <button type="button" (click)="generateCaptcha()">⟳</button>
        </div>

        <input type="text" [(ngModel)]="captchaInput" name="captchaInput" required placeholder="Enter Captcha">

        <button type="submit">Register</button>
      </form>

      <p class="redirect">
        Already have an account? <a routerLink="/login">Login here</a>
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

/* Premium Background */
.bg-image {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(rgba(11,31,58,0.88), rgba(11,31,58,0.88)),
    url('https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?q=80&w=1600&auto=format&fit=crop');
  background-size: cover;
  background-position: center;
  z-index: 0;
}

/* Registration Card */
.auth-box {
  position: relative;
  z-index: 1;
  width: 420px;
  max-height: 90vh;
  overflow-y: auto;
  padding: 45px 40px;
  background: white;
  border-radius: 14px;
  box-shadow: 0 18px 45px rgba(0,0,0,0.25);
  text-align: center;
}

/* Title */
.auth-box h2 {
  color: #0b1f3a;
  margin-bottom: 22px;
  font-weight: 600;
  letter-spacing: 0.5px;
}

/* Labels */
label {
  display: block;
  text-align: left;
  margin: 10px 0 6px;
  font-weight: 600;
  color: #0b1f3a;
  font-size: 14px;
}

/* Inputs */
input, select {
  width: 100%;
  padding: 11px;
  border-radius: 6px;
  border: 1px solid #ddd;
  font-size: 14px;
  margin-bottom: 14px;
  transition: 0.3s;
}

input:focus, select:focus {
  outline: none;
  border-color: #d4af37;
  box-shadow: 0 0 8px rgba(212,175,55,0.35);
}

/* Multi Select */
select[multiple] {
  height: 120px;
  background: #f9fafc;
}

/* Selected Subjects Text */
p strong {
  color: #0b1f3a;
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

/* Register Button */
button[type="submit"] {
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
  margin-top: 8px;
}

button[type="submit"]:hover {
  background: #c19b2e;
  transform: translateY(-2px);
  box-shadow: 0 6px 15px rgba(212,175,55,0.4);
}

/* Redirect */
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
export class Register {

  role = '';
  username = '';
  rollNo = '';
  email = '';
  password = '';
  confirmPassword = '';

  selectedSubjects: string[] = [];   // ✅ MULTIPLE SUBJECTS

  onSubjectSelect(event: any) {
    const options = event.target.options;
    this.selectedSubjects = [];

    for (let i = 0; i < options.length; i++) {
      if (options[i].selected) {
        this.selectedSubjects.push(options[i].value);
      }
    }
  }

  allSubjects: string[] = [
    'Java', 'Python', 'CN', 'DE', 'DM', 'COE', 'IoT', 'Cloud',
    'AI & ML', 'C#', 'C++', 'DSA', 'ACD', 'LP', 'OS',
    'Web Development', 'FSD', 'COSM'
  ];

  captchaInput = '';
  generatedCaptcha = '';
  message = '';

  constructor(private router: Router) {
    this.generateCaptcha();
  }

  generateCaptcha() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    this.generatedCaptcha = Array.from({ length: 5 }, () =>
      chars.charAt(Math.floor(Math.random() * chars.length))
    ).join('');
  }

  register() {
    if (!this.role || !this.username || !this.rollNo || !this.email ||
      !this.password || !this.confirmPassword || !this.captchaInput) {
      this.message = 'Please fill all fields!';
      return;
    }

    if (this.role === 'faculty' && this.selectedSubjects.length === 0) {
      this.message = 'Faculty must select at least one subject!';
      return;
    }

    if (this.password !== this.confirmPassword) {
      this.message = 'Passwords do not match!';
      return;
    }

    if (this.captchaInput !== this.generatedCaptcha) {
      this.message = 'Captcha is incorrect!';
      this.captchaInput = '';
      this.generateCaptcha();
      return;
    }

    const users = JSON.parse(localStorage.getItem('users') || '[]');

    if (users.some((u: any) =>
      u.username === this.username ||
      u.email === this.email ||
      u.rollNo === this.rollNo
    )) {
      this.message = 'User already exists!';
      return;
    }

    users.push({
      role: this.role,
      username: this.username,
      rollNo: this.rollNo,
      email: this.email,
      password: this.password,
      subjects: this.role === 'faculty' ? this.selectedSubjects : []  // ✅ SAVE ARRAY
    });

    localStorage.setItem('users', JSON.stringify(users));
    this.message = 'Registration successful! Redirecting...';

    setTimeout(() => this.router.navigate(['/login']), 1500);
  }
}
