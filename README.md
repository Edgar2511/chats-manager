# Chats Manager

A support-ticket dashboard built with React, TypeScript and Effector. It is a front-end project: all data is mock data generated in the browser, there is no backend.

![Chats Manager: statistics card and ticket list](docs/screenshot.jpg)

**Live demo:** https://edgar-voskanayan-portfolio.netlify.app/playground/chats-manager/

## What it does

- **Statistics card.** Switch between Today, Week, Month and All time; the donut chart and the open/closed counts update from the Effector model.
- **Ticket list.** Filter by status (All, Open, Pending, Answered, Closed) with live counts per tab, sort by date, title or theme, and paginate with a configurable page size.

## Stack

React 18, TypeScript, Effector (state), Tailwind CSS with shadcn/ui components (Radix UI Select and Tabs), Recharts, Vite. The Roboto Condensed font is bundled with `@fontsource-variable/roboto-condensed`, so the app makes no external requests.

## Run it locally

```bash
npm install
npm run dev      # development server
npm run build    # type-check and production build into dist/
```

## Notes

- State lives in Effector stores and events (`src/model/`); components subscribe with `effector-react`.
- Mock tickets are in `src/mock/`.
- The original Russian README is kept as [README.ru.md](README.ru.md).

Author: [Edgar Voskanayan](https://edgar-voskanayan-portfolio.netlify.app)
