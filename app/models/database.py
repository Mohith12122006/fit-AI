from sqlalchemy import create_engine, Column, Integer, String, Float, JSON, ForeignKey
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker, relationship

Base = declarative_base()

class User(Base):
    __tablename__ = 'users'

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    age = Column(Integer)
    gender = Column(String)
    height = Column(Float)
    weight = Column(Float)
    fitness_level = Column(String)
    physique = Column(String)
    goal = Column(String)
    activity_level = Column(String)
    diet_preference = Column(String)

    plans = relationship("Plan", back_populates="user")

class Plan(Base):
    __tablename__ = 'plans'

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey('users.id'))
    workout_data = Column(JSON)
    diet_data = Column(JSON)
    created_at = Column(String) # simplified as string for this demo

    user = relationship("User", back_populates="plans")

# Database setup
DATABASE_URL = "sqlite:///./fitai.db"
engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

def init_db():
    Base.metadata.create_all(bind=engine)
