from sqlmodel import SQLModel, create_engine

# SQLite file name
sqlite_file_name = "tenders.db"
sqlite_url = f"sqlite:///{sqlite_file_name}"

engine = create_engine(sqlite_url, echo=True)

def create_db_and_tables():
    # Import both classes so SQLModel registers them
    from models import Tender, DocumentLink  
    SQLModel.metadata.create_all(engine)

if __name__ == "__main__":
    print("Creating database and tables...")
    create_db_and_tables()
    print("Done!")