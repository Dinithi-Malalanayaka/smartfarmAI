import { Component } from '@angular/core';
import { PageHeader } from '../shared/page-header/page-header';

@Component({
	imports: [PageHeader],
	selector: 'app-dashboard-page',
	standalone: true,
	styleUrl: './dashboard.css',
	templateUrl: './dashboard.html',
})
export class DashboardPage {}