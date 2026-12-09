import { TestBed } from '@angular/core/testing';
import { DashboardPage } from './dashboard';

describe('DashboardPage', () => {
	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [DashboardPage],
		}).compileComponents();
	});

	it('renders the dashboard heading', () => {
		const fixture = TestBed.createComponent(DashboardPage);
		fixture.detectChanges();

		expect(fixture.nativeElement.querySelector('h1')?.textContent).toBe('Dashboard');
	});
});