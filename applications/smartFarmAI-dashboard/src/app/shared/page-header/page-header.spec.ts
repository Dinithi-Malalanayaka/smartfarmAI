import { TestBed } from '@angular/core/testing';
import { PageHeader } from './page-header';

describe('PageHeader', () => {
	it('opens the user menu and emits sign out when selected', async () => {
		await TestBed.configureTestingModule({
			imports: [PageHeader],
		}).compileComponents();

		const fixture = TestBed.createComponent(PageHeader);
		fixture.componentRef.setInput('title', 'Dashboard');
		const signOut = vi.fn();
		fixture.componentInstance.signOut.subscribe(signOut);
		fixture.detectChanges();

		const details = fixture.nativeElement.querySelector('details') as HTMLDetailsElement;
		const summary = fixture.nativeElement.querySelector('summary') as HTMLElement;
		summary.click();
		fixture.detectChanges();

		expect(details.open).toBe(true);
		(fixture.nativeElement.querySelector('.user-menu-panel button') as HTMLButtonElement).click();
		fixture.detectChanges();

		expect(signOut).toHaveBeenCalledOnce();
		expect(details.open).toBe(false);
	});
});