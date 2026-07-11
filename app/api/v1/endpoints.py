from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from app.models.database import SessionLocal, User, Plan, init_db
from app.schemas.models import UserQuestionnaire, PredictionResponse, FullRecommendation
from app.engine.recommendation_engine import RecommendationEngine

router = APIRouter()
engine = RecommendationEngine()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.post("/predict", response_model=PredictionResponse)
async def predict(user: UserQuestionnaire, db: Session = Depends(get_db)):
    bmi, bmr, tdee = engine.calculate_metrics(user)

    # Fitness Score calculation (simplified)
    # Based on activity level, experience and goal
    score = 50
    if user.activity_level == "Very Active": score += 20
    if user.fitness_level == "Advanced": score += 20
    if user.fitness_level == "Beginner": score -= 10

    # Physique category based on BMI
    if bmi < 18.5: category = "Underweight"
    elif bmi < 25: category = "Normal"
    elif bmi < 30: category = "Overweight"
    else: category = "Obese"

    return {
        "bmi": round(bmi, 2),
        "bmr": round(bmr, 2),
        "tdee": round(tdee, 2),
        "physique_category": category,
        "fitness_score": min(score, 100)
    }

@router.post("/recommend")
async def recommend(user_data: UserQuestionnaire, db: Session = Depends(get_db)):
    # Save user to DB
    db_user = User(
        name=user_data.name,
        age=user_data.age,
        gender=user_data.gender,
        height=user_data.height,
        weight=user_data.weight,
        fitness_level=user_data.fitness_level,
        physique=user_data.physique,
        goal=user_data.goal,
        activity_level=user_data.activity_level,
        diet_preference=user_data.diet_preference
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)

    # Generate recommendation
    recommendation = engine.recommend(user_data)

    # Save plan to DB
    db_plan = Plan(
        user_id=db_user.id,
        workout_data=recommendation.workout_plan.dict(),
        diet_data=recommendation.diet_plan.dict(),
        created_at="2026-07-06"
    )
    db.add(db_plan)
    db.commit()

    return recommendation

@router.get("/dashboard/{user_id}")
async def get_dashboard(user_id: int, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    plan = db.query(Plan).filter(Plan.user_id == user_id).first()
    if not plan:
        raise HTTPException(status_code=404, detail="Plan not found")

    return {
        "user": user,
        "workout": plan.workout_data,
        "diet": plan.diet_data
    }
