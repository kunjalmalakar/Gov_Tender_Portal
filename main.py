import datetime
from contextlib import asynccontextmanager
from typing import List, Optional
from fastapi import FastAPI, Depends, HTTPException, Query, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from sqlmodel import Session, select, or_
from database import engine
from models import Tender, DocumentLink
from apscheduler.schedulers.background import BackgroundScheduler

# Scraper status tracker
scraper_status = {
    "is_running": False,
    "last_run_time": None,
    "last_run_status": "Never run",
    "total_runs": 0
}

def run_scraper_task():
    global scraper_status
    if scraper_status["is_running"]:
        print("Scheduler: Scraper is already running. Skipping duplicate run.")
        return
        
    scraper_status["is_running"] = True
    scraper_status["last_run_time"] = datetime.datetime.now().isoformat()
    scraper_status["total_runs"] += 1
    print(f"Scheduler: Starting run #{scraper_status['total_runs']}...")
    
    try:
        from cppp_scraper_to_db import run_db_scraper
        run_db_scraper()
        scraper_status["last_run_status"] = "Success"
        print("Scheduler: Run completed successfully.")
    except Exception as e:
        scraper_status["last_run_status"] = f"Failed: {str(e)}"
        print(f"Scheduler: Run failed: {e}")
    finally:
        scraper_status["is_running"] = False

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup: Initialize background scheduler
    scheduler = BackgroundScheduler()
    # Schedule to run every 30 minutes
    scheduler.add_job(run_scraper_task, 'interval', minutes=30, id='cppp_scraper_job')
    scheduler.start()
    print("Scheduler: Background scraper started (runs every 30 minutes).")
    
    # Run once immediately on startup in a separate thread so it doesn't block server startup
    scheduler.add_job(run_scraper_task, 'date', run_date=datetime.datetime.now())
    
    yield
    
    # Shutdown: Clean up scheduler
    scheduler.shutdown()
    print("Scheduler: Background scraper stopped.")

app = FastAPI(title="Tender Discovery API", lifespan=lifespan)

# Enable CORS (Cross-Origin Resource Sharing)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_db():
    with Session(engine) as session:
        yield session

# API 1: Get list of active tenders with search filters
@app.get("/api/tenders")
def get_tenders(
    q: Optional[str] = None,
    dept: Optional[str] = None,
    db: Session = Depends(get_db)
):
    statement = select(Tender)
    if dept:
        statement = statement.where(Tender.department.contains(dept))
    if q:
        q_lower = q.strip().lower()
        if q_lower == 'gem':
            # Prevent false positives with "Management", "Arrangement", "Engagement" in title/department
            statement = statement.where(
                or_(
                    Tender.source_portal.contains(q),
                    Tender.tender_id.contains(q)
                )
            )
        else:
            statement = statement.where(
                or_(
                    Tender.title.contains(q),
                    Tender.tender_id.contains(q),
                    Tender.department.contains(q),
                    Tender.source_portal.contains(q)
                )
            )
        
    tenders = db.exec(statement).all()
    return tenders

# API 2: Get unique department names for the sidebar filters
@app.get("/api/departments")
def get_departments(db: Session = Depends(get_db)):
    all_depts = db.exec(select(Tender.department)).all()
    unique_depts = sorted(list(set(d.split("||")[0] if "||" in d else d for d in all_depts if d)))
    return unique_depts

# API 3: Get a single tender and its document links
@app.get("/api/tenders/{tender_id}")
def get_tender_detail(tender_id: int, db: Session = Depends(get_db)):
    tender = db.get(Tender, tender_id)
    if not tender:
        raise HTTPException(status_code=404, detail="Tender not found")
        
    doc_statement = select(DocumentLink).where(DocumentLink.tender_db_id == tender.id)
    documents = db.exec(doc_statement).all()
    
    return {
        "tender": tender,
        "documents": documents
    }

# API 4: Get status of the background scraper
@app.get("/api/scraper/status")
def get_scraper_status():
    return scraper_status

# API 5: Manually trigger the scraper in the background
@app.post("/api/scraper/trigger")
def trigger_scraper(background_tasks: BackgroundTasks):
    if scraper_status["is_running"]:
        return {
            "status": "already_running",
            "message": "Scraper is already running. Please wait for the current run to complete.",
            "details": scraper_status
        }
    
    background_tasks.add_task(run_scraper_task)
    return {
        "status": "triggered",
        "message": "Scraper run triggered successfully in the background.",
        "details": scraper_status
    }