import { EVENTS } from '../data/invitation'

type WalimaEvent = (typeof EVENTS)[number]

function formatIcsDate(d: Date): string {
  return d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z'
}

export function downloadIcs(event: WalimaEvent) {
  const end = new Date(event.date.getTime() + 3 * 60 * 60 * 1000)
  const body = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Walima Invitation//EN',
    'BEGIN:VEVENT',
    `UID:${event.id}@walima-invitation`,
    `DTSTAMP:${formatIcsDate(new Date())}`,
    `DTSTART:${formatIcsDate(event.date)}`,
    `DTEND:${formatIcsDate(end)}`,
    `SUMMARY:${event.calendarTitle}`,
    `LOCATION:${[event.location, event.locationDetail].join(', ')}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')

  const blob = new Blob([body], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `${event.id}-walima.ics`
  a.click()
  URL.revokeObjectURL(url)
}

export function googleCalendarUrl(event: WalimaEvent) {
  const end = new Date(event.date.getTime() + 3 * 60 * 60 * 1000)
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: event.calendarTitle,
    dates: `${formatGoogleDate(event.date)}/${formatGoogleDate(end)}`,
    details: `${event.displayDate} at ${event.time}`,
    location: `${event.location}, ${event.locationDetail ?? ''}`,
  })
  return `https://calendar.google.com/calendar/render?${params}`
}

function formatGoogleDate(d: Date): string {
  return d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z'
}
