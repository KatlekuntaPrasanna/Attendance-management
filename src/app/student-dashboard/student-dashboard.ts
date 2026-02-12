import {
  Component,
  OnInit,
  AfterViewInit,
  OnDestroy,
  ViewChildren,
  QueryList,
  ElementRef
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ViewChild } from '@angular/core';
import Chart from 'chart.js/auto';

/* ================= Interfaces ================= */
interface AttendanceRecord {
  rollNo: string;
  subject: string;
  facultyName?: string;
  date: string;
  status: 'Present' | 'Absent';
}

interface User {
  name: string;
  rollNo: string;
  email?: string;
}

@Component({
  selector: 'app-student-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
<div class="layout">

  <!-- SIDEBAR -->
  <aside class="sidebar">
    <h1 class="logo">🎓 Student</h1>
    <ul>
      <li (click)="setSection('home')" [class.active]="section==='home'">🏠 Home</li>
      <li (click)="setSection('attendance')" [class.active]="section==='attendance'">📊 Attendance</li>
      <li (click)="setSection('subjects')" [class.active]="section==='subjects'">📚 Subjects</li>
      <li (click)="setSection('profile')" [class.active]="section==='profile'">👤 Profile</li>
      <li class="logout" (click)="logout()">🚪 Logout</li>
    </ul>
  </aside>

  <!-- MAIN CONTENT -->
  <main class="content">

    <!-- HOME -->
    <div *ngIf="section==='home'">
      <h2>Welcome, {{ user.name }} 👋</h2>

      <div class="overall-chart-card">
        <h3>Overall Attendance Overview</h3>
        <div class="overall-chart-container">
          <canvas #overallChartCanvas></canvas>
        </div>
      </div>

      <div class="home-cards">
        <div class="home-card">
          <h3>Total Subjects</h3>
          <p>{{ subjects.length }}</p>
        </div>

        <div class="home-card">
          <h3>Overall Attendance</h3>
          <p>{{ getOverallAttendance() }}%</p>
        </div>

        <div class="home-card warning-card" *ngIf="lowAttendanceWarning">
          <h3>⚠ Warning</h3>
          <p>Attendance below 75%</p>
        </div>
      </div>
    </div>

    <!-- ATTENDANCE -->
    <div *ngIf="section==='attendance'">
      <h2>📊 Attendance Details</h2>

      <div *ngFor="let subject of subjects" class="subject-card">
        <h3>{{ subject }} ({{ getFacultyName(subject) }})</h3>

        <div class="stats">
          <div>Total: {{ getStats(subject).total }}</div>
          <div>Present: {{ getStats(subject).present }}</div>
          <div>Absent: {{ getStats(subject).absent }}</div>
          <div>Attendance: {{ getStats(subject).presentPercentage }}%</div>
        </div>

        <div class="chart-container">
          <canvas #pieChartCanvas></canvas>
        </div>

        <table>
          <tr><th>Date</th><th>Status</th></tr>
          <tr *ngFor="let r of getSubjectRecords(subject)">
            <td>{{ r.date }}</td>
            <td [class.present]="r.status==='Present'"
                [class.absent]="r.status==='Absent'">{{ r.status }}</td>
          </tr>
        </table>
      </div>
    </div>

    <!-- SUBJECTS -->
    <div *ngIf="section==='subjects'">
      <h2>📚 My Subjects</h2>
      <div class="subjects-grid">
        <div *ngFor="let subject of subjects" class="subject-box">
          <h3>{{ subject }}</h3>
          <p><strong>Faculty: </strong>{{ getFacultyName(subject) }}</p>
          <p><strong>Attendance: </strong>{{ getStats(subject).presentPercentage }}%</p>
        </div>
      </div>
    </div>

    <!-- PROFILE -->
<div *ngIf="section==='profile'" class="profile-section">
  <h2>👤{{user.name}} Profile</h2>

  <div class="profile-card">
    <div class="profile-header">
      <div class="avatar">{{ user.name?.charAt(0) }}</div>
        <div>
          <h3>{{ user.name }}</h3>
          <p class="role">Undergraduate • Computer Science</p>
        </div>
      </div>

      <div class="profile-details">
        <div class="detail"><span>🎓 College</span><strong>CVR College Of Engineering</strong></div>
        <div class="detail"><span>🆔 Roll No</span><strong>{{ user.rollNo }}</strong></div>
        <div class="detail"><span>🏫 Branch</span><strong>Computer Science And Engineering</strong></div>
        <div class="detail"><span>📘 Course</span><strong>Bachelor Of Technology</strong></div>
        <div class="detail"><span>📧 Email</span><strong>{{ user.email }}</strong></div>
      </div>
    </div>
  </div>

  </main>
</div>
`,
  styles: [`
.layout {
  display: flex;
  min-height: 100vh; /* allow it to grow if needed */
  overflow: hidden;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background: #f5f7fb;
}

/* ================= SIDEBAR ================= */
.sidebar {
  width: 240px;
  background: linear-gradient(180deg, #0b1f3a, #09172b);
  color: white;
  padding: 25px 0;
  position: fixed;
  height: 100vh;
  left: 0;
  top: 0;
  box-shadow: 4px 0 20px rgba(0,0,0,0.25);
}

.logo {
  text-align: center;
  margin-bottom: 30px;
  font-weight: 600;
  letter-spacing: 1px;
  color: #d4af37;
}

.sidebar ul {
  list-style: none;
  padding: 0;
}

.sidebar li {
  padding: 14px 25px;
  cursor: pointer;
  transition: 0.3s;
  font-size: 15px;
}

.sidebar li:hover {
  background: rgba(212,175,55,0.15);
  padding-left: 30px;
}

.active {
  background: rgba(212,175,55,0.25);
  border-left: 4px solid #d4af37;
}

.logout {
  margin-top: 40px;
  color: #ffb3b3;
}

/* ================= CONTENT ================= */
.content {
  flex: 1;
  padding: 40px;
  margin-left: 240px;
  min-height: 100vh; /* allow content to grow */
  overflow-y: auto;
  background: #f5f7fb;
  box-sizing: border-box; /* include padding in height calculations */
}

h2 {
  color: #0b1f3a;
  margin-bottom: 20px;
}

h3 {
  color: #0b1f3a;
}

/* ================= HOME ================= */
.home-cards {
  display: flex;
  gap: 25px;
  flex-wrap: wrap;
  margin-top: 25px;
}

.home-card {
  background: white;
  padding: 25px;
  border-radius: 14px;
  box-shadow: 0 10px 25px rgba(0,0,0,0.08);
  width: 240px;
  text-align: center;
  transition: 0.3s;
}

.home-card:hover {
  transform: translateY(-5px);
}

.home-card p {
  font-size: 24px;
  font-weight: 600;
  color: #d4af37;
}

.warning-card {
  background: #ffdacd;
  color: #856404;
}

/* ================= SUBJECTS ================= */
.subjects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 25px;
}

.subject-box {
  background: white;
  padding: 20px;
  border-radius: 14px;
  box-shadow: 0 6px 18px rgba(0,0,0,0.08);
  transition: 0.3s;
}

.subject-box:hover {
  transform: translateY(-5px);
}

.subject-box p {
  font-size: 14px;
  margin: 6px 0;
}

/* ================= ATTENDANCE ================= */
.subject-card {
  background: white;
  padding: 25px;
  border-radius: 16px;
  margin-bottom: 30px;
  box-shadow: 0 10px 25px rgba(0,0,0,0.08);
}

.stats {
  display: flex;
  gap: 30px;
  margin: 15px 0;
  font-weight: 500;
  color: #0b1f3a;
}

/* Tables */
table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 15px;
  font-size: 14px;
  background: white;
  border-radius: 8px;
  overflow: hidden;
}

th {
  background: #0b1f3a;
  color: white;
  padding: 10px;
  font-weight: 500;
  text-align: center; /* aligns header text to the left */
  vertical-align: middle; /* vertically centers text */
}

td {
  padding: 10px;
  border-bottom: 1px solid #eee;
  text-align: center; /* aligns table cell values */
  vertical-align: middle; /* vertically centers values */
}

tr:hover {
  background: #f5f7fb;
}

.present {
  color: #28a745;
  font-weight: 600;
}

.absent {
  color: #dc3545;
  font-weight: 600;
}


/* ================= PROFILE ================= */
.profile-section {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.profile-card {
  background: white;
  min-width: 520px;
  height:450px;
  border-radius: 18px;
  padding: 30px;
  box-shadow: 0 15px 35px rgba(0,0,0,0.08);
  transition: 0.3s;
}

.profile-card:hover {
  transform: translateY(-5px);
}

.profile-header {
  display: flex;
  align-items: center;
  gap: 20px;
  border-bottom: 1px solid #eee;
  padding-bottom: 18px;
  margin-bottom: 20px;
}

.avatar {
  width: 75px;
  height: 75px;
  border-radius: 50%;
  background: linear-gradient(135deg, #0b1f3a, #09172b);
  color: #d4af37;
  font-size: 28px;
  font-weight: bold;
  display: flex;
  align-items: center;
  justify-content: center;
}

.role {
  color: #d4af37;
  font-size: 14px;
}

.profile-details {
  display: grid;
  gap: 14px;
}

.detail {
  display: flex;
  justify-content: space-between;
  background: #f5f7fb;
  padding: 12px 16px;
  border-radius: 10px;
  font-size: 14px;
}

.detail span {
  color: #0b1f3a;
  font-weight: 500;
}

.detail strong {
  color: #0b1f3a;
}

/* ================= CHART CARDS ================= */
.overall-chart-card {
  background: white;
  padding: 25px;
  border-radius: 18px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.08);
  text-align: center;
  margin: 25px 0;
}
`]
})
export class StudentDashboard implements OnInit, AfterViewInit, OnDestroy {

  section: 'home' | 'attendance' | 'subjects' | 'profile' = 'home';

  attendance: AttendanceRecord[] = [];
  subjects: string[] = [];
  user: User = { name: '', rollNo: '', email: '' };

  lowAttendanceWarning = false;

  @ViewChildren('pieChartCanvas') pieChartsRef!: QueryList<ElementRef<HTMLCanvasElement>>;
  charts: Chart[] = [];
  @ViewChild('overallChartCanvas') overallChartRef!: ElementRef<HTMLCanvasElement>;
  overallChart!: Chart;

  ngOnInit() {
    const storedUser = JSON.parse(localStorage.getItem('loggedInUser') || '{}');

    this.user = {
      name: storedUser.name || storedUser.username || 'Student',
      rollNo: storedUser.rollNo || '',
      email: storedUser.email || ''
    };

    const all: AttendanceRecord[] = JSON.parse(localStorage.getItem('attendance') || '[]');
    this.attendance = all.filter(a => a.rollNo === this.user.rollNo);
    this.subjects = [...new Set(this.attendance.map(a => a.subject))];
    this.lowAttendanceWarning = this.getOverallAttendance() < 75;
  }

  ngAfterViewInit() {
    setTimeout(() => {
      this.loadCharts();
      this.loadOverallChart();
    });
  }
  ngOnDestroy() {
    this.charts.forEach(c => c.destroy());
    if (this.overallChart) this.overallChart.destroy();
  }

  setSection(sec: any) {
    this.section = sec;
    setTimeout(() => {
      this.loadCharts();
      if (sec === 'home') {
        this.loadOverallChart();
      }
    });
  }

  logout() { localStorage.removeItem('loggedInUser'); window.location.href = '/login'; }

  getSubjectRecords(subject: string) { return this.attendance.filter(a => a.subject === subject); }
  loadOverallChart() {
    if (!this.overallChartRef) return;

    const ctx = this.overallChartRef.nativeElement.getContext('2d');
    if (!ctx) return;

    const total = this.attendance.length;
    const present = this.attendance.filter(r => r.status === 'Present').length;
    const absent = total - present;

    if (this.overallChart) this.overallChart.destroy();

    this.overallChart = new Chart(ctx, {
      type: 'doughnut',   // nicer than pie for dashboards
      data: {
        labels: ['Present', 'Absent'],
        datasets: [{
          data: [present, absent],
          backgroundColor: ['#28a745', '#dc3545'],
          borderWidth: 1
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '65%',   // donut hole
        plugins: {
          legend: { position: 'bottom' }
        }
      }
    });
  }

  getStats(subject: string) {
    const records = this.getSubjectRecords(subject);
    const total = records.length;
    const present = records.filter(r => r.status === 'Present').length;
    return {
      total,
      present,
      absent: total - present,
      presentPercentage: total ? Math.round((present / total) * 100) : 0
    };
  }

  getFacultyName(subject: string) {
    return this.attendance.find(a => a.subject === subject)?.facultyName || 'Not Assigned';
  }

  getOverallAttendance() {
    const total = this.attendance.length;
    const present = this.attendance.filter(r => r.status === 'Present').length;
    return total ? Math.round((present / total) * 100) : 0;
  }

  loadCharts() {
    this.charts.forEach(c => c.destroy());
    this.charts = [];
    this.pieChartsRef?.forEach((canvas, index) => {
      const subject = this.subjects[index];
      const stats = this.getStats(subject);
      const ctx = canvas.nativeElement.getContext('2d');
      if (!ctx) return;
      this.charts.push(new Chart(ctx, {
        type: 'pie',
        data: {
          labels: ['Present', 'Absent'],
          datasets: [{
            data: [stats.present, stats.absent],
            backgroundColor: ['#28a745', '#dc3545']
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,   // ⭐ THIS is the key
          plugins: {
            legend: {
              position: 'bottom'
            }
          }
        }
      }));

    });
  }
}
