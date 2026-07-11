from fastapi import APIRouter, Response, HTTPException, Depends
from sqlalchemy.orm import Session
from app.models.database import SessionLocal
from app.models.database import Plan
from jinja2 import Template

router = APIRouter()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.get("/export/pdf/{plan_id}")
async def export_pdf(plan_id: int, db: Session = Depends(get_db)):
    plan = db.query(Plan).filter(Plan.id == plan_id).first()
    if not plan:
        raise HTTPException(status_code=404, detail="Plan not found")

    # Simple HTML template
    html_content = f"""
    <html>
        <head><style>body {{ font-family: Arial; }} h1 {{ color: #2d3748; }} .section {{ margin-bottom: 20px; }} </style></head>
        <body>
            <h1>FitAI - Your Personalized Fitness Plan</h1>
            <div class="section">
                <h2>Workout Plan</h2>
                <pre>{plan.workout_data}</pre>
            </div>
            <div class="section">
                <h2>Diet Plan</h2>
                <pre>{plan.diet_data}</pre>
            </div>
        </body>
    </html>
    """

    # Using weasyprint for HTML to PDF
    from weasyprint import HTML
    pdf_bytes = HTML(string=html_content).write_pdf()

    return Response(content=pdf_bytes, media_type="application/pdf", headers={"Content-Disposition": "attachment; filename=fitai_plan.pdf"})
