from pydantic import BaseConfig

class Settings(BaseConfig):
    PROJECT_NAME: str = "PDF Tool Suite SaaS"
    API_V1_STR: str = "/api/v1"
    SECRET_KEY: str = "YOUR_SUPER_SECRET_KEY_HERE_FOR_DEV_ONLY"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    SQLALCHEMY_DATABASE_URI: str = "sqlite:///./sql_app.db"

settings = Settings()
