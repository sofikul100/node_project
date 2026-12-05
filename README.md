# Notes App (Node.js + Express + MongoDB + EJS)

A simple CRUD app that is ready to deploy on Render.

## Project structure

```
notes-app/
├── config/db.js          # MongoDB connection
├── models/Note.js        # Mongoose model
├── routes/notes.js       # CRUD routes
├── views/                # EJS templates (+ partials)
├── public/css/style.css  # Styles
├── server.js             # App entry point
├── render.yaml           # Optional Render blueprint
├── .env.example
└── package.json
```

## Run locally

```bash
npm install
cp .env.example .env     # then edit MONGODB_URI if needed
npm run dev              # or: npm start
```

Open http://localhost:3000

## Deploy on Render

### 1. Create a free MongoDB Atlas database
1. Sign up at https://www.mongodb.com/cloud/atlas and create a free (M0) cluster.
2. **Database Access** → add a database user (username + password).
3. **Network Access** → add IP address `0.0.0.0/0` (Render uses changing IPs).
4. **Connect → Drivers** → copy the connection string and replace the password and database name:
   `mongodb+srv://USER:PASSWORD@cluster0.xxxxx.mongodb.net/notes-app?retryWrites=true&w=majority`
   (If your password has special characters, URL-encode them.)

### 2. Push the code to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/notes-app.git
git push -u origin main
```

### 3. Create the Render web service
1. Go to https://dashboard.render.com → **New → Web Service** → connect your GitHub repo.
2. Settings:
   - **Runtime:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Health Check Path:** `/health`
3. **Environment Variables:**
   - `MONGODB_URI` = your Atlas connection string
   - `NODE_ENV` = `production`
4. Click **Create Web Service**. Render gives you a public `.onrender.com` URL.

(Alternatively use **New → Blueprint** and Render will read `render.yaml`.)

Note: free Render services sleep after inactivity, so the first request may take about a minute.
"# Task" 
"# node_project" 
