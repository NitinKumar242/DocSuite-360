# PDF Tool Suite SaaS

A corporate-grade, full-stack PDF Tool Suite SaaS providing powerful PDF utilities.

## Architecture

- **Frontend**: Next.js 14, Tailwind CSS, Framer Motion, Axios.
- **Backend**: FastAPI, SQLAlchemy, Pydantic, PyPDF, Passlib, Python-Jose.
- **Database**: SQLite (default for development), PostgreSQL (production ready).
- **Authentication**: JWT based (Access Tokens).

## Setup Instructions

### Backend

1. Navigate to the root directory.
2. Install dependencies:
   ```bash
   pip install -r backend/requirements.txt
   ```
3. Run the server:
   ```bash
   uvicorn backend.main:app --host 0.0.0.0 --port 8000 --reload
   ```
   The API will be available at `http://localhost:8000`.

### Frontend

1. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:3000`.

## Developer Details

**Name**: Nitin Kumar (25-CE-112)
**Email**: nitinkumar.dev.xyz@gmail.com
**Phone**: +91 7033027779
**Address**: Gidhauna Baghi, Bhelwa, East Champaran, Bihar 01, 845403

## Features Implemented

- **Core Architecture**: Modular Backend (FastAPI) and Modern Frontend (Next.js).
- **Authentication**: User Registration and Login with JWT.
- **Merge PDF**: Combine multiple PDF files.
- **Compress PDF**: Optimize PDF file size.
- **Responsive UI**: Glassmorphism design, mobile responsive.
- **Developer Branding**: Dedicated page and footer info.
