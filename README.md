# FocuSpace

A calm space for you to focus. Mix ambient sounds, set a timer, and get to work with a sleeping cat for company. Built with React.

> [!NOTE]
> I made this project to learn. Have a look around and let me know what you think ◡̈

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

## Built with

- [React](https://react.dev) and React Router
- Plain CSS, with a set of color variables for each theme
- [howler.js](https://howlerjs.com) for audio
- [Supabase](https://supabase.com) for the quotes, sounds and themes

## Run it locally

You need [Node.js](https://nodejs.org).

```bash
git clone https://github.com/Amirularif/FocuSpace.git
cd FocuSpace
npm install
npm start
```

Then open http://localhost:3000. It works without Supabase, using the quotes, sounds and themes included in the project.

### Connect Supabase (optional)

1. Create a Supabase project and run [`supabase/schema.sql`](supabase/schema.sql) in its SQL editor.
2. In the `media` storage bucket, upload the files from `src/Audios` to an `audio` folder, and the files from `public/backgrounds` to a `backgrounds` folder.
3. Copy `.env.example` to `.env.local` and fill in your project URL and publishable key.
4. Restart `npm start`.

### Other commands

| Command | What it does |
| --- | --- |
| `npm test` | Runs the tests |
| `npm run build` | Builds the site into `build` |
| `npm run images -- forest` | Makes web-sized backgrounds from `src/Images/forest.webp` |

## Ideas for later

- Accounts, to save your focus history and favorite mixes
- An Auto Space that picks sounds to suit your work
- A way to support the project
