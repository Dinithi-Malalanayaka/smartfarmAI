import { Component } from '@angular/core';
import { PageHeader } from '../shared/page-header/page-header';

@Component({
	imports: [PageHeader],
	selector: 'app-notifications-page',
	standalone: true,
	styleUrl: './notifications.css',
	templateUrl: './notifications.html',
})
export class NotificationsPage {}