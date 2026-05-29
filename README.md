# FoodHub — Food Delivery Web App

FoodHub is a full-stack food delivery web application built with **React (Vite)** on the frontend and **Node.js + Express + MongoDB** on the backend. Users can sign up, browse restaurants, add items to a cart, and place orders.

**Live repository:** [https://github.com/sweet-amrood/FoodHub-REACTJS](https://github.com/sweet-amrood/FoodHub-REACTJS)

---

## Features

- User registration and login
- Protected routes (home, restaurants, cart, checkout)
- Browse restaurants and menus
- Shopping cart with checkout flow
- Cash and card payment options
- Order confirmation and backend order storage

---

## Tech Stack

| Layer      | Technologies                                      |
| ---------- | ------------------------------------------------- |
| Frontend   | React 18, Vite, React Router, Bootstrap, Tailwind |
| Backend    | Node.js, Express, Mongoose                        |
| Database   | MongoDB                                           |
| HTTP       | Axios, CORS                                       |

---

## Project Structure

```
project/
├── foodhub/          # React frontend (Vite)
│   ├── src/          # Pages, components, context, utils
│   ├── public/       # Static assets
│   └── package.json
├── server/           # Express API
│   ├── models/       # Mongoose schemas (User, Order)
│   ├── index.js      # API routes and server entry
│   └── package.json
└── README.md
```

---

## Prerequisites

Install these before running the project locally:

1. **Node.js** (v18 or later) — [https://nodejs.org](https://nodejs.org)
2. **MongoDB** — [https://www.mongodb.com/try/download/community](https://www.mongodb.com/try/download/community)  
   Or use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) for a cloud database.
3. **Git** — [https://git-scm.com/downloads](https://git-scm.com/downloads)
4. **GitHub account** — [https://github.com/signup](https://github.com/signup)

---

## Local Setup

### 1. Clone the repository

```bash
git clone https://github.com/sweet-amrood/FoodHub-REACTJS.git
cd FoodHub-REACTJS
```

### 2. Start MongoDB

Make sure MongoDB is running on your machine. The backend connects to:

```
mongodb://localhost:27017/employee
```

If MongoDB is not running, start it (Windows example):

```bash
mongod
```

### 3. Install and run the backend

```bash
cd server
npm install
npm start
```

The API runs at **http://localhost:5000**

### 4. Install and run the frontend

Open a **new terminal**:

```bash
cd foodhub
npm install
npm run dev
```

The app runs at **http://localhost:5173**

### 5. Use the app

1. Open **http://localhost:5173** in your browser.
2. Go to **Sign Up** and create an account.
3. Log in and browse restaurants, add items to the cart, and place an order.

---

## GitHub Setup

Follow these steps to work with this project on GitHub — whether you are cloning it, pushing your own copy, or collaborating with a team.

### Option A — Clone an existing repository (recommended)

If the repo already exists (like this one):

```bash
git clone https://github.com/sweet-amrood/FoodHub-REACTJS.git
cd FoodHub-REACTJS
```

### Option B — Push this project to a new GitHub repository

Use this if you have the code locally and want to host it on GitHub for the first time.

**Step 1 — Create a new repo on GitHub**

1. Go to [https://github.com/new](https://github.com/new)
2. Set the repository name (e.g. `FoodHub-REACTJS`)
3. Choose **Public** or **Private**
4. Do **not** initialize with a README if you already have one locally
5. Click **Create repository**

**Step 2 — Initialize Git locally (skip if already a git repo)**

```bash
cd project
git init
git branch -M main
```

**Step 3 — Add a `.gitignore` (important)**

Create a root `.gitignore` so dependencies and build files are not uploaded:

```gitignore
node_modules/
dist/
.env
.env.local
*.log
.DS_Store
```

**Step 4 — Commit and push**

```bash
git add .
git commit -m "Initial commit: FoodHub React + Express app"
git remote add origin https://github.com/YOUR_USERNAME/FoodHub-REACTJS.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

### Option C — Fork the repository

To contribute or keep your own copy:

1. Open [https://github.com/sweet-amrood/FoodHub-REACTJS](https://github.com/sweet-amrood/FoodHub-REACTJS)
2. Click **Fork** (top right)
3. Clone your fork:

```bash
git clone https://github.com/YOUR_USERNAME/FoodHub-REACTJS.git
```

### Daily Git workflow

```bash
# Pull latest changes before you start
git pull origin main

# After making changes
git status
git add .
git commit -m "Describe your change clearly"
git push origin main
```

### Working on a feature branch

```bash
git checkout -b feature/checkout-improvements
# make changes, then:
git add .
git commit -m "Improve checkout validation"
git push -u origin feature/checkout-improvements
```

Then open a **Pull Request** on GitHub to merge into `main`.

### Authentication with GitHub

GitHub no longer accepts account passwords for `git push`. Use one of these:

**HTTPS with Personal Access Token (PAT)**

1. GitHub → **Settings** → **Developer settings** → **Personal access tokens**
2. Generate a token with `repo` scope
3. Use the token as your password when Git prompts you

**SSH (recommended for frequent use)**

```bash
ssh-keygen -t ed25519 -C "your_email@example.com"
```

Add the public key (`~/.ssh/id_ed25519.pub`) in GitHub → **Settings** → **SSH and GPG keys**, then:

```bash
git remote set-url origin git@github.com:YOUR_USERNAME/FoodHub-REACTJS.git
```

### What not to commit

Never push these to GitHub:

- `node_modules/` folders
- `.env` files with secrets (API keys, database passwords)
- `dist/` build output
- Local IDE settings (`.vscode/`, `.idea/`)

---

## API Endpoints

| Method | Endpoint       | Description              |
| ------ | -------------- | ------------------------ |
| POST   | `/register`    | Create a new user        |
| POST   | `/login`       | Authenticate a user      |
| POST   | `/placeOrder`  | Save an order to MongoDB |

**Base URL:** `http://localhost:5000`

---

## Available Scripts

### Frontend (`foodhub/`)

| Command         | Description              |
| --------------- | ------------------------ |
| `npm run dev`   | Start development server |
| `npm run build` | Build for production     |
| `npm run preview` | Preview production build |
| `npm run lint`  | Run ESLint               |

### Backend (`server/`)

| Command       | Description                    |
| ------------- | ------------------------------ |
| `npm start`   | Start server with nodemon      |

---

## Troubleshooting

| Problem | Solution |
| ------- | -------- |
| `connection error` on server start | Ensure MongoDB is running on port `27017` |
| Frontend cannot reach API | Confirm backend is running on port `5000` |
| `npm install` fails | Use Node.js v18+ and delete `node_modules`, then reinstall |
| Git push rejected | Run `git pull origin main` first, resolve conflicts, then push |
| Port already in use | Stop other apps on ports `5000` or `5173`, or change the port in config |

---

## Team Collaboration Tips

1. Always **pull before you push** to avoid merge conflicts.
2. Use **clear commit messages** (e.g. `Add cart quantity update`, not `fix stuff`).
3. Open **Pull Requests** for code review instead of pushing directly to `main`.
4. Assign issues on GitHub to track bugs and features.
5. Keep `README.md` updated when setup steps change.

---

## License

This project was created as a university web development assignment. Use and modify it according to your course or team requirements.
