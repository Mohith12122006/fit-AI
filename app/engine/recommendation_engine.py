import json
import random
from typing import List, Dict, Any
from app.schemas.models import FullRecommendation, WorkoutPlan, DayPlan, ExercisePlanItem, DietPlan, MealPlanItem

class RecommendationEngine:
    def __init__(self):
        with open('data/exercises.json', 'r') as f:
            self.exercises = json.load(f)
        with open('data/diets.json', 'r') as f:
            self.diets = json.load(f)

    def calculate_metrics(self, user_data):
        weight = user_data.weight
        height = user_data.height
        age = user_data.age
        gender = user_data.gender

        # BMI
        bmi = weight / ((height / 100) ** 2)

        # BMR (Mifflin-St Jeor)
        if gender.lower() == 'male':
            bmr = 10 * weight + 6.25 * height - 5 * age + 5
        else:
            bmr = 10 * weight + 6.25 * height - 5 * age - 161

        # TDEE
        activity_factors = {
            "Sedentary": 1.2,
            "Lightly Active": 1.375,
            "Moderately Active": 1.55,
            "Very Active": 1.725,
            "Extra Active": 1.9
        }
        tdee = bmr * activity_factors.get(user_data.activity_level, 1.2)

        return bmi, bmr, tdee

    def generate_workout(self, user_data):
        days = user_data.workout_days_per_week
        goal = user_data.goal
        equipment = user_data.available_equipment
        difficulty = user_data.fitness_level

        # Split Mapping
        if days <= 2:
            split_name = "Full Body"
            schedule = [{"day": "Day 1", "session": "Full Body"}, {"day": "Day 2", "session": "Full Body"}]
        elif days == 3:
            split_name = "Push/Pull/Legs"
            schedule = [
                {"day": "Monday", "session": "Push"},
                {"day": "Wednesday", "session": "Pull"},
                {"day": "Friday", "session": "Legs"}
            ]
        elif days == 4:
            split_name = "Upper/Lower"
            schedule = [
                {"day": "Monday", "session": "Upper"},
                {"day": "Tuesday", "session": "Lower"},
                {"day": "Thursday", "session": "Upper"},
                {"day": "Friday", "session": "Lower"}
            ]
        else:
            split_name = "PPL + Upper/Lower Hybrid"
            schedule = [
                {"day": "Monday", "session": "Push"},
                {"day": "Tuesday", "session": "Pull"},
                {"day": "Wednesday", "session": "Legs"},
                {"day": "Thursday", "session": "Upper"},
                {"day": "Friday", "session": "Lower"}
            ]

        # Volume Mapping
        volume = {
            "Strength": {"reps": "1-5", "sets": 4, "rest": "180s"},
            "Muscle Gain": {"reps": "8-12", "sets": 3, "rest": "90s"},
            "Weight Loss": {"reps": "12-15", "sets": 3, "rest": "60s"},
            "Fat Loss": {"reps": "12-15", "sets": 3, "rest": "60s"},
            "Endurance": {"reps": "15-20", "sets": 2, "rest": "45s"},
            "General Fitness": {"reps": "10-12", "sets": 3, "rest": "60s"}
        }.get(goal, {"reps": "8-12", "sets": 3, "rest": "60s"})

        # Session mapping to muscle groups
        session_muscles = {
            "Push": ["Chest", "Shoulders", "Triceps"],
            "Pull": ["Back", "Biceps"],
            "Legs": ["Quads", "Hamstrings", "Calves"],
            "Upper": ["Chest", "Back", "Shoulders", "Biceps", "Triceps"],
            "Lower": ["Quads", "Hamstrings", "Calves", "Abs"],
            "Full Body": ["Chest", "Back", "Quads", "Shoulders", "Abs"]
        }

        full_schedule = []
        for day_info in schedule:
            session = day_info["session"]
            muscles = session_muscles.get(session, [])
            exercises_for_day = []

            for muscle in muscles:
                # Filter exercises
                candidates = [
                    e for e in self.exercises
                    if e["primaryMuscle"] == muscle
                    and all(eq in equipment or eq == "Bodyweight" for eq in e["equipment"])
                    and (difficulty == "Advanced" or e["difficulty"] != "Advanced")
                ]

                if candidates:
                    ex = random.choice(candidates)
                    exercises_for_day.append(ExercisePlanItem(
                        id=ex["id"],
                        name=ex["name"],
                        sets=volume["sets"],
                        reps=volume["reps"],
                        rest=volume["rest"],
                        instructions=ex["instructions"]
                    ))

            full_schedule.append(DayPlan(day=day_info["day"], session=session, exercises=exercises_for_day))

        return WorkoutPlan(
            split_name=split_name,
            weekly_schedule=full_schedule,
            warm_up="5-10 mins light cardio, dynamic stretching",
            cool_down="5-10 mins static stretching, foam rolling",
            precautions=["Maintain proper form", "Stay hydrated", "Listen to your body"],
            tips=["Prioritize sleep (7-9 hours)", "Consistent protein intake", "Progressive overload"]
        )

    def generate_diet(self, user_data, tdee):
        goal = user_data.goal
        pref = user_data.diet_preference

        # Caloric Target
        if goal == "Weight Loss" or goal == "Fat Loss":
            target_kcal = tdee - 500
        elif goal == "Muscle Gain":
            target_kcal = tdee + 300
        else:
            target_kcal = tdee

        # Macro Split
        # Protein: 2g per kg weight
        protein_g = 2 * user_data.weight
        protein_kcal = protein_g * 4

        # Fat: 25% of total
        fat_kcal = target_kcal * 0.25
        fat_g = fat_kcal / 9

        # Carbs: remaining
        carb_kcal = target_kcal - protein_kcal - fat_kcal
        carb_g = carb_kcal / 4

        # Meal Selection
        category_map = {
            "Veg": "Vegan", # simplification
            "Vegan": "Vegan",
            "Egg": "Omnivore",
            "Non-Veg": "Omnivore"
        }
        category = category_map.get(pref, "Omnivore")

        meals = [m for m in self.diets if m["category"] == category]

        # Simple selection: 1 of each meal type
        selected_meals = []
        for mt in ["Breakfast", "Lunch", "Dinner", "Snack"]:
            candidates = [m for m in meals if m["mealType"] == mt]
            if candidates:
                m = random.choice(candidates)
                selected_meals.append(MealPlanItem(
                    name=m["name"],
                    meal_type=m["mealType"],
                    calories=m["calories"],
                    macros=m["macros"],
                    ingredients=m["ingredients"],
                    instructions=m["instructions"]
                ))

        return DietPlan(
            daily_calories=int(target_kcal),
            macros={"protein": int(protein_g), "carbs": int(carb_g), "fat": int(fat_g)},
            meals=selected_meals,
            water_intake_goal=user_data.water_intake if user_data.water_intake > 0 else 3.0
        )

    def recommend(self, user_data) -> FullRecommendation:
        bmi, bmr, tdee = self.calculate_metrics(user_data)
        workout = self.generate_workout(user_data)
        diet = self.generate_diet(user_data, tdee)

        return FullRecommendation(
            workout_plan=workout,
            diet_plan=diet,
            lifestyle_tips=[
                "Aim for 7-9 hours of quality sleep.",
                "Stay hydrated: drink at least 3-4 liters of water daily.",
                "Avoid smoking and limit alcohol consumption.",
                "Maintain a consistent workout schedule for best results."
            ]
        )
