# Wellscreen (Next.js frontend)

A TypeScript frontend for the Mental Health FastAPI model.

## Run it

1. Start the FastAPI backend (default `http://127.0.0.1:8000`):
   ```bash
   uvicorn main:app --reload
   ```
2. Start the frontend:
   ```bash
   npm install
   cp .env.example .env.local   # optional; change BACKEND_URL if needed
   npm run dev
   ```
3. Open http://localhost:3000

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Landing page |
| `/predict` | Form and live result |
| `/about` | Inputs, how to read the score, limits |
| `/api/predict` | Validates input with zod, forwards to FastAPI `/predict` |
| `/api/health` | Checks the backend is reachable (drives the status dot) |

The browser never calls FastAPI directly, so there are no CORS issues and `BACKEND_URL` stays on the server.

## Validation

`src/lib/schema.ts` is the single zod schema used in the browser (react-hook-form) and again in `/api/predict`. It mirrors your Pydantic model and adds two cross-field checks (sleep + study and sleep + social media can't exceed 24 hours). Backend responses are validated too.

## Scripts

`npm run dev`, `npm run build`, `npm start`, `npm run typecheck`

## Customising

- Score scale and bands: `src/lib/score.ts` (assumed 1 to 10, higher is better)
- Colors and fonts: `src/app/globals.css`
- Country suggestions: `src/lib/countries.ts`
