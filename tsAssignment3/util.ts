export function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export function logMessage(message: string): void {
  console.log(`Log message: ${message}`);
}
