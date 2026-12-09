import { Routes } from '@angular/router';
import { DashboardPage } from './dashboard/dashboard';
import { NotificationsPage } from './notifications/notifications';

export const routes: Routes = [
	{ path: '', pathMatch: 'full', redirectTo: 'dashboard' },
	{ path: 'dashboard', component: DashboardPage },
	{ path: 'notifications', component: NotificationsPage },
	{ path: '**', redirectTo: 'dashboard' },
];
