export function formatDate(value?: string): string {
  if (!value) {
    return 'No';
  }

  return new Date(value).toLocaleString();
}
