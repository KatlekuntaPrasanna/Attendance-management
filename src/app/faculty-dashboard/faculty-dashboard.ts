import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-faculty-dashboard',
  standalone: true,
  imports: [FormsModule, NgFor, NgIf],
  template: `
<div class="layout">

  <!-- SIDEBAR -->
  <aside class="sidebar">
    <h1 class="logo">🧑‍🏫 Faculty</h1>
    <ul>
      <li (click)="setSection('home')" [class.active]="section==='home'">🏠 Home</li>
      <li (click)="setSection('attendance')" [class.active]="section==='attendance'">📋 Mark Attendance</li>
      <li (click)="setSection('students')" [class.active]="section==='students'">📊 Student Stats</li>
      <li (click)="setSection('profile')" [class.active]="section==='profile'">👤 Profile</li>
      <li class="logout" (click)="logout()">🚪 Logout</li>
    </ul>
  </aside>

  <!-- CONTENT -->
  <main class="content">

    <!-- HOME -->
    <div *ngIf="section==='home'">
      <h2>Welcome, {{ facultyName }} 👋</h2>

      <div class="home-cards">
        <div class="card">
          <h3>Subjects Handling</h3>
          <p>{{ facultySubjects.length }}</p>
        </div>

        <div class="card">
          <h3>Selected Subject</h3>
          <p>{{ selectedSubject }}</p>
        </div>

        <div class="card">
          <h3>Total Records</h3>
          <p>{{ subjectAttendance.length }}</p>
        </div>
      </div>
    </div>

    <!-- MARK ATTENDANCE -->
    <div *ngIf="section==='attendance'">
      <h2>📋 Mark Attendance</h2>

      <label>Select Subject</label>
      <select [(ngModel)]="selectedSubject" (change)="onSubjectChange()">
        <option *ngFor="let sub of facultySubjects" [value]="sub">
          {{ sub }}
        </option>
      </select>

      <label>Student Roll No</label>
      <input [(ngModel)]="rollNo" (input)="fetchStudentName()">

      <label>Student Name</label>
      <input [value]="studentName" disabled>

      <label>Status</label>
      <select [(ngModel)]="status">
        <option>Present</option>
        <option>Absent</option>
      </select>

      <button (click)="markAttendance()">Submit Attendance</button>
    </div>

    <!-- STUDENT ANALYTICS -->
    <div *ngIf="section==='students'">
      <h2>📊 Student Attendance — {{ selectedSubject }}</h2>

      <label>Select Subject</label>
      <select [(ngModel)]="selectedSubject" (change)="onSubjectChange()">
        <option *ngFor="let sub of facultySubjects" [value]="sub">
          {{ sub }}
        </option>
      </select>

      <div class="edit-attendance">
        <button (click)="toggleEditForm()" class="edit-btn-top">✏️ Edit Attendance</button>

        <div *ngIf="showEditForm" class="edit-form">
          <label>Enter Roll No</label>
          <input [(ngModel)]="editRollNo" placeholder="Roll No">

          <label>Status</label>
          <select [(ngModel)]="editStatus">
            <option value="Present">Present</option>
            <option value="Absent">Absent</option>
          </select>

          <button (click)="updateAttendance()">Update</button>
        </div>
      </div>

      <!-- Your existing table -->
      <table *ngIf="studentStats.length > 0">
        <tr>
          <th>Roll No</th>
          <th>Name</th>
          <th>Total</th>
          <th>Present</th>
          <th>Absent</th>
          <th>%</th>
          <th>Status</th>
        </tr>

        <tr *ngFor="let s of studentStats">
          <td>{{ s.rollNo }}</td>
          <td>{{ s.username }}</td>
          <td>{{ s.total }}</td>
          <td>{{ s.present }}</td>
          <td>{{ s.absent }}</td>
          <td>{{ s.percent }}%</td>
          <td>
            <span [class.good]="s.percent>=75" [class.low]="s.percent<75">
              {{ s.percent>=75 ? 'Good' : 'Low' }}
            </span>
          </td>
        </tr>
      </table>

    </div>

    <!-- PROFILE -->
    <div *ngIf="section==='profile'" class="profile-section">
      <h2 class="profile-title">👤 Faculty Profile</h2>

      <div class="profile-card">
        <div class="avatar">{{ facultyName.charAt(0) }}</div>

        <div class="profile-info">
          <h3>{{ facultyName }}</h3>
          <p class="email">{{ facultyEmail }}</p>

          <div class="subjects">
            <h4>Subjects Handling</h4>
            <ul>
              <li *ngFor="let sub of facultySubjects">📘 {{ sub }}</li>
            </ul>
          </div>
        </div>
      </div>
    </div>

  </main>
</div>
`,
  styles: [`
/* ================= BASE LAYOUT ================= */
.layout {
  display: flex;
  min-height: 100vh;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background: #f5f7fb;
}

/* ================= SIDEBAR ================= */
.sidebar {
  width: 240px;
  background: linear-gradient(180deg, #2c1a4a, #1b0f30);
  color: white;
  padding: 25px 0;
  position: fixed;
  height: 100vh;
  box-shadow: 4px 0 20px rgba(0,0,0,0.25);
}

.logo {
  text-align: center;
  margin-bottom: 30px;
  font-weight: 600;
  letter-spacing: 1px;
  color: #d9b8ff;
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
  background: rgba(217,184,255,0.15);
  padding-left: 30px;
}

.active {
  background: rgba(217,184,255,0.25);
  border-left: 4px solid #d9b8ff;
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
  background: #f5f7fb;
}

h2 {
  color: #2c1a4a;
  margin-bottom: 20px;
}

h3 {
  color: #2c1a4a;
}

/* ================= HOME DASHBOARD ================= */
.home-cards {
  display: flex;
  gap: 25px;
  flex-wrap: wrap;
  margin-top: 25px;
}

.card {
  background: white;
  padding: 25px;
  border-radius: 14px;
  box-shadow: 0 10px 25px rgba(0,0,0,0.08);
  min-width: 220px;
  text-align: center;
  transition: 0.3s;
}

.card:hover {
  transform: translateY(-5px);
}

.card p {
  font-size: 24px;
  font-weight: 600;
  color: #6f42c1;
}

/* ================= FORMS ================= */
label {
  display: block;
  margin-top: 15px;
  font-weight: 600;
  color: #2c1a4a;
}

input,
select {
  display: block;
  width: 280px;
  padding: 10px;
  margin-top: 6px;
  border-radius: 8px;
  border: 1px solid #c9b8e6;
  outline: none;
  font-size: 14px;
  background: white;
}

input:focus,
select:focus {
  border-color: #6f42c1;
  box-shadow: 0 0 0 2px rgba(111,66,193,0.15);
}

button {
  margin-top: 20px;
  padding: 10px 22px;
  background: linear-gradient(135deg, #6f42c1, #8e5cf7);
  color: white;
  border: none;
  font-weight: 600;
  border-radius: 10px;
  cursor: pointer;
  transition: 0.3s;
}

button:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 18px rgba(0,0,0,0.2);
}

/* ================= TABLE ================= */
table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 25px;
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 10px 25px rgba(0,0,0,0.08);
}

th {
  background: #2c1a4a;
  color: white;
  padding: 12px;
  font-weight: 500;
}

td {
  padding: 12px;
  text-align:center;
  border-bottom: 1px solid #eee;
  color: #2c1a4a;
}

tr:hover {
  background: #f5f2ff;
}

.good {
  color: #28a745;
  font-weight: 600;
}

.low {
  color: #dc3545;
  font-weight: 600;
}

/* ================= PROFILE ================= */
.profile-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 20px;
}

.profile-title {
  margin-bottom: 20px;
  font-weight: 600;
  color: #2c1a4a;
}

.profile-card {
  display: flex;
  gap: 25px;
  align-items: center;
  background: white;
  padding: 30px 35px;
  border-radius: 18px;
  box-shadow: 0 15px 35px rgba(0,0,0,0.08);
  max-width: 650px;
  width: 100%;
  transition: 0.3s;
}

.profile-card:hover {
  transform: translateY(-5px);
}

.avatar {
  width: 90px;
  height: 90px;
  background: linear-gradient(135deg, #583797, #905cf1);
  color: white;
  font-size: 36px;
  font-weight: bold;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.profile-info h3 {
  margin: 0;
  font-size: 22px;
  color: #2c1a4a;
}

.profile-info .email {
  margin: 6px 0 15px;
  color: #3d07a1;
  font-size: 14px;
}

.subjects h4 {
  margin-bottom: 8px;
  font-size: 15px;
  color: #2c1a4a;
}

.subjects ul {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.subjects li {
  background: #efe7ff;
  padding: 7px 14px;
  border-radius: 20px;
  font-size: 13px;
  color: #2c1a4a;
  border: 1px solid #c9b8e6;
}
  .edit-attendance {
  margin-bottom: 20px;
}

.edit-btn-top {
  padding: 10px 20px;
  border-radius: 8px;
  background: #6f42c1;
  color: white;
  border: none;
  cursor: pointer;
}

.edit-form {
  margin-top: 15px;
  display: flex;
  gap: 10px;
  align-items: center;
}

.edit-form input, .edit-form select {
  padding: 8px 10px;
  border-radius: 6px;
  border: 1px solid #c9b8e6;
}

.edit-form button {
  background: #d4af37;
  color: #0b1f3a;
  padding: 8px 14px;
  border-radius: 6px;
  border: none;
  cursor: pointer;
}


`]
})
export class FacultyDashboard implements OnInit {

  // ✅ MASTER SUBJECT LIST (NOW INSIDE CLASS)
  allSubjects: string[] = [
    'Java', 'Python', 'CN', 'DE', 'DM', 'COE', 'IoT', 'Cloud Computing',
    'AI & ML', 'C#', 'C++', 'DSA', 'ACD', 'LP', 'OS',
    'Web Development', 'FSD', 'COSM'
  ];

  section: 'home' | 'attendance' | 'students' | 'profile' = 'home';

  rollNo = '';
  studentName = '';
  status = 'Present';

  facultyName = '';
  facultyEmail = '';
  facultySubjects: string[] = [];
  selectedSubject = '';

  attendance: any[] = [];
  subjectAttendance: any[] = [];
  studentStats: any[] = [];

  ngOnInit() {

    const loggedIn = JSON.parse(localStorage.getItem('loggedInUser') || '{}');
    const users = JSON.parse(localStorage.getItem('users') || '[]');

    // Find full faculty record from users list
    const facultyData = users.find((u: any) =>
      u.email === loggedIn.email && u.role === 'faculty'
    );

    if (facultyData) {
      this.facultyName = facultyData.username || 'Faculty';
      this.facultyEmail = facultyData.email || 'Not Provided';
      this.facultySubjects = facultyData.subjects || [];
    } else {
      this.facultyName = 'Faculty';
      this.facultyEmail = 'Not Provided';
      this.facultySubjects = [];
    }

    // Set first subject as default
    this.selectedSubject = this.facultySubjects.length > 0
      ? this.facultySubjects[0]
      : '';

    this.attendance = JSON.parse(localStorage.getItem('attendance') || '[]');

    this.filterSubjectRecords();
    this.generateAnalytics();
  }

  setSection(sec: any) { this.section = sec; }

  logout() {
    localStorage.removeItem('loggedInUser');
    window.location.href = '/login';
  }
  showEditForm = false;
  editRollNo = '';
  editStatus = 'Present';

  toggleEditForm() {
    this.showEditForm = !this.showEditForm;
  }

  updateAttendance() {
    if (!this.editRollNo) return alert('Enter Roll No');

    const today = new Date().toLocaleDateString('en-GB');

    const record = this.attendance.find((r: any) =>
      r.rollNo === this.editRollNo &&
      r.subject === this.selectedSubject &&
      r.date === today
    );

    if (!record) return alert('Attendance record not found for today');

    record.status = this.editStatus;
    localStorage.setItem('attendance', JSON.stringify(this.attendance));

    // Refresh table & analytics
    this.filterSubjectRecords();
    this.generateAnalytics();

    alert(`Attendance updated for Roll No: ${this.editRollNo}`);

    // Clear form
    this.editRollNo = '';
    this.editStatus = 'Present';
    this.showEditForm = false;
  }



  fetchStudentName() {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const student = users.find((u: any) => u.rollNo === this.rollNo && u.role === 'student');
    this.studentName = student ? student.username : '';
  }

  markAttendance() {
    if (!this.rollNo) return alert('Enter roll number');

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const student = users.find((u: any) => u.rollNo === this.rollNo && u.role === 'student');
    if (!student) return alert('Student not found');

    const today = new Date().toLocaleDateString('en-GB');

    const alreadyMarked = this.attendance.find((r: any) =>
      r.rollNo === this.rollNo &&
      r.subject === this.selectedSubject &&
      r.date === today
    );

    if (alreadyMarked) return alert('Attendance already marked today');

    this.attendance.push({
      rollNo: this.rollNo,
      username: student.username,
      subject: this.selectedSubject,
      facultyName: this.facultyName,
      date: today,
      status: this.status
    });

    localStorage.setItem('attendance', JSON.stringify(this.attendance));

    this.rollNo = '';
    this.studentName = '';
    this.status = 'Present';

    this.filterSubjectRecords();
    this.generateAnalytics();
  }

  onSubjectChange() {
    this.filterSubjectRecords();
    this.generateAnalytics();
  }

  filterSubjectRecords() {
    this.subjectAttendance = this.attendance.filter(r => r.subject === this.selectedSubject);
  }

  generateAnalytics() {
    const map: any = {};

    this.subjectAttendance.forEach(r => {
      if (!map[r.rollNo]) {
        map[r.rollNo] = { rollNo: r.rollNo, username: r.username, total: 0, present: 0, absent: 0, percent: 0 };
      }
      map[r.rollNo].total++;
      r.status === 'Present' ? map[r.rollNo].present++ : map[r.rollNo].absent++;
    });

    this.studentStats = Object.values(map).map((s: any) => {
      s.percent = Math.round((s.present / s.total) * 100);
      return s;
    });
  }
}
