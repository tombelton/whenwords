# whenwords for TypeScript

Human-friendly time formatting and parsing.

## Installation

Copy `code/typescript/whenwords.ts` into your project and import from it.

## Quick start

```ts
import {
  timeago,
  duration,
  parse_duration,
  human_date,
  date_range,
} from "./whenwords";

timeago(1704067110, 1704067200); // "2 minutes ago"
duration(3661); // "1 hour, 1 minute"
parse_duration("2h 30m"); // 9000
human_date(1705276800, 1705276800); // "Today"
date_range(1705276800, 1705363200); // "January 15–16, 2024"
```

## Functions

### timeago(timestamp, reference?) → string

```ts
timeago(timestamp: number | string | Date, reference?: number | string | Date): string
```

- `timestamp`: Unix seconds, ISO 8601 string, or `Date`
- `reference`: Optional reference timestamp (defaults to `timestamp`)

Examples:

```ts
timeago(1704067155, 1704067200); // "1 minute ago"
timeago("2024-01-02T00:00:00Z", "2024-01-01T00:00:00Z"); // "in 1 day"
```

### duration(seconds, options?) → string

```ts
duration(seconds: number, options?: { compact?: boolean; max_units?: number }): string
```

- `seconds`: Non-negative number of seconds
- `options.compact`: Use compact output like `2h 30m`
- `options.max_units`: Maximum units to show

Examples:

```ts
duration(9000); // "2 hours, 30 minutes"
duration(9000, { compact: true }); // "2h 30m"
```

### parse_duration(string) → number

```ts
parse_duration(input: string): number
```

- `input`: Duration string like `2h 30m` or `2 hours and 30 minutes`

Examples:

```ts
parse_duration("1.5h"); // 5400
parse_duration("2:30"); // 9000
```

### human_date(timestamp, reference?) → string

```ts
human_date(timestamp: number | string | Date, reference?: number | string | Date): string
```

- `timestamp`: Date to format
- `reference`: Reference date (defaults to `timestamp`)

Examples:

```ts
human_date(1705190400, 1705276800); // "Yesterday"
human_date(1709251200, 1705276800); // "March 1"
```

### date_range(start, end) → string

```ts
date_range(start: number | string | Date, end: number | string | Date): string
```

- `start`: Range start timestamp
- `end`: Range end timestamp

Examples:

```ts
date_range(1705276800, 1705363200); // "January 15–16, 2024"
date_range(1703721600, 1705276800); // "December 28, 2023 – January 15, 2024"
```

## Error handling

All functions throw `Error` when inputs are invalid. Use `try/catch` to handle failures.

```ts
try {
  parse_duration("");
} catch (err) {
  console.error("Invalid duration", err);
}
```

## Accepted types

- `timeago`, `human_date`, `date_range`: Unix seconds, ISO 8601 strings, or `Date`
- `duration`: number of seconds
- `parse_duration`: duration string
