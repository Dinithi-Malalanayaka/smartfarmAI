import { TestBed } from '@angular/core/testing';
import { NotificationsPage } from './notifications';

describe('NotificationsPage', () => {
	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [NotificationsPage],
		}).compileComponents();
	});

	it('renders the notification heading', () => {
		const fixture = TestBed.createComponent(NotificationsPage);
		fixture.detectChanges();

		expect(fixture.nativeElement.querySelector('h1')?.textContent).toBe('Notification');
	});
});