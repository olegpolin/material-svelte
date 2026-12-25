/** Copies text, and tells for two seconds that it did. */
export class Copy {
	copied = $state(false);

	async write(text: string) {
		await navigator.clipboard.writeText(text);
		this.copied = true;
		setTimeout(() => (this.copied = false), 2000);
	}
}
