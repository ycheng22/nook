# Nook

A small personal site: Angular, FastAPI and Postgres.

## Run it

You need [Node.js](https://nodejs.org) 26, [uv](https://docs.astral.sh/uv/) and a Postgres database. A free [Neon](https://neon.com) project works.

The first time, copy `backend/.env.example` to `backend/.env`, put your database address and a session secret in it, then create the tables and add the projects:

```sh
cd backend
uv run alembic upgrade head
uv run python import_content.py
```

Terminal 1, the API:

```sh
cd backend
uv run fastapi dev
```

Terminal 2, the pages:

```sh
cd frontend
npm install
npm start
```

Open http://localhost:4200. The API describes itself at http://localhost:8000/docs.

## Make it yours

- `frontend/src/app/site.ts`: your name, headline, introduction and email
- `frontend/public/avatar.svg`: your picture
- `content/projects/`: one `.md` file and one picture with the same name for each project. Run `uv run python import_content.py` in `backend` after a change

## Sign in as the owner

The owner pins projects and approves comments on the normal pages. To make that you:

1. On GitHub, open Settings, Developer settings, [OAuth Apps](https://github.com/settings/developers) and register an app. Homepage: `http://localhost:4200`. Callback: `http://localhost:4200/api/auth/callback`.
2. Put its client id and a new client secret in `backend/.env`.
3. Open `https://api.github.com/users/YOUR_NAME` and copy the number after `id` to `OWNER_GITHUB_ID`.
4. Restart the API, then press "Owner sign in" at the bottom of any page.

The live site has its own address, so it needs the same settings in the `nook-api` project on Vercel, with that address in `SITE_URL`, and the same address with `/api/auth/callback` among the callbacks of the GitHub app.

## Change the tables

Edit `backend/app/models.py`, then in `backend`:

```sh
uv run alembic revision --autogenerate -m "say what changed"
uv run alembic upgrade head
```

Read the new file in `migrations/versions` before the second command. The site and your own computer share one database, so the change is live right away.

[DESIGN.md](DESIGN.md) lists the colors, type and building blocks.
