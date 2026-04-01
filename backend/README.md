# FarmNexus Backend (FSAD-PS17)

Node + Express backend API for:
- Authentication (`Admin`, `Farmer`, `Agricultural Expert`, `Public`)
- Resource library management
- Sector opportunities
- Farming initiatives with participation
- Public discussions and moderation reports
- Admin analytics endpoints

## Run Locally

```bash
cd backend
npm install
npm run start
```

Server starts on:

`http://localhost:4000`

Health check:

`GET http://localhost:4000/api/health`

## Demo Credentials

- `admin / admin123`
- `farmer / farmer123`
- `expert / expert123`
- `public / public123`

## Key Endpoints

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `POST /api/auth/logout`
- `GET /api/resources`
- `POST /api/resources` (`admin`, `expert`)
- `PATCH /api/resources/:id` (`admin`, owning `expert`)
- `DELETE /api/resources/:id` (`admin`)
- `GET /api/sectors`
- `POST /api/sectors` (`admin`)
- `GET /api/initiatives`
- `POST /api/initiatives` (`admin`, `expert`)
- `POST /api/initiatives/:id/join`
- `DELETE /api/initiatives/:id/join`
- `GET /api/discussions`
- `POST /api/discussions`
- `DELETE /api/discussions/:id` (`admin` or author)
- `POST /api/discussions/:id/report`
- `GET /api/admin/overview` (`admin`)
- `GET /api/admin/users` (`admin`)
- `GET /api/admin/reports` (`admin`)
- `PATCH /api/admin/reports/:id` (`admin`)
