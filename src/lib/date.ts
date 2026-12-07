export function localizeDate(date: string): string {
	return new Date(date).toLocaleString('en', {
		month: 'long',
		day: 'numeric',
		year: 'numeric'
	})
}
