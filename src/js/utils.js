export function clampUnit(value) {
  return Math.max(0, Math.min(1, value));
}

const formatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Kolkata',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});

export function formatLocalTime(date) {
  return formatter.format(date) + ' IST';
}
