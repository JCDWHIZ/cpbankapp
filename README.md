# CpBank Mobile

A modern, mobile-first banking PWA built with React, TypeScript, and TailwindCSS.

## Features

- 🔐 Secure PIN-based authentication
- 💸 Instant money transfers
- 👥 Beneficiary management
- 📊 Transaction history
- 📱 Mobile-first responsive design
- ⚡ Fast and optimized with React Query

## Tech Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: TailwindCSS
- **Routing**: React Router v6
- **State Management**: React Query (TanStack Query)
- **HTTP Client**: Axios
- **Build Tool**: Vite

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables:
```bash
cp .env.example .env
# Edit .env with your API endpoints
```

3. Start development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

## Project Structure

```
src/
├── api/              # API service functions
├── components/       # Reusable UI components
├── hooks/            # Custom React hooks
├── pages/            # Page components
├── types/            # TypeScript type definitions
├── utils/            # Utility functions
└── main.tsx          # Application entry point
```

## API Endpoints

- `POST /auth` - Register new user
- `POST /auth/pin` - Login with PIN
- `POST /auth/forgot-pin` - Request PIN reset
- `PUT /auth/set-pin` - Set new PIN
- `POST /transfer` - Transfer money
- `POST /user/beneficiary` - Add beneficiary
- `GET /user/beneficiaries` - Get beneficiaries
- `GET /user/:accountNumber` - Find user
- `GET /user/history` - Get transaction history

## License

MIT
