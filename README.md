# FocuSpace

A calm space for you to focus. Mix ambient sounds, set a timer, and get to work with a sleeping cat for company. Built with React.

> [!NOTE]
> I made this project to learn. Have a look around and let me know what you think ◡̈

![React](https://img.shields.io/badge/React-18.2-61DAFB?logo=react&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript&logoColor=black)
![React Router](https://img.shields.io/badge/React_Router-6.22-CA4245?logo=reactrouter&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-2-3FCF8E?logo=supabase&logoColor=white)
![howler.js](https://img.shields.io/badge/howler.js-2.2-FF6B35)
![CSS](https://img.shields.io/badge/CSS-Custom_Properties-663399?logo=css&logoColor=white)
![Jest](https://img.shields.io/badge/Tested_with-Jest-C21325?logo=jest&logoColor=white)
![Responsive](https://img.shields.io/badge/Responsive-Phone_to_Desktop-5C6BC0)
![Themes](https://img.shields.io/badge/Themes-4-CC0099)
![Cat](https://img.shields.io/badge/Cat-Asleep-F0A05C)

![Manual Space with a running timer, a sleeping cat and six sounds](docs/manual-space.webp)

## Features

- **Two spaces:** Auto Space plays one ready-made track. Manual Space lets you mix six sounds, each with its own volume: waterfall, birds, rain, fireplace, crickets and a Paris cafe.
- **Focus timer:** from 5 minutes to 8 hours, with pause, restart and a summary at the end. Choose Solo to just see the current time.
- **A cat:** it sleeps while you work, stirs in the last minute, and waves when time is up. You can pet it.
- **Quotes:** a new one every 30 seconds, or drag, scroll or click to change it.
- **Four themes:** Lo-fi Cafe, Desert, Azure and Forest. Your choice is remembered.

Your timer carries on if you switch spaces or refresh the page.

## Screenshots

| Landing page | Auto Space, Desert theme |
| --- | --- |
| ![Landing page](docs/home.webp) | ![Auto Space](docs/auto-space.webp) |

## Tech stack

| Area | Tools |
|------|-------|
| Framework | React 18.2, JavaScript, Create React App 5 |
| Navigation | React Router 6 |
| State | React Context (content, session and theme) |
| Backend | Supabase (Postgres database and file storage), with built-in copies as a fallback |
| Audio | howler.js, Web Audio API for the timer chime |
| Styling | Plain CSS, with custom properties for each theme |
| Storage | `localStorage` for the theme and cached content, `sessionStorage` for the timer |
| Animations | CSS animations, inline SVG for the cat |
| Icons & Fonts | Font Awesome, Jost (`@fontsource-variable/jost`) |
| Images | WebP, resized with sharp |
| Tooling | ESLint, Jest, React Testing Library |

