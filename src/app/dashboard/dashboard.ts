import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterModule],
  template: `
    <div class="portal-container">

  <!-- HEADER -->
  <header class="portal-header">
    <div class="logo-section">
      <span class="logo-icon">🎓</span>
      <h1>University Attendance Portal</h1>
    </div>

    <nav class="nav-links">
      <a routerLink="/login">Login</a>
      <a routerLink="/register" class="register-btn">Register</a>
    </nav>
  </header>


  <!-- HERO SECTION -->
  <section class="hero-section">
    <div class="hero-text">
      <h2>Excellence in Academic Monitoring</h2>
      <p>
        A centralized platform for students and faculty to manage attendance,
        monitor academic engagement, and maintain institutional standards.
      </p>

      <div class="hero-buttons">
        <a routerLink="/login" class="primary-btn">Get Started</a>
        <a routerLink="/register" class="secondary-btn">New Registration</a>
      </div>
    </div>
  </section>


  <!-- FEATURES SECTION -->
  <section class="features-section">
    <div class="feature-card">
      <h3>📊 Attendance Analytics</h3>
      <p>Track subject-wise and overall attendance with visual insights.</p>
    </div>

    <div class="feature-card">
      <h3>👩‍🏫 Faculty Integration</h3>
      <p>Faculty can manage and update records with institutional control.</p>
    </div>

    <div class="feature-card">
      <h3>📁 Academic Reports</h3>
      <p>Generate professional attendance reports for evaluation.</p>
    </div>
  </section>


  <!-- STATS SECTION -->
  <section class="stats-section">
    <div class="stat">
      <h2>5000+</h2>
      <p>Students Enrolled</p>
    </div>
    <div class="stat">
      <h2>120+</h2>
      <p>Faculty Members</p>
    </div>
    <div class="stat">
      <h2>98%</h2>
      <p>System Reliability</p>
    </div>
  </section>


  <!-- FOOTER -->
  <footer class="portal-footer">
    © 2026 University Attendance Portal • Academic Excellence & Integrity
  </footer>

</div>

  `,
  styles: [`
    .dashboard-container {
  display: flex;
  flex-direction: column;
  height: 100vh;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background: linear-gradient(135deg, #e3f2fd, #f8fbff);
  overflow: hidden;
}

/* Header */
.dashboard-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 18px 50px;
  background: linear-gradient(90deg, #0d6efd, #0a58ca);
  color: white;
  box-shadow: 0 3px 10px rgba(0,0,0,0.15);
  z-index: 10;
}

.dashboard-header h1 {
  font-size: 1.8rem;
  margin: 0;
}

.header-right {
  display: flex;
  gap: 15px;
}

.nav-btn {
  padding: 8px 18px;
  border-radius: 6px;
  font-weight: 600;
  text-decoration: none;
  transition: 0.3s;
}

.login {
  background: white;
  color: #0d6efd;
}

.register {
  background: #ffc107;
  color: black;
}

.nav-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.2);
}

/* Hero Section */
.hero-section {
  position: relative;
  flex: 1;
  overflow: hidden;
}

.hero-section img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: brightness(0.6);
}

/* Overlay Content */
.hero-overlay {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
  color: white;
  max-width: 700px;
  padding: 40px;
  backdrop-filter: blur(4px);
  background: rgba(3, 34, 98, 0.4);
  border-radius: 12px;
}

.hero-overlay h2 {
  font-size: 2.5rem;
  margin-bottom: 15px;
}

.hero-overlay p {
  font-size: 1.1rem;
  margin-bottom: 25px;
  line-height: 1.6;
}

/* CTA Buttons */
.hero-buttons {
  display: flex;
  justify-content: center;
  gap: 20px;
  flex-wrap: wrap;
}

.cta-btn {
  padding: 12px 28px;
  border-radius: 8px;
  font-weight: bold;
  text-decoration: none;
  transition: 0.3s;
}

.primary {
  background: #0d6efd;
  color: white;
}

.secondary {
  background: white;
  color: #0d6efd;
}

.cta-btn:hover {
  transform: scale(1.05);
  box-shadow: 0 6px 15px rgba(0,0,0,0.3);
}

/* Responsive */
@media (max-width: 768px) {
  .dashboard-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }

  .hero-overlay h2 {
    font-size: 1.8rem;
  }

  .hero-overlay p {
    font-size: 1rem;
  }
}
  .portal-container {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background: #f5f7fb;
  color: #1b2a4e;
}

/* HEADER */
.portal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 18px 60px;
  background: #0b1f3a;
  color: white;
}

.logo-section {
  display: flex;
  align-items: center;
  gap: 10px;
}

.logo-icon {
  font-size: 26px;
}

.portal-header h1 {
  font-size: 1.6rem;
  margin: 0;
}

.nav-links a {
  margin-left: 20px;
  text-decoration: none;
  color: white;
  font-weight: 500;
}

.register-btn {
  padding: 6px 14px;
  background: #d4af37;
  color: #0b1f3a;
  border-radius: 4px;
}

/* HERO */
.hero-section {
  background: linear-gradient(rgba(11,31,58,0.85), rgba(11,31,58,0.85)),
              url('https://images.shiksha.com/mediadata/images/articles/1744019588phpVCRWzS.jpeg');
  background-size: cover;
  background-position: center;
  color: white;
  text-align: center;
  padding: 100px 20px;
}

.hero-text {
  max-width: 800px;
  margin: auto;
}

.hero-text h2 {
  font-size: 2.6rem;
  margin-bottom: 20px;
}

.hero-text p {
  font-size: 1.1rem;
  line-height: 1.6;
  margin-bottom: 30px;
}

.hero-buttons {
  display: flex;
  justify-content: center;
  gap: 20px;
  flex-wrap: wrap;
}

.primary-btn {
  background: #d4af37;
  color: #0b1f3a;
  padding: 12px 28px;
  border-radius: 6px;
  font-weight: bold;
  text-decoration: none;
}

.secondary-btn {
  background: white;
  color: #0b1f3a;
  padding: 12px 28px;
  border-radius: 6px;
  font-weight: bold;
  text-decoration: none;
}

/* FEATURES */
.features-section {
  display: flex;
  justify-content: center;
  gap: 40px;
  padding: 70px 40px;
  background: white;
  flex-wrap: wrap;
}

.feature-card {
  background: #f0f4ff;
  padding: 30px;
  border-radius: 10px;
  width: 280px;
  text-align: center;
  box-shadow: 0 5px 15px rgba(0,0,0,0.08);
  transition: 0.3s;
}

.feature-card:hover {
  transform: translateY(-6px);
}

/* STATS */
.stats-section {
  display: flex;
  justify-content: center;
  gap: 60px;
  padding: 60px 20px;
  background: #0b1f3a;
  color: white;
  flex-wrap: wrap;
}

.stat h2 {
  font-size: 2.2rem;
  margin: 0;
  color: #d4af37;
}

.stat p {
  margin-top: 8px;
}

/* FOOTER */
.portal-footer {
  text-align: center;
  padding: 18px;
  background: #09172b;
  color: #aaa;
  font-size: 14px;
}

  `]
})
export class Dashboard { }