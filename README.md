# Image Search & Multi-Select (MERN + OAuth)

## Overview
MERN app that allows only authenticated users to search images (Unsplash), multi-select results, view top searches and personal history. OAuth via Passport (Google / GitHub / Facebook).

## Setup

### Backend
1. `cd server`
2. `cp .env.example .env` and fill values
3. `npm install`
4. `npm run dev`

### Frontend
1. `cd client`
2. `cp .env .env` (edit if needed)
3. `npm install`
4. `npm run dev`

## Env variables
See `server/.env.example`.

## Endpoints
- `GET /auth/google` -> start Google OAuth
- `GET /auth/github` -> start GitHub OAuth
- `GET /auth/facebook` -> start Facebook OAuth
- `GET /api/me` -> get logged in user
- `POST /api/search` -> { term } -> requires session cookie
- `GET /api/top-searches` -> top 5 terms
- `GET /api/history` -> user history

## Notes
- Backend uses session cookies. Ensure `CLIENT_URL` in server `.env` matches your frontend origin.
- Fill Unsplash access key: https://unsplash.com/developers

## Postman / cURL

Get logged user:


## 🚀 Visual Proof

### 🔐 OAuth Login
![OAuth Login](./assets/oauth-login.png)

### 🌟 Top Searches Banner
![Top Searches](./assets/top-searches.png)

### 🖼️ Search Results + Multi-Select
![Search Results](./assets/multiselect.png)

### 🕒 Search History Section
![Search History](./assets/search-history.png)

