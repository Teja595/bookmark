📌 Smart Bookmark App

A fullstack bookmark management application built with Next.js (App Router) and Supabase.

Users can authenticate with Google, securely store bookmarks, and manage them in real time.

🚀 Live Demo

🔗 https://your-app-name.vercel.app

🛠 Tech Stack

Frontend: Next.js 16 (App Router), React

Backend: Supabase (PostgreSQL + Auth + Realtime)

Authentication: Google OAuth via Supabase

Database Security: Row Level Security (RLS)

Deployment: Vercel

✨ Features

Google OAuth authentication

Protected routes

Row-Level Security (users only access their own bookmarks)

Create and delete bookmarks

Real-time updates

Search functionality

Sorting (Newest, Oldest, A–Z)

Loading states and empty states

Production deployment on Vercel

🔐 Security

RLS policies enforce:

auth.uid() = user_id


Environment variables used for Supabase credentials

No secrets committed to repository

⚙️ Local Setup

Clone the repository:

git clone https://github.com/Teja595/bookmark.git
cd bookmark


Install dependencies:

npm install


Create .env.local:

NEXT_PUBLIC_SUPABASE_URL=your_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key


Run development server:

npm run dev

🧠 Challenges Faced

Configuring OAuth redirect URLs for both localhost and production

Ensuring correct Supabase RLS configuration

Preventing unwanted re-renders with useEffect and useCallback

Managing authentication state cleanly with a custom useAuth hook

📌 What I Focused On

Instead of adding excessive features, I focused on:

Clean architecture

Secure authentication

Proper state management

Production-ready deployment

Code clarity and maintainability

📬 Contact

Teja Munnangi
Email: munnangiteja04@gmail.com

🎯 Final Advice

Before submitting:

Open live URL in incognito

Test login

Test add/delete

Refresh

Make sure it works smoothly
