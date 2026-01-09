# 🎬 MyFlix - Movie Watchlist Application

A Netflix-inspired movie watchlist web application built with React and Express. Browse trending movies, search for your favorites, and create your personal watchlist!

## ✨ Features

### 🔐 Authentication & Security
- **User Registration** - Create your personal account
- **Secure Login** - JWT-based authentication
- **Password Visibility Toggle** - Eye icon to show/hide passwords
- **Protected Routes** - Access control for authenticated users only

### 🎥 Movie Browsing
- **Hero Carousel** - Auto-rotating featured movies with manual controls
- **Trending Movies** - See what's popular this week
- **Popular Movies** - Browse all-time favorites
- **Movie Details Modal** - Click any movie for full details including:
  - Backdrop image and poster
  - Movie tagline and overview
  - Rating, year, and runtime
  - Genres and budget information
  - Production companies

### 💝 Personal Watchlist
- **Add to Favorites** - Heart icon on any movie card
- **My List Page** - View all your saved movies
- **Quick Remove** - Remove movies from favorites easily
- **Persistent Storage** - Your favorites are saved to your account

### 🔍 Search Functionality
- **Real-time Search** - Find any movie by title
- **Search Results** - View all matching movies
- **Interactive Cards** - Click to see details

### 📱 Responsive Design
- **Mobile-Friendly** - Works perfectly on phones and tablets
- **Netflix-Inspired UI** - Dark theme with smooth animations
- **Hover Effects** - Interactive movie cards with overlays

---

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern UI library
- **React Router DOM** - Client-side routing
- **Axios** - HTTP requests
- **CSS3** - Custom styling with animations

### Backend
- **Node.js** - JavaScript runtime
- **Express** - Web framework
- **JWT** - Secure authentication tokens
- **Bcrypt** - Password hashing
- **CORS** - Cross-origin resource sharing

### External API
- **TMDB API** - The Movie Database for movie data

---

## 📋 Prerequisites

Before you begin, make sure you have:

- **Node.js** (version 14 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Git** - [Download here](https://git-scm.com/)
- **TMDB API Key** (free) - [Get it here](https://www.themoviedb.org/)
- **VS Code** (recommended) - [Download here](https://code.visualstudio.com/)

---

## 🚀 Installation & Setup

### Step 1: Clone the Repository

```bash
git clone https://github.com/yourusername/myflix-movie-app.git
cd myflix-movie-app
```

Or download the ZIP file and extract it.

---

### Step 2: Get Your TMDB API Key

1. Go to [https://www.themoviedb.org/](https://www.themoviedb.org/)
2. Create a **free account**
3. Go to **Settings → API**
4. Click **"Request an API Key"**
5. Choose **"Developer"** option
6. Fill out the form:
   - **Type of Use**: Education/Learning
   - **Application Name**: MyFlix Student Project
   - **Application URL**: http://localhost:3000
   - **Application Summary**: Learning project for web development
7. **Copy your API Key (v3 auth)**

---

### Step 3: Setup Backend Server

Open a terminal in VS Code:

```bash
# Navigate to backend folder
cd express-server

# Install dependencies
npm install

# This will take 1-2 minutes
```

**Configure Environment Variables:**

1. Open `express-server/.env` file
2. Add your TMDB API key:

```env
PORT=5000
JWT_SECRET=your-super-secret-jwt-key-change-this-12345
TMDB_API_KEY=afb2e1201a964586d434c052e41e3c8c
```

3. **Save the file** (Ctrl+S or Cmd+S)

**Start the Backend Server:**

```bash
npm start
```

✅ **You should see:**
```
Server is running on port 5000
Make sure to set your TMDB_API_KEY in .env file
```

**Keep this terminal running!** Don't close it.

---

### Step 4: Setup Frontend Application

Open a **NEW terminal** in VS Code (click the + button):

```bash
# Navigate to frontend folder
cd web-client

# Install dependencies
npm install

# This will take a couple of minutez
```

**Start the Frontend Server:**

```bash
npm start
```

✅ **Your browser should automatically open to** `http://localhost:3000`

If it doesn't open automatically, manually go to `http://localhost:3000`

---

## 🎯 Using the Application

### First Time Setup

1. **Register an Account**
   - Click **"Sign up now"** on the login page
   - Fill in your details:
     - Username: `johndoe`
     - Email: `john@example.com`
     - Password: `password123` (min 6 characters)
   - Click **"Sign Up"**

2. **Explore the Home Page**
   - See the **hero carousel** with trending movies
   - Use **< >** arrows to navigate manually
   - Watch it **auto-rotate** every 5 seconds
   - Click **"More Info"** to see movie details

3. **Add Movies to Your List**
   - Hover over any movie card
   - Click the **❤️ heart icon** to add to favorites
   - Click again to remove

4. **Search for Movies**
   - Click the **🔍 search icon** in the navbar
   - Type a movie name (e.g., "Inception")
   - Press Enter or click the search button
   - Click any movie to see full details

5. **View Your Watchlist**
   - Click **"My List"** in the navbar
   - See all your favorite movies
   - Click any movie for details
   - Remove movies using the heart icon

---

## 🎨 Application Features Guide

### Hero Carousel
- **Auto-rotation**: Changes every 5 seconds
- **Manual navigation**: Click left/right arrows
- **Indicators**: Red dots show current position
- **More Info button**: Opens detailed modal

### Movie Cards
- **Hover effect**: Overlay with movie info appears
- **Heart icon**: Add/remove from favorites
- **Click**: Opens detailed movie modal
- **Rating & Year**: Displayed on hover

### Movie Details Modal
- **Full backdrop image**
- **Movie tagline** (if available)
- **Complete overview**
- **Genres, runtime, budget**
- **Production companies**
- **Add/Remove from list** button

### User Menu
- **Avatar button**: Shows first letter of username
- **Dropdown menu**: View profile info
- **Sign out**: Logout securely

---

## 📁 Project Structure

```
myflix-movie-app/
├── express-server/          # Backend API
│   ├── .env                 # Environment variables (API keys)
│   ├── .gitignore          # Ignored files
│   ├── package.json        # Backend dependencies
│   └── server.js           # Main server file
│
├── web-client/             # Frontend React App
│   ├── public/
│   │   └── index.html      # HTML template
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   │   ├── MovieCard.js
│   │   │   ├── MovieModal.js
│   │   │   └── Navbar.js
│   │   ├── context/        # State management
│   │   │   └── AuthContext.js
│   │   ├── pages/          # Page components
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── Home.js
│   │   │   ├── Favorites.js
│   │   │   └── Search.js
│   │   ├── services/       # API calls
│   │   │   └── api.js
│   │   ├── styles/         # CSS files
│   │   │   ├── index.css
│   │   │   ├── Auth.css
│   │   │   ├── Home.css
│   │   │   ├── Navbar.css
│   │   │   ├── MovieCard.css
│   │   │   ├── MovieModal.css
│   │   │   ├── Favorites.css
│   │   │   └── Search.css
│   │   ├── App.js          # Main app component
│   │   └── index.js        # Entry point
│   ├── .gitignore
│   └── package.json        # Frontend dependencies
│
├── mobile-client/          # Future mobile app
└── README.md              # This file
```

---

## 🔧 Terminal Commands Quick Reference

### Starting the Application

```bash
# Terminal 1 - Backend
cd express-server
npm start

# Terminal 2 - Frontend
cd web-client
npm start
```

### Stopping the Application

Press `Ctrl+C` in each terminal to stop the servers.

### Installing New Packages

```bash
# Backend
cd express-server
npm install package-name

# Frontend
cd web-client
npm install package-name
```

### Clearing Cache (if issues occur)

```bash
# Backend
cd express-server
rm -rf node_modules
npm install

# Frontend
cd web-client
rm -rf node_modules
npm install
```

---

## 🐛 Troubleshooting

### Backend Issues

**"TMDB_API_KEY is not set"**
- ✅ Make sure you added your API key to `.env` file
- ✅ Restart the backend server (Ctrl+C, then `npm start`)

**"Port 5000 already in use"**
- ✅ Change PORT in `.env` file to 5001
- ✅ Update proxy in `web-client/package.json` to `http://localhost:5001`

**"Cannot find module"**
- ✅ Run `npm install` in the express-server folder
- ✅ Delete `node_modules` folder and run `npm install` again

### Frontend Issues

**"Failed to fetch movies"**
- ✅ Make sure backend server is running (check Terminal 1)
- ✅ Verify backend shows "Server is running on port 5000"

**"Cannot connect to server"**
- ✅ Check that backend is running on port 5000
- ✅ Verify `web-client/package.json` has: `"proxy": "http://localhost:5000"`

**"Port 3000 already in use"**
- ✅ Close any other React apps
- ✅ When prompted, press `Y` to use a different port

**Movies not loading:**
- ✅ Check your TMDB API key is valid
- ✅ Make sure you're logged in
- ✅ Open browser console (F12) to check for errors

**Images not showing:**
- ✅ Check internet connection
- ✅ TMDB servers might be down (rare, try again later)

### Login Issues

**"Invalid credentials"**
- ✅ Make sure you registered an account first
- ✅ Check email and password are correct
- ✅ Password is case-sensitive

**Can't register:**
- ✅ Make sure all fields are filled
- ✅ Password must be at least 6 characters
- ✅ Email must be valid format

---

## 💾 Data Storage Notes

**Important:** This application uses **in-memory storage** for demonstration purposes.

- ✅ User accounts and favorites are stored in server memory
- ⚠️ Data is **cleared when the server restarts**
- ⚠️ This is **NOT suitable for production**

---

## 🔒 Security Notes

**For Learning Purposes Only:**
- Uses simple JWT authentication
- Passwords are hashed with bcrypt
- In-memory storage (data not persisted)

**For Production, you would need:**
- Real database with encryption
- HTTPS/SSL certificates
- Rate limiting
- More robust security measures


## 📄 License

This project is for **educational purposes only**.

Movie data provided by [The Movie Database (TMDB)](https://www.themoviedb.org/).

---

## 🤝 Credits

- **Movie Data**: [TMDB API](https://www.themoviedb.org/)
- **Design Inspiration**: Netflix
- **Icons**: SVG icons from various sources
- **Developer**: [Your Name]

---

