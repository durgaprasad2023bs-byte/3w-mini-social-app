# 3W Internship Task 1 - Mini Social Post App

## Live Demo
https://3w-mini-social-app-nine.vercel.app
https://threew-mini-social-app.onrender.com

## Features
- Signup and login with email and password
- Create post with text, image or both
- Public feed with username, likes and comments count
- Like and comment (usernames are saved)
- Load More pagination
- Responsive UI

## Tech Stack
React.js (Vite), basic CSS, Node.js, Express, MongoDB (only 2 collections: users and posts)

## Folders
- frontend - React app
- backend - Express API

## Run locally
1. In backend: copy .env.example to .env, fill it, then npm install and npm run dev
2. In frontend: copy .env.example to .env, then npm install and npm run dev

## Deployment
- Database: MongoDB Atlas (allow access from 0.0.0.0/0)
- Backend: Render - root backend, build npm install, start npm start, add MONGO_URI and JWT_SECRET
- Frontend: Vercel - root frontend, add VITE_API_URL = Render URL (no slash at end)
