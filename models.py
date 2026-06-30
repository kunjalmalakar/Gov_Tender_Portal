from datetime import datetime
from typing import Optional
from sqlmodel import Field, SQLModel

class Tender(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    
    # Sprint 1 Fields
    tender_id: str = Field(unique=True, index=True)
    title: str
    department: str
    closing_date: Optional[str] = None
    official_detail_url: str
    last_updated_time: datetime = Field(default_factory=datetime.utcnow)
    
    # Sprint 2 Fields
    description: Optional[str] = None
    tender_value: Optional[str] = None
    emd: Optional[str] = None
    bid_opening_date: Optional[str] = None
    organization_name: Optional[str] = None
    contact_information: Optional[str] = None
    source_portal: Optional[str] = Field(default="eProcurement Portal (CPPP)")
    
    # Scraper flags
    is_detail_scraped: bool = Field(default=False)
    is_summary_generated: bool = Field(default=False)

# NEW TABLE FOR SPRINT 3
class DocumentLink(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    name: str
    url: str
    description: Optional[str] = None
    
    # Foreign key referencing the Tender table's database auto-increment ID
    tender_db_id: int = Field(foreign_key="tender.id", index=True)