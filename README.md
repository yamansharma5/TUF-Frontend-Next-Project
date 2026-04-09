# Wall Calendar

An easy-to-understand wall calendar UI built with Next.js, React, TypeScript, and Tailwind CSS. It shows month views, supports single-day and range selection, and is designed to be lightweight and easy to modify.

Why this project:
- Simple calendar UI for learning and small projects.
- Clear component structure and TypeScript for easier maintenance.

---

## Quick Start

1. Clone the repository and open the calendar folder:

```bash
git clone https://github.com/yamansharma5/TUF-Frontend-Calender-Task.git
cd TUF-Frontend-Calender-Task/wall-calendar
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

Open your browser to `http://localhost:3000`.

---

## Useful Scripts

- `npm run dev` — Start the app for development (hot reload).
- `npm run build` — Build the app for production.
- `npm run start` — Run the built app.
- `npm run lint` — Run ESLint to check code quality.

---

## Where Things Are (high level)

- `app/` — Next.js routes and pages. Edit `app/page.tsx` for the main page.
- `src/components/calendar/` — UI: `CalendarRoot`, `CalendarGrid`, `DayCell`, `NotesPanel`.
- `src/hooks/` — `useCalendar`, `useRangeSelection` for calendar logic.
- `src/utils/` — Date helpers and small utilities.
- `public/` — Static images and assets.

---

## Features

- Month view with day cells
- Click or click-and-drag to select date ranges
- Responsive layout for desktop and mobile
- Built with TypeScript for safer changes

---

## Contributing

1. Create a branch: `git checkout -b feature/your-change`
2. Make clear, focused commits.
3. Open a pull request describing what and why.

Tips:
- Keep UI changes small and test the calendar in different screen sizes.
- Add or update tests when changing logic in `src/hooks`.

---

## Troubleshooting

- If the default port is busy (PowerShell):

```powershell
$env:PORT=3001; npm run dev
```

- If packages are broken:

```bash
rm -rf node_modules package-lock.json
npm install
```

---

## License

See the `LICENSE` file in this repository for license details.

---

Want extras? I can add badges, a short demo GIF, or a small "How to customize" section showing which components control layout and behavior.
