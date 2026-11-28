const dirhams = new Intl.NumberFormat("fr-MA", { style: "currency", currency: "MAD" });
const calendarDate = new Intl.DateTimeFormat("fr-MA", {
  dateStyle: "medium",
  timeZone: "Africa/Casablanca",
});

export function formatDirhams(amount: number): string {
  return dirhams.format(amount);
}

export function formatDate(date: Date): string {
  return calendarDate.format(date);
}
