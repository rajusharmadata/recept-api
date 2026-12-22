# Recipe API (recept-api)

Recipe application with an Expo/React Native mobile app and an Express API backed by Neon Postgres with Drizzle ORM.

## 🛠️ Tech Stack

- **Mobile:** React Native, Expo, Expo Router, React Navigation
- **Backend:** Node.js, Express
- **Database:** Neon Postgres, Drizzle ORM

## 📁 Project Structure

```text
Mobile/    # Expo mobile app
backend/   # Express + Drizzle API
```

## 🚀 Getting Started

```bash
# Backend
cd backend && npm install && npm run dev

# Mobile (new terminal)
cd Mobile && npm install && npx expo start
```

> Configure the Neon database URL in `backend/.env` before starting.

## 👤 Author

**Raju Sharma** — B.Tech CSE '27, Delhi, India

- LinkedIn: [linkedin.com/in/rajukumarlinkd](https://www.linkedin.com/in/rajukumarlinkd)
- Portfolio: [devraju.netlify.app](https://devraju.netlify.app)
- GitHub: [@rajusharmadata](https://github.com/rajusharmadata)

## Backend configuration & health

Copy `backend/.env.example` to `backend/.env` and set `DATABASE_URL`
(Neon Postgres), `PORT` and `NODE_ENV`. Health check: `GET /health`.
Favorites API is mounted under `/api/v1`.
