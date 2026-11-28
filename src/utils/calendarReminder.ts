export const DISCREET_NOTIFICATION_TEXT = 'Seu momento de prática está reservado.';

function formatIcsDateLocal(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  const y = date.getFullYear();
  const m = pad(date.getMonth() + 1);
  const d = pad(date.getDate());
  const h = pad(date.getHours());
  const min = pad(date.getMinutes());
  return `${y}${m}${d}T${h}${min}00`;
}

export function downloadCalendarReminder(timeHHMM: string, productName: string): void {
  const [hoursStr, minutesStr] = timeHHMM.split(':');
  const hours = Number(hoursStr) || 20;
  const minutes = Number(minutesStr) || 0;

  const start = new Date();
  start.setHours(hours, minutes, 0, 0);
  if (start.getTime() <= Date.now()) {
    start.setDate(start.getDate() + 1);
  }
  const end = new Date(start.getTime() + 15 * 60 * 1000);

  const uid = `lembrete-${Date.now()}@pratica-confianca.local`;
  const stamp = formatIcsDateLocal(new Date());

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    `PRODID:-//${productName}//PT-BR`,
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${formatIcsDateLocal(start)}`,
    `DTEND:${formatIcsDateLocal(end)}`,
    'RRULE:FREQ=DAILY;COUNT=21',
    `SUMMARY:${DISCREET_NOTIFICATION_TEXT}`,
    `DESCRIPTION:${DISCREET_NOTIFICATION_TEXT}`,
    'BEGIN:VALARM',
    'TRIGGER:-PT0M',
    'ACTION:DISPLAY',
    `DESCRIPTION:${DISCREET_NOTIFICATION_TEXT}`,
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'lembrete-pratica.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function isBrowserNotificationSupported(): boolean {
  return typeof window !== 'undefined' && 'Notification' in window;
}

export async function requestNotificationPermissionExplicitly(): Promise<NotificationPermission | 'unsupported'> {
  if (!isBrowserNotificationSupported()) {
    return 'unsupported';
  }
  return await window.Notification.requestPermission();
}

export function showDiscreetNotification(title: string): void {
  if (!isBrowserNotificationSupported() || window.Notification.permission !== 'granted') {
    return;
  }
  new window.Notification(title, {
    body: DISCREET_NOTIFICATION_TEXT,
    tag: 'pratica-confianca-lembrete',
  });
}
