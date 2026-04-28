# AGENTS.md - PETITPATISSERIE

## Architecture

- **Frontend**: Angular 12 SPA (`frontend/`) - runs on port 4200
- **Backend**: Node.js/Express API (`back-node/`) - runs on port 4000
- **Database**: MongoDB - runs on port 27017
- **Dev**: Use `docker-compose up` to run all services together

## Commands

```bash
# Frontend (Angular)
cd frontend && npm start        # Dev server at http://localhost:4200
cd frontend && npm run build    # Production build to dist/

# Backend (Node/Express)
cd back-node && npm run dev     # Dev server with nodemon at http://localhost:4000
cd back-node && npm start       # Production start
```

## API Endpoints

- `/api/v1/user` - User routes
- `/api/v1/product` - Product routes
- `/api/v1/category` - Category routes
- `/api/v1/type` - Type routes
- `/api/v1/subtype` - Subtype routes
- `/api/v1/email` - Email routes
- `/api/v1/pay` - Payment (MercadoPago) routes

## Important Notes

- Backend uses `uuid/v4` (not `uuid` ESM) - CommonJS require
- File uploads stored in `back-node/public/img/uploads`
- JWT secret in `SECRET_JWT_SEED` env var
- Frontend build uses `--stats-json` for webpack stats (bundle analysis)
- No test scripts in backend (`echo "Error: no test specified"`)