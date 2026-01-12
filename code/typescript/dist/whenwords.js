"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.timeago = timeago;
exports.duration = duration;
exports.parse_duration = parse_duration;
exports.human_date = human_date;
exports.date_range = date_range;
const SECOND = 1;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;
const MONTH = 30 * DAY;
const YEAR = 365 * DAY;
const WEEKDAYS = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
];
const MONTHS = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
];
function toTimestamp(value) {
    if (typeof value === "number") {
        if (!Number.isFinite(value)) {
            throw new Error("Invalid timestamp");
        }
        return value;
    }
    if (typeof value === "string") {
        const ms = Date.parse(value);
        if (Number.isNaN(ms)) {
            throw new Error("Invalid timestamp");
        }
        return ms / 1000;
    }
    if (value instanceof Date) {
        const ms = value.getTime();
        if (Number.isNaN(ms)) {
            throw new Error("Invalid timestamp");
        }
        return ms / 1000;
    }
    throw new Error("Invalid timestamp");
}
function roundHalfUp(value) {
    return Math.floor(value + 0.5);
}
function pluralize(unit, value) {
    return value === 1 ? unit : `${unit}s`;
}
function getUtcParts(timestamp) {
    const date = new Date(timestamp * 1000);
    return {
        year: date.getUTCFullYear(),
        month: date.getUTCMonth(),
        day: date.getUTCDate(),
        weekday: date.getUTCDay(),
    };
}
function getUtcDayStart(timestamp) {
    const { year, month, day } = getUtcParts(timestamp);
    return Date.UTC(year, month, day);
}
function timeago(timestamp, reference) {
    const target = toTimestamp(timestamp);
    const ref = reference === undefined ? target : toTimestamp(reference);
    const diff = ref - target;
    const absDiff = Math.abs(diff);
    if (absDiff < 45) {
        return "just now";
    }
    const isFuture = diff < 0;
    let value = 0;
    let unit = "";
    if (absDiff < 90) {
        value = 1;
        unit = "minute";
    }
    else if (absDiff < 45 * MINUTE) {
        value = roundHalfUp(absDiff / MINUTE);
        unit = "minute";
    }
    else if (absDiff < 90 * MINUTE) {
        value = 1;
        unit = "hour";
    }
    else if (absDiff < 22 * HOUR) {
        value = roundHalfUp(absDiff / HOUR);
        unit = "hour";
    }
    else if (absDiff < 36 * HOUR) {
        value = 1;
        unit = "day";
    }
    else if (absDiff < 26 * DAY) {
        value = roundHalfUp(absDiff / DAY);
        unit = "day";
    }
    else if (absDiff < 46 * DAY) {
        value = 1;
        unit = "month";
    }
    else if (absDiff < 320 * DAY) {
        value = roundHalfUp(absDiff / (YEAR / 12));
        unit = "month";
    }
    else if (absDiff < 548 * DAY) {
        value = 1;
        unit = "year";
    }
    else {
        value = roundHalfUp(absDiff / YEAR);
        unit = "year";
    }
    const label = pluralize(unit, value);
    return isFuture ? `in ${value} ${label}` : `${value} ${label} ago`;
}
function duration(seconds, options = {}) {
    if (!Number.isFinite(seconds) || seconds < 0) {
        throw new Error("Invalid duration");
    }
    const compact = options.compact ?? false;
    const maxUnits = options.max_units ?? 2;
    if (seconds === 0) {
        return compact ? "0s" : "0 seconds";
    }
    const units = [
        { name: "year", seconds: YEAR, short: "y" },
        { name: "month", seconds: MONTH, short: "mo" },
        { name: "day", seconds: DAY, short: "d" },
        { name: "hour", seconds: HOUR, short: "h" },
        { name: "minute", seconds: MINUTE, short: "m" },
        { name: "second", seconds: SECOND, short: "s" },
    ];
    let remaining = seconds;
    let startIndex = units.findIndex((unit) => remaining >= unit.seconds);
    if (startIndex === -1) {
        startIndex = units.length - 1;
    }
    const selectedUnits = units.slice(startIndex, Math.min(units.length, startIndex + Math.max(1, maxUnits)));
    const parts = [];
    for (let i = 0; i < selectedUnits.length; i += 1) {
        const unit = selectedUnits[i];
        const raw = remaining / unit.seconds;
        const value = Math.floor(raw);
        parts.push({ unit, value });
        remaining -= value * unit.seconds;
    }
    if (parts.every((part) => part.value === 0)) {
        return compact ? "0s" : "0 seconds";
    }
    const rendered = parts
        .filter((part) => part.value !== 0)
        .map((part) => {
        if (compact) {
            return `${part.value}${part.unit.short}`;
        }
        return `${part.value} ${pluralize(part.unit.name, part.value)}`;
    });
    return compact ? rendered.join(" ") : rendered.join(", ");
}
function parse_duration(input) {
    if (typeof input !== "string") {
        throw new Error("Invalid duration string");
    }
    const trimmed = input.trim();
    if (trimmed.length === 0) {
        throw new Error("Invalid duration string");
    }
    const colonMatch = trimmed.match(/^\d+(?::\d{1,2}){1,2}$/);
    if (colonMatch) {
        const parts = trimmed.split(":").map((part) => Number(part));
        if (parts.some((value) => Number.isNaN(value) || value < 0)) {
            throw new Error("Invalid duration string");
        }
        if (parts.length === 2) {
            const [hours, minutes] = parts;
            return hours * HOUR + minutes * MINUTE;
        }
        if (parts.length === 3) {
            const [hours, minutes, seconds] = parts;
            return hours * HOUR + minutes * MINUTE + seconds;
        }
    }
    const unitSeconds = {
        s: SECOND,
        sec: SECOND,
        secs: SECOND,
        second: SECOND,
        seconds: SECOND,
        m: MINUTE,
        min: MINUTE,
        mins: MINUTE,
        minute: MINUTE,
        minutes: MINUTE,
        h: HOUR,
        hr: HOUR,
        hrs: HOUR,
        hour: HOUR,
        hours: HOUR,
        d: DAY,
        day: DAY,
        days: DAY,
        w: 7 * DAY,
        wk: 7 * DAY,
        wks: 7 * DAY,
        week: 7 * DAY,
        weeks: 7 * DAY,
    };
    const matches = trimmed.match(/-?\d+(?:\.\d+)?\s*[a-zA-Z]+/g);
    if (!matches) {
        throw new Error("Invalid duration string");
    }
    let totalSeconds = 0;
    for (const match of matches) {
        const parsed = match.match(/(-?\d+(?:\.\d+)?)\s*([a-zA-Z]+)/);
        if (!parsed) {
            continue;
        }
        const value = Number(parsed[1]);
        const unitKey = parsed[2].toLowerCase();
        if (!Number.isFinite(value) || value < 0) {
            throw new Error("Invalid duration string");
        }
        const secondsPerUnit = unitSeconds[unitKey];
        if (!secondsPerUnit) {
            throw new Error("Invalid duration string");
        }
        totalSeconds += value * secondsPerUnit;
    }
    if (totalSeconds < 0) {
        throw new Error("Invalid duration string");
    }
    return totalSeconds;
}
function human_date(timestamp, reference) {
    const target = toTimestamp(timestamp);
    const ref = reference === undefined ? target : toTimestamp(reference);
    const targetParts = getUtcParts(target);
    const refParts = getUtcParts(ref);
    const targetDayStart = getUtcDayStart(target);
    const refDayStart = getUtcDayStart(ref);
    const diffDays = Math.trunc((targetDayStart - refDayStart) / (DAY * 1000));
    if (targetParts.year === refParts.year &&
        targetParts.month === refParts.month &&
        targetParts.day === refParts.day) {
        return "Today";
    }
    if (diffDays === -1) {
        return "Yesterday";
    }
    if (diffDays === 1) {
        return "Tomorrow";
    }
    if (diffDays < 0 && diffDays >= -6) {
        return `Last ${WEEKDAYS[targetParts.weekday]}`;
    }
    if (diffDays > 0 && diffDays <= 6) {
        return `This ${WEEKDAYS[targetParts.weekday]}`;
    }
    const monthName = MONTHS[targetParts.month];
    if (targetParts.year === refParts.year) {
        return `${monthName} ${targetParts.day}`;
    }
    return `${monthName} ${targetParts.day}, ${targetParts.year}`;
}
function date_range(start, end) {
    let startTs = toTimestamp(start);
    let endTs = toTimestamp(end);
    if (startTs > endTs) {
        const temp = startTs;
        startTs = endTs;
        endTs = temp;
    }
    const startParts = getUtcParts(startTs);
    const endParts = getUtcParts(endTs);
    const startMonth = MONTHS[startParts.month];
    const endMonth = MONTHS[endParts.month];
    const sameDay = startParts.year === endParts.year &&
        startParts.month === endParts.month &&
        startParts.day === endParts.day;
    if (sameDay) {
        return `${startMonth} ${startParts.day}, ${startParts.year}`;
    }
    const sameMonth = startParts.year === endParts.year &&
        startParts.month === endParts.month;
    if (sameMonth) {
        return `${startMonth} ${startParts.day}–${endParts.day}, ${startParts.year}`;
    }
    const sameYear = startParts.year === endParts.year;
    if (sameYear) {
        return `${startMonth} ${startParts.day} – ${endMonth} ${endParts.day}, ${startParts.year}`;
    }
    return `${startMonth} ${startParts.day}, ${startParts.year} – ${endMonth} ${endParts.day}, ${endParts.year}`;
}
