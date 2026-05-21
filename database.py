# from sqlalchemy import create_engine, Column, Integer, String, Text, DateTime
# from sqlalchemy.ext.declarative import declarative_base
# from sqlalchemy.orm import sessionmaker
# from datetime import datetime
# import os
# from dotenv import load_dotenv

# load_dotenv()

# DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./crm.db")

# engine = create_engine(DATABASE_URL)
# SessionLocal = sessionmaker(bind=engine)
# Base = declarative_base()

# class Interaction(Base):
#     __tablename__ = "interactions"
#     id = Column(Integer, primary_key=True, index=True)
#     hcp_name = Column(String(200))
#     interaction_type = Column(String(100))
#     date = Column(String(50))
#     time = Column(String(50))
#     attendees = Column(Text)
#     topics_discussed = Column(Text)
#     materials_shared = Column(Text)
#     samples_distributed = Column(Text)
#     sentiment = Column(String(50))
#     outcomes = Column(Text)
#     follow_up_actions = Column(Text)
#     created_at = Column(DateTime, default=datetime.utcnow)

# Base.metadata.create_all(bind=engine)

# def get_db():
#     db = SessionLocal()
#     try:
#         yield db
#     finally:
#         db.close()