# Save Birds — Frontend

Vite + React + TypeScript + React Router + Tailwind CSS frontend for the Save Birds
wildlife rescue platform. Frontend only — no backend, database, or mock API included.

## Getting started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Connecting the Django REST backend

All API integration points live in `src/services/api/`. Every function currently
throws `ApiNotImplementedError` — the UI already renders honest loading/empty/error
states around each call. To connect:

1. Set `VITE_API_BASE_URL` in a `.env` file.
2. Implement the `request()` helper in `src/services/api/client.ts` with real fetch calls.
3. Fill in each placeholder function in `auth.ts`, `reports.ts`, `requests.ts`, and
   `volunteers.ts` — the TODO comments mark the expected Django endpoint shape.

## Structure

```
src/
  components/   ui/ (Button, Card, Input…), layout/ (Navbar, sidebars), sections/ (landing page)
  layouts/       PublicLayout, AuthLayout, AdminLayout, VolunteerLayout
  pages/         public/, auth/, admin/, volunteer/
  services/api/  placeholder API layer — no real network calls yet
  types/         shared TypeScript interfaces
  hooks/         useForm (validation), useAsync (loading/error state)
```
