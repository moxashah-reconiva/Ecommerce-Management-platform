# TASH Commerce

Admin console for the TASH Commerce e-commerce management platform.

This workspace uses Angular 22 with standalone components, Tailwind CSS, and demo authentication against local mock data. There is no backend.

## Demo login

- Email: `admin@example.com`
- Password: `admin123`

## Development server

```bash
npm start
```

Then open `http://localhost:4200/`. Unauthenticated visits are redirected to `/login`. Forgot password is available at `/forgot-password`. After sign-in, the admin dashboard is available at `/admin/dashboard`.

## Build

```bash
npm run build
```
