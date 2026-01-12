const test = require("node:test");
const assert = require("node:assert/strict");
const { timeago, duration, parse_duration, human_date, date_range } = require("../dist/whenwords.js");

test("timeago: just now - identical timestamps", () => {
  assert.equal(timeago(1704067200, 1704067200), "just now");
});
test("timeago: just now - 30 seconds ago", () => {
  assert.equal(timeago(1704067170, 1704067200), "just now");
});
test("timeago: just now - 44 seconds ago", () => {
  assert.equal(timeago(1704067156, 1704067200), "just now");
});
test("timeago: 1 minute ago - 45 seconds", () => {
  assert.equal(timeago(1704067155, 1704067200), "1 minute ago");
});
test("timeago: 1 minute ago - 89 seconds", () => {
  assert.equal(timeago(1704067111, 1704067200), "1 minute ago");
});
test("timeago: 2 minutes ago - 90 seconds", () => {
  assert.equal(timeago(1704067110, 1704067200), "2 minutes ago");
});
test("timeago: 30 minutes ago", () => {
  assert.equal(timeago(1704065400, 1704067200), "30 minutes ago");
});
test("timeago: 44 minutes ago", () => {
  assert.equal(timeago(1704064560, 1704067200), "44 minutes ago");
});
test("timeago: 1 hour ago - 45 minutes", () => {
  assert.equal(timeago(1704064500, 1704067200), "1 hour ago");
});
test("timeago: 1 hour ago - 89 minutes", () => {
  assert.equal(timeago(1704061860, 1704067200), "1 hour ago");
});
test("timeago: 2 hours ago - 90 minutes", () => {
  assert.equal(timeago(1704061800, 1704067200), "2 hours ago");
});
test("timeago: 5 hours ago", () => {
  assert.equal(timeago(1704049200, 1704067200), "5 hours ago");
});
test("timeago: 21 hours ago", () => {
  assert.equal(timeago(1703991600, 1704067200), "21 hours ago");
});
test("timeago: 1 day ago - 22 hours", () => {
  assert.equal(timeago(1703988000, 1704067200), "1 day ago");
});
test("timeago: 1 day ago - 35 hours", () => {
  assert.equal(timeago(1703941200, 1704067200), "1 day ago");
});
test("timeago: 2 days ago - 36 hours", () => {
  assert.equal(timeago(1703937600, 1704067200), "2 days ago");
});
test("timeago: 7 days ago", () => {
  assert.equal(timeago(1703462400, 1704067200), "7 days ago");
});
test("timeago: 25 days ago", () => {
  assert.equal(timeago(1701907200, 1704067200), "25 days ago");
});
test("timeago: 1 month ago - 26 days", () => {
  assert.equal(timeago(1701820800, 1704067200), "1 month ago");
});
test("timeago: 1 month ago - 45 days", () => {
  assert.equal(timeago(1700179200, 1704067200), "1 month ago");
});
test("timeago: 2 months ago - 46 days", () => {
  assert.equal(timeago(1700092800, 1704067200), "2 months ago");
});
test("timeago: 6 months ago", () => {
  assert.equal(timeago(1688169600, 1704067200), "6 months ago");
});
test("timeago: 10 months ago - 319 days", () => {
  assert.equal(timeago(1676505600, 1704067200), "10 months ago");
});
test("timeago: 1 year ago - 320 days", () => {
  assert.equal(timeago(1676419200, 1704067200), "1 year ago");
});
test("timeago: 1 year ago - 547 days", () => {
  assert.equal(timeago(1656806400, 1704067200), "1 year ago");
});
test("timeago: 2 years ago - 548 days", () => {
  assert.equal(timeago(1656720000, 1704067200), "2 years ago");
});
test("timeago: 5 years ago", () => {
  assert.equal(timeago(1546300800, 1704067200), "5 years ago");
});
test("timeago: future - in just now (30 seconds)", () => {
  assert.equal(timeago(1704067230, 1704067200), "just now");
});
test("timeago: future - in 1 minute", () => {
  assert.equal(timeago(1704067260, 1704067200), "in 1 minute");
});
test("timeago: future - in 5 minutes", () => {
  assert.equal(timeago(1704067500, 1704067200), "in 5 minutes");
});
test("timeago: future - in 1 hour", () => {
  assert.equal(timeago(1704070200, 1704067200), "in 1 hour");
});
test("timeago: future - in 3 hours", () => {
  assert.equal(timeago(1704078000, 1704067200), "in 3 hours");
});
test("timeago: future - in 1 day", () => {
  assert.equal(timeago(1704150000, 1704067200), "in 1 day");
});
test("timeago: future - in 2 days", () => {
  assert.equal(timeago(1704240000, 1704067200), "in 2 days");
});
test("timeago: future - in 1 month", () => {
  assert.equal(timeago(1706745600, 1704067200), "in 1 month");
});
test("timeago: future - in 1 year", () => {
  assert.equal(timeago(1735689600, 1704067200), "in 1 year");
});
test("duration: zero seconds", () => {
  assert.equal(duration(0), "0 seconds");
});
test("duration: 1 second", () => {
  assert.equal(duration(1), "1 second");
});
test("duration: 45 seconds", () => {
  assert.equal(duration(45), "45 seconds");
});
test("duration: 1 minute", () => {
  assert.equal(duration(60), "1 minute");
});
test("duration: 1 minute 30 seconds", () => {
  assert.equal(duration(90), "1 minute, 30 seconds");
});
test("duration: 2 minutes", () => {
  assert.equal(duration(120), "2 minutes");
});
test("duration: 1 hour", () => {
  assert.equal(duration(3600), "1 hour");
});
test("duration: 1 hour 1 minute", () => {
  assert.equal(duration(3661), "1 hour, 1 minute");
});
test("duration: 1 hour 30 minutes", () => {
  assert.equal(duration(5400), "1 hour, 30 minutes");
});
test("duration: 2 hours 30 minutes", () => {
  assert.equal(duration(9000), "2 hours, 30 minutes");
});
test("duration: 1 day", () => {
  assert.equal(duration(86400), "1 day");
});
test("duration: 1 day 2 hours", () => {
  assert.equal(duration(93600), "1 day, 2 hours");
});
test("duration: 7 days", () => {
  assert.equal(duration(604800), "7 days");
});
test("duration: 1 month (30 days)", () => {
  assert.equal(duration(2592000), "1 month");
});
test("duration: 1 year (365 days)", () => {
  assert.equal(duration(31536000), "1 year");
});
test("duration: 1 year 2 months", () => {
  assert.equal(duration(36720000), "1 year, 2 months");
});
test("duration: compact - 1h 1m", () => {
  assert.equal(duration(3661, {"compact":true}), "1h 1m");
});
test("duration: compact - 2h 30m", () => {
  assert.equal(duration(9000, {"compact":true}), "2h 30m");
});
test("duration: compact - 1d 2h", () => {
  assert.equal(duration(93600, {"compact":true}), "1d 2h");
});
test("duration: compact - 45s", () => {
  assert.equal(duration(45, {"compact":true}), "45s");
});
test("duration: compact - 0s", () => {
  assert.equal(duration(0, {"compact":true}), "0s");
});
test("duration: max_units 1 - hours only", () => {
  assert.equal(duration(3661, {"max_units":1}), "1 hour");
});
test("duration: max_units 1 - days only", () => {
  assert.equal(duration(93600, {"max_units":1}), "1 day");
});
test("duration: max_units 3", () => {
  assert.equal(duration(93661, {"max_units":3}), "1 day, 2 hours, 1 minute");
});
test("duration: compact max_units 1", () => {
  assert.equal(duration(9000, {"compact":true,"max_units":1}), "2h");
});
test("duration: error - negative seconds", () => {
  assert.throws(() => duration(-100));
});
test("parse_duration: compact hours minutes", () => {
  assert.equal(parse_duration("2h30m"), 9000);
});
test("parse_duration: compact with space", () => {
  assert.equal(parse_duration("2h 30m"), 9000);
});
test("parse_duration: compact with comma", () => {
  assert.equal(parse_duration("2h, 30m"), 9000);
});
test("parse_duration: verbose", () => {
  assert.equal(parse_duration("2 hours 30 minutes"), 9000);
});
test("parse_duration: verbose with and", () => {
  assert.equal(parse_duration("2 hours and 30 minutes"), 9000);
});
test("parse_duration: verbose with comma and", () => {
  assert.equal(parse_duration("2 hours, and 30 minutes"), 9000);
});
test("parse_duration: decimal hours", () => {
  assert.equal(parse_duration("2.5 hours"), 9000);
});
test("parse_duration: decimal compact", () => {
  assert.equal(parse_duration("1.5h"), 5400);
});
test("parse_duration: single unit minutes verbose", () => {
  assert.equal(parse_duration("90 minutes"), 5400);
});
test("parse_duration: single unit minutes compact", () => {
  assert.equal(parse_duration("90m"), 5400);
});
test("parse_duration: single unit min", () => {
  assert.equal(parse_duration("90min"), 5400);
});
test("parse_duration: colon notation h:mm", () => {
  assert.equal(parse_duration("2:30"), 9000);
});
test("parse_duration: colon notation h:mm:ss", () => {
  assert.equal(parse_duration("1:30:00"), 5400);
});
test("parse_duration: colon notation with seconds", () => {
  assert.equal(parse_duration("0:05:30"), 330);
});
test("parse_duration: days verbose", () => {
  assert.equal(parse_duration("2 days"), 172800);
});
test("parse_duration: days compact", () => {
  assert.equal(parse_duration("2d"), 172800);
});
test("parse_duration: weeks verbose", () => {
  assert.equal(parse_duration("1 week"), 604800);
});
test("parse_duration: weeks compact", () => {
  assert.equal(parse_duration("1w"), 604800);
});
test("parse_duration: mixed verbose", () => {
  assert.equal(parse_duration("1 day, 2 hours, and 30 minutes"), 95400);
});
test("parse_duration: mixed compact", () => {
  assert.equal(parse_duration("1d 2h 30m"), 95400);
});
test("parse_duration: seconds only verbose", () => {
  assert.equal(parse_duration("45 seconds"), 45);
});
test("parse_duration: seconds compact s", () => {
  assert.equal(parse_duration("45s"), 45);
});
test("parse_duration: seconds compact sec", () => {
  assert.equal(parse_duration("45sec"), 45);
});
test("parse_duration: hours hr", () => {
  assert.equal(parse_duration("2hr"), 7200);
});
test("parse_duration: hours hrs", () => {
  assert.equal(parse_duration("2hrs"), 7200);
});
test("parse_duration: minutes mins", () => {
  assert.equal(parse_duration("30mins"), 1800);
});
test("parse_duration: case insensitive", () => {
  assert.equal(parse_duration("2H 30M"), 9000);
});
test("parse_duration: whitespace tolerance", () => {
  assert.equal(parse_duration("  2 hours   30 minutes  "), 9000);
});
test("parse_duration: error - empty string", () => {
  assert.throws(() => parse_duration(""));
});
test("parse_duration: error - no units", () => {
  assert.throws(() => parse_duration("hello world"));
});
test("parse_duration: error - negative", () => {
  assert.throws(() => parse_duration("-5 hours"));
});
test("parse_duration: error - just number", () => {
  assert.throws(() => parse_duration("42"));
});
test("human_date: today", () => {
  assert.equal(human_date(1705276800, 1705276800), "Today");
});
test("human_date: today - same day different time", () => {
  assert.equal(human_date(1705320000, 1705276800), "Today");
});
test("human_date: yesterday", () => {
  assert.equal(human_date(1705190400, 1705276800), "Yesterday");
});
test("human_date: tomorrow", () => {
  assert.equal(human_date(1705363200, 1705276800), "Tomorrow");
});
test("human_date: last Sunday (1 day before Monday)", () => {
  assert.equal(human_date(1705190400, 1705276800), "Yesterday");
});
test("human_date: last Saturday (2 days ago)", () => {
  assert.equal(human_date(1705104000, 1705276800), "Last Saturday");
});
test("human_date: last Friday (3 days ago)", () => {
  assert.equal(human_date(1705017600, 1705276800), "Last Friday");
});
test("human_date: last Thursday (4 days ago)", () => {
  assert.equal(human_date(1704931200, 1705276800), "Last Thursday");
});
test("human_date: last Wednesday (5 days ago)", () => {
  assert.equal(human_date(1704844800, 1705276800), "Last Wednesday");
});
test("human_date: last Tuesday (6 days ago)", () => {
  assert.equal(human_date(1704758400, 1705276800), "Last Tuesday");
});
test("human_date: last Monday (7 days ago) - becomes date", () => {
  assert.equal(human_date(1704672000, 1705276800), "January 8");
});
test("human_date: this Tuesday (1 day future)", () => {
  assert.equal(human_date(1705363200, 1705276800), "Tomorrow");
});
test("human_date: this Wednesday (2 days future)", () => {
  assert.equal(human_date(1705449600, 1705276800), "This Wednesday");
});
test("human_date: this Thursday (3 days future)", () => {
  assert.equal(human_date(1705536000, 1705276800), "This Thursday");
});
test("human_date: this Sunday (6 days future)", () => {
  assert.equal(human_date(1705795200, 1705276800), "This Sunday");
});
test("human_date: next Monday (7 days future) - becomes date", () => {
  assert.equal(human_date(1705881600, 1705276800), "January 22");
});
test("human_date: same year different month", () => {
  assert.equal(human_date(1709251200, 1705276800), "March 1");
});
test("human_date: same year end of year", () => {
  assert.equal(human_date(1735603200, 1705276800), "December 31");
});
test("human_date: previous year", () => {
  assert.equal(human_date(1672531200, 1705276800), "January 1, 2023");
});
test("human_date: next year", () => {
  assert.equal(human_date(1736121600, 1705276800), "January 6, 2025");
});
test("date_range: same day", () => {
  assert.equal(date_range(1705276800, 1705276800), "January 15, 2024");
});
test("date_range: same day different times", () => {
  assert.equal(date_range(1705276800, 1705320000), "January 15, 2024");
});
test("date_range: consecutive days same month", () => {
  assert.equal(date_range(1705276800, 1705363200), "January 15–16, 2024");
});
test("date_range: same month range", () => {
  assert.equal(date_range(1705276800, 1705881600), "January 15–22, 2024");
});
test("date_range: same year different months", () => {
  assert.equal(date_range(1705276800, 1707955200), "January 15 – February 15, 2024");
});
test("date_range: different years", () => {
  assert.equal(date_range(1703721600, 1705276800), "December 28, 2023 – January 15, 2024");
});
test("date_range: full year span", () => {
  assert.equal(date_range(1704067200, 1735603200), "January 1 – December 31, 2024");
});
test("date_range: swapped inputs - should auto-correct", () => {
  assert.equal(date_range(1705881600, 1705276800), "January 15–22, 2024");
});
test("date_range: multi-year span", () => {
  assert.equal(date_range(1672531200, 1735689600), "January 1, 2023 – January 1, 2025");
});
