# Website Builder

build this website

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/d93d7d1b-1134-4bc7-952f-a6ec7cae8480).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Supabase backend

Bookings (per specialist) and every form submission are stored in Supabase:

| Table      | Written by                                                        |
| ---------- | ----------------------------------------------------------------- |
| `bookings` | the booking modal — specialist, service, duration, date, time, client |
| `leads`    | the hero form, callback form and the floating widget               |

1. Create a project at [supabase.com](https://supabase.com) and run every file in
   `supabase/migrations/` (SQL editor, in filename order). They create the tables,
   the row-level-security policies and the `anon` grants.
2. Copy the project URL and the public **publishable** key into the build environment:
   - locally, `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` in `.env`
     (`VITE_SUPABASE_ANON_KEY` is still accepted for older projects);
   - on GitHub, repository secrets with the same names (used by the Pages workflow).
3. Without those two variables the site still builds and runs, keeping bookings in
   the visitor's browser instead of Supabase.

## Deploy to GitHub Pages

`.github/workflows/deploy.yml` builds the site and publishes `dist/` on every push
to `main`. The Vite config uses relative asset paths (`base: './'`), so it works on
a custom domain. For `username.github.io/repo-name` set the repository variable
`VITE_BASE_PATH` to `/repo-name/`; the workflow also copies `index.html` to
`404.html` so deep links such as `/privacy` keep working.
