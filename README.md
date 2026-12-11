# Fermat Academy

A small school app: lessons with video/PDF material, a tutor you can ask
questions (**DrFemi**), a leaderboard, and an admin desk for the person
running the school.

Fermat Academy is the older sibling of [PHYSI Learn](https://github.com/tomoritemitopex-byte/physi-learn).
This one is a Go prototype; PHYSI Learn is where the school direction is
heading. Both share the same rule:

> If the people who were there did not verify it, it does not go on the road.

## How DrFemi stays honest

- DrFemi answers from the lesson notes when they contain the answer.
- Anything it says that is **not** grounded in the notes is marked
  `[UNVERIFIED]`, stripped from the reply you see, and the question/answer
  pair is filed for the admin to review (`/admin/flagged-qa`).
- Nothing is ever auto-published. The admin reviews; the admin decides.
- If the AI service is not configured, DrFemi says so plainly instead of
  pretending.

## Running it

```
go build ./...
./fermat-academy
```

The app listens on `$PORT` (default 3000).

## Configuration

| Variable | Required | What it does |
|---|---|---|
| `DATABASE_URL` | yes | Neon/Postgres connection string. The app exits without it. |
| `NVIDIA_API_KEY` | for DrFemi | NVIDIA API key. Without it, chat answers honestly that it is not configured. |
| `NVIDIA_BASE_URL` | no | Override the chat endpoint (default: NVIDIA's OpenAI-compatible API). |
| `PORT` | no | Listen port (default 3000). |

Secrets belong in your host's environment settings — never in the repo,
never in chat.

Tables are created on first boot (`CREATE TABLE IF NOT EXISTS`).

## Layout

- `main.go` — routes
- `handlers/` — lessons, auth, chat, leaderboard, admin
- `middleware/` — session cookie (72h, HttpOnly, Secure)
- `models/` — Postgres connection, tables, structs
- `views/` — server-rendered pages
