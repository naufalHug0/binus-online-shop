# Binus Online Shop

A full-stack web app built for assignment purposes.

## 🚀 Installation

### 1. Backend Setup

```bash
cd backend

# Install dependencies
npm install
cp .env.example .env # no need to change anything inside .env
```

### 2. Frontend Setup

```bash
# Navigate to frontend directory (from project root)
cd frontend

npm install
cp .env.example .env # no need to change anything inside .env
```

## ⚙️ Configuration

### Backend Configuration

**Update `package.json` scripts in `./backend`:**

```json
{
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  }
}
```

## 🏃 Running the Application

### Option 1: Run Both Servers Separately

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
# Server will start at http://localhost:5001
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
# App will open at http://localhost:5173
```