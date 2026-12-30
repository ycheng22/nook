# Nook

A small personal site: Angular, FastAPI and Postgres.

## Run it

You need [Node.js](https://nodejs.org) 26 and [uv](https://docs.astral.sh/uv/).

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
- `content/projects/`: one `.md` file and one picture with the same name for each project

[DESIGN.md](DESIGN.md) lists the colors, type and building blocks.
