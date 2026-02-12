import { Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { Login } from './auth/login/login';
import { Register } from './auth/register/register';
import { ChooseRole } from './choose-role/choose-role';
import { StudentDashboard } from './student-dashboard/student-dashboard';
import { FacultyDashboard } from './faculty-dashboard/faculty-dashboard';
import { authGuard } from './auth.guard';

export const routes: Routes = [
    { path: '', component: Dashboard },
    { path: 'login', component: Login },
    { path: 'register', component: Register },
    { path: 'choose-role', component: ChooseRole, canActivate: [authGuard] },
    { path: 'student-dashboard', component: StudentDashboard, canActivate: [authGuard] },
    { path: 'faculty-dashboard', component: FacultyDashboard, canActivate: [authGuard] },
    { path: '**', redirectTo: '' }
];
