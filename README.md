# FitAI – Smart Workout Recommendation System

FitAI is a production-ready full-stack web application that acts as a virtual fitness trainer. It uses a hybrid knowledge-based AI engine to generate personalized workout and diet recommendations based on a detailed user questionnaire.

## 🚀 Features
- **AI Recommendation Engine**: Personalized workout splits and diet plans based on physique, goals, and available equipment.
- **Multi-Step Questionnaire**: A modern, animated onboarding process using Framer Motion.
- **Interactive Dashboard**: Data-rich dashboard with Recharts for BMI, macronutrients, and fitness scoring.
- **PDF Export**: Professional export of your fitness and diet plan.
- **Modern UI**: Glassmorphism design, dark/light mode support, and mobile-first responsiveness.

## 🛠 Tech Stack
- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, Framer Motion, Recharts, Zustand.
- **Backend**: FastAPI (Python 3.11), SQLAlchemy, SQLite, Pandas, NumPy.
- **DevOps**: Docker, Nginx.

## 📦 Local Setup

### Backend
1. Navigate to the backend directory:
   ```bash
   cd fitai/backend
   ```
2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
3. Run the server:
   ```bash
   uvicorn main:app --reload
   ```
   The API will be available at `http://localhost:8000`.

### Frontend
1. Navigate to the frontend directory:
   ```bash
   cd fitai/frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:5173` (or as specified by Vite).

## 🐳 Docker Deployment
To run the entire application using Docker:

```bash
docker-compose up --build
```
- Frontend: `http://localhost`
- Backend: `http://localhost:8000`

## 📐 Architecture
- **AI Engine**: Uses a deterministic pipeline mapping user goals $\to$ split templates $\to$ exercise selection $\to$ volume mapping.
- **State Management**: Zustand is used for global state across the questionnaire flow.
- **Database**: SQLite for lightweight persistence of user profiles and generated plans.
