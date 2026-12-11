function formatReadingTime(totalMin: number): string {
  const hours = Math.floor(totalMin / 60);
  const minutes = totalMin % 60;

  return hours === 0
    ? `${minutes}m`
    : minutes === 0
      ? `${hours}h`
      : `${hours}h ${minutes}m`;
}

function formatDate(date: string): string {
  return new Date(date).toLocaleDateString("en-CA", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export { formatReadingTime, formatDate };
