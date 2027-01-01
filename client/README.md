# Client

The React frontend of the MERN template, built with Vite.

## Scripts

Run these in `client/` after `npm install`.

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server on <http://localhost:3000>; proxies `/auth`, `/users`, `/token-check` and `/health` to port 5000 |
| `npm run build` | Production build into `client/dist` |
| `npm run preview` | Serves the built `client/dist` locally |
| `npm run lint` | ESLint |

The API address is `VITE_API_URL`, or `http://localhost:5000` when it is not set.

Setup for the whole stack is in the [root README](../README.md).
