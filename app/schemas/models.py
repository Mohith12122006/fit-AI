from pydantic import BaseModel, Field
from typing import List, Optional

class UserQuestionnaire(BaseModel):
    name: str
    age: int
    gender: str
    height: float  # cm
    weight: float  # kg
    fitness_level: str  # Beginner, Intermediate, Advanced
    physique: str  # Skinny, Lean, Average, Athletic, Overweight, Obese
    goal: str  # Muscle Gain, Weight Loss, Fat Loss, Strength, Endurance, General Fitness
    activity_level: str  # Sedentary, Lightly Active, Moderately Active, Very Active, Extra Active
    workout_experience: str
    workout_days_per_week: int
    workout_duration: int  # minutes
    gym_home_preference: str
    available_equipment: List[str]
    target_muscle_groups: List[str]
    sleep_duration: int  # hours
    water_intake: float  # liters
    diet_preference: str  # Veg, Vegan, Egg, Non-Veg
    medical_conditions: Optional[str] = None
    previous_injuries: Optional[str] = None
    pain_areas: Optional[str] = None
    allergies: Optional[str] = None
    lifestyle: str  # Smoking/Alcohol

class PredictionResponse(BaseModel):
    bmi: float
    bmr: float
    tdee: float
    physique_category: str
    fitness_score: int

class ExercisePlanItem(BaseModel):
    id: str
    name: str
    sets: int
    reps: str
    rest: str
    instructions: str

class DayPlan(BaseModel):
    day: str
    session: str
    exercises: List[ExercisePlanItem]

class WorkoutPlan(BaseModel):
    split_name: str
    weekly_schedule: List[DayPlan]
    warm_up: str
    cool_down: str
    precautions: List[str]
    tips: List[str]

class MealPlanItem(BaseModel):
    name: str
    meal_type: str
    calories: int
    macros: dict
    ingredients: List[dict]
    instructions: str

class DietPlan(BaseModel):
    daily_calories: int
    macros: dict
    meals: List[MealPlanItem]
    water_intake_goal: float

class FullRecommendation(BaseModel):
    workout_plan: WorkoutPlan
    diet_plan: DietPlan
    lifestyle_tips: List[str]
