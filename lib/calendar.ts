import { wedding } from "@/lib/config";

// Config times are Kerala time (IST). Convert to UTC so guests in other
// countries get the right moment in their own calendar.
const toUtc = (local: string) =>
  new Date(`${local}+05:30`).toISOString().replace(/[-:]|\.\d{3}/g, "");

const event = {
  title: `${wedding.event.title} - ${wedding.groom} & ${wedding.bride}`,
  start: toUtc(wedding.weddingDateTime),
  end: toUtc(wedding.weddingEndDateTime),
  description: wedding.seo.description,
  location: [wedding.event.venue, wedding.event.address]
    .filter(Boolean)
    .join(", "),
};

export const ICS_PATH = "/wedding.ics";

/** Opens the Google Calendar app on most Android phones, the website elsewhere */
export const googleCalendarUrl =
  "https://calendar.google.com/calendar/render?action=TEMPLATE" +
  `&text=${encodeURIComponent(event.title)}` +
  `&dates=${event.start}/${event.end}` +
  `&details=${encodeURIComponent(event.description)}` +
  `&location=${encodeURIComponent(event.location)}`;

const escapeText = (s: string) =>
  s.replace(/[\\;,]/g, "\\$&").replace(/\r?\n/g, "\\n");

/** iCalendar lines may be at most 75 bytes; longer ones continue after "\r\n " */
function fold(line: string) {
  const encoder = new TextEncoder();
  let out = "";
  let bytes = 0;
  for (const char of Array.from(line)) {
    const size = encoder.encode(char).length;
    if (bytes + size > 75) {
      out += "\r\n ";
      bytes = 1;
    }
    out += char;
    bytes += size;
  }
  return out;
}

export function buildIcs() {
  return (
    [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Wedding Invitation//EN",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
      "BEGIN:VEVENT",
      `UID:${event.start}-wedding-invitation`,
      `DTSTAMP:${event.start}`,
      `DTSTART:${event.start}`,
      `DTEND:${event.end}`,
      `SUMMARY:${escapeText(event.title)}`,
      `DESCRIPTION:${escapeText(event.description)}`,
      `LOCATION:${escapeText(event.location)}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ]
      .map(fold)
      .join("\r\n") + "\r\n"
  );
}
