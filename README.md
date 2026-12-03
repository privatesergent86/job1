# HR Pulse – frontend

Plain HTML, CSS and JavaScript. No build step: open `index.html` in a browser.

```
hr-pulse/
├── index.html          Dashboard page
├── attendance.html     Attendance page
├── css/
│   ├── base.css        colour tokens, light/dark theme, sidebar + page layout
│   └── components.css  cards, chart, filters, table, status badges
└── js/
    ├── config.js       USE_MOCK, API_URL, shift start, grace period
    ├── mock-data.js    fake data (same shape as the real API)
    ├── utils.js        helpers + the status rule (on time / late / missing / absent)
    ├── api.js          the only file that fetches data (mock or Flask)
    ├── layout.js       builds the sidebar, handles the theme toggle
    ├── dashboard.js    logic for index.html
    └── attendance.js   logic for attendance.html
```

Script order matters: config, mock-data, utils, api, layout, then the page script.

## Connecting Flask
Set `USE_MOCK: false` in `js/config.js`. The frontend expects:

- `GET /api/attendance?q=&dept=&status=&from=&to=` returns `[{id, name, dept, in, out}]` (times as "HH:MM", `null` if missing)
- `GET /api/attendance/weekly` returns `[{day, present, late, absent}]`
- `GET /api/departments` returns `["Finance", "HR", ...]`

Serve this folder from Flask's `static/` (or `python -m http.server` while testing) so the API and pages share one origin.

## Adding a page
1. Copy `attendance.html`, set `data-page` on `<body>`, and make `js/yourpage.js`.
2. In `js/layout.js`, give the matching `NAV` entry a file name and page id.
3. Add any new data call to `js/api.js`.
