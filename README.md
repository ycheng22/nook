# Nook

A small personal site: Angular, FastAPI and Postgres.

## Run it

You need [Node.js](https://nodejs.org) 26, [uv](https://docs.astral.sh/uv/) and a Postgres database. A free [Neon](https://neon.com) project works.

The first time, copy `backend/.env.example` to `backend/.env`, put your database address in it, then create the tables and add the projects:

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

## Change the tables

Edit `backend/app/models.py`, then in `backend`:

```sh
uv run alembic revision --autogenerate -m "say what changed"
uv run alembic upgrade head
```

Read the new file in `migrations/versions` before the second command. The site and your own computer share one database, so the change is live right away.

[DESIGN.md](DESIGN.md) lists the colors, type and building blocks.
