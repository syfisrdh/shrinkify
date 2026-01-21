import os
from dotenv import load_dotenv

load_dotenv()

class Config:
    PROJECT_NAME: str = "Shrinkify API"
    VERSION: str = "0.1.0"
    
    DATABASE_URL: str = os.getenv("DATABASE_URL")
    FRONTEND_URL: str = os.getenv("FRONTEND_URL", "http://localhost:3000")

config = Config()