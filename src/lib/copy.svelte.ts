/** Copies text, and tells for two seconds that it did. */
export class Copy {
  copied = $state(false);

  write(text: string) {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        this.copied = true;
        setTimeout(() => (this.copied = false), 2000);
      })
      // The browser can block the clipboard.
      .catch(() => {});
  }
}
