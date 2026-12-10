import { Component, computed, DestroyRef, inject, input, output, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { interval } from 'rxjs';

@Component({
	selector: 'app-page-header',
	standalone: true,
	styleUrl: './page-header.css',
	templateUrl: './page-header.html',
})
export class PageHeader {
	readonly title = input.required<string>();
	readonly signOut = output<void>();
	private readonly destroyRef = inject(DestroyRef);
	private readonly currentTime = signal(new Date());
	readonly formattedCurrentTime = computed(() => {
		const parts = new Map(
			new Intl.DateTimeFormat('en', {
				day: '2-digit',
				month: 'short',
				year: 'numeric',
				hour: '2-digit',
				minute: '2-digit',
				hour12: true,
			}).formatToParts(this.currentTime()).map(({ type, value }) => [type, value]),
		);

		return `${parts.get('day')} ${parts.get('month')} ${parts.get('year')}, ${parts.get('hour')}:${parts.get('minute')} ${parts.get('dayPeriod')}`;
	});

	constructor() {
		interval(1_000)
			.pipe(takeUntilDestroyed(this.destroyRef))
			.subscribe(() => this.currentTime.set(new Date()));
	}
}