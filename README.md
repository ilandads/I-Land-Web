# I Land Advertising

Modern responsive marketing website built with the MERN stack: MongoDB, Express, React and Node.js.

## Run locally

1. Run `npm install` in the root, `client`, and `server` directories.
2. Copy `server/.env.example` to `server/.env` and provide a MongoDB connection string. For a local database, the supplied default works after MongoDB is running.
   Set `WHATSAPP_NUMBER` to your number with the country code and digits only (for example, `94771234567`) to show the floating WhatsApp chat button. Restart the server after changing it.
3. Run `npm run dev` from the root.
4. Open `http://localhost:5173`.

The React site is in `client/` and the Express API is in `server/`. Client requests go through `/api`, so local development is handled by the Vite proxy and production can be served from one origin. Set `VITE_API_URL` only when the API lives on a different domain.

## Project structure

- `client/src/pages` — public website and content dashboard pages
- `client/src/components` — shared, public-site, and dashboard UI components
- `client/src/hooks` — reusable React hooks
- `client/src/services` — API client
- `server/src/models` — MongoDB/Mongoose schemas
- `server/src/controllers` — API business logic
- `server/src/routes` — API endpoints
- `server/src/config` — database connection and initial content importer
- `server/src/middleware` and `server/src/utils` — shared server behavior

## Production

Run `npm run build`, then `npm start`. Express serves the compiled React app and the API from the same port. Set `CLIENT_ORIGIN` when a separately hosted client needs to access the API.

The client build includes a single-page-app redirect rule, so direct links and browser refreshes on `/admin` return the application instead of a 404 when deployed to static hosts that support `_redirects`.

## Managing content

Open `/admin` to manage enquiries, portfolio projects, services, company details, and social links. Sign in with the values in `server/.env`: `ADMIN_USERNAME` and `ADMIN_PASSWORD`. Change the supplied initial password and session secret before deploying. On the first successful connection to an empty database, the existing `server/data/site-data.json` content is imported into MongoDB. Thereafter, content persists in MongoDB.
