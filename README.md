# ModelConnect

## Quick start

### Frontend
```bash
npm install
npm run dev:frontend
```

### Backend
```bash
cd backend
npm install
npm run dev
```

The backend now includes a local demo mode with an in-memory MongoDB fallback and seeded demo accounts:

- `demo@modelconnect.com` / `password123`
- `client@modelconnect.com` / `password123`

If you want to use your own MongoDB database, edit `backend/.env` and set:

- `USE_MEMORY_DB=false`
- `MONGODB_URI=your_mongodb_connection_string`
