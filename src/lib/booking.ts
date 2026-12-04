import {booking} from "@/content/site";

/** Minutes that `timeZone` is ahead of UTC at a given moment (handles DST). */
export function tzOffsetMinutes(date: Date, timeZone: string) {
    const parts = new Intl.DateTimeFormat("en-US", {
        timeZone, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit",
        hour: "2-digit", minute: "2-digit", second: "2-digit",
    }).formatToParts(date);
    const get = (type: string) => Number(parts.filter((p) => p.type === type)[0].value);
    const asUtc = Date.UTC(get("year"), get("month") - 1, get("day"), get("hour"), get("minute"), get("second"));
    return Math.round((asUtc - date.getTime()) / 60000);
}

/** A wall-clock time in `timeZone` → the real moment (Date). */
export function zonedToDate(y: number, m: number, d: number, h: number, min: number, timeZone: string) {
    const guess = Date.UTC(y, m, d, h, min);
    let t = guess - tzOffsetMinutes(new Date(guess), timeZone) * 60000;
    t = guess - tzOffsetMinutes(new Date(t), timeZone) * 60000; // second pass for DST edges
    return new Date(t);
}

/** Wall-clock parts of a moment in `timeZone`. */
export function partsIn(date: Date, timeZone: string) {
    const parts = new Intl.DateTimeFormat("en-US", {
        timeZone, hourCycle: "h23", weekday: "short", year: "numeric", month: "2-digit", day: "2-digit",
        hour: "2-digit", minute: "2-digit",
    }).formatToParts(date);
    const get = (type: string) => parts.filter((p) => p.type === type)[0].value;
    const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    return {
        y: Number(get("year")), m: Number(get("month")) - 1, d: Number(get("day")),
        h: Number(get("hour")), min: Number(get("minute")), weekday: weekdays.indexOf(get("weekday")),
    };
}

const bookable = (start: Date, now: Date) =>
    start.getTime() >= now.getTime() + booking.minNoticeHours * 3600000 &&
    start.getTime() <= now.getTime() + booking.daysAhead * 86400000;

/**
 * Free slots that fall on a given calendar day in the visitor's own time zone.
 * (Company slots are generated for the surrounding days, converted, then filtered.)
 */
export function slotsForLocalDay(y: number, m: number, d: number, visitorTz: string, now = new Date()) {
    const out: Date[] = [];
    for (let shift = -1; shift <= 1; shift++) {
        const day = new Date(Date.UTC(y, m, d + shift));
        const cy = day.getUTCFullYear(), cm = day.getUTCMonth(), cd = day.getUTCDate();
        if (booking.days.indexOf(day.getUTCDay()) < 0) continue;
        for (let mins = booking.startHour * 60; mins + booking.slotMinutes <= booking.endHour * 60; mins += booking.slotMinutes) {
            const start = zonedToDate(cy, cm, cd, Math.floor(mins / 60), mins % 60, booking.timeZone);
            const local = partsIn(start, visitorTz);
            if (local.y === y && local.m === m && local.d === d && bookable(start, now)) out.push(start);
        }
    }
    return out.sort((a, b) => a.getTime() - b.getTime());
}

/** Server-side check that a requested start time is a real, open slot. */
export function isValidSlot(start: Date, now = new Date()) {
    if (isNaN(start.getTime()) || !bookable(start, now)) return false;
    const p = partsIn(start, booking.timeZone);
    const mins = p.h * 60 + p.min;
    return booking.days.indexOf(p.weekday) >= 0 &&
        mins % booking.slotMinutes === 0 &&
        mins >= booking.startHour * 60 &&
        mins + booking.slotMinutes <= booking.endHour * 60;
}

/** 20261205T103000Z */
export const icsDate = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");

export function googleCalendarLink(start: Date, title: string, details: string, location: string) {
    const end = new Date(start.getTime() + booking.slotMinutes * 60000);
    const q = new URLSearchParams({action: "TEMPLATE", text: title, dates: `${icsDate(start)}/${icsDate(end)}`, details, location});
    return `https://calendar.google.com/calendar/render?${q.toString()}`;
}
