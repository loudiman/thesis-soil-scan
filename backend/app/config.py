from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    database_url: str = "sqlite:///./soil_scan.db"

    class Config:
        env_file = ".env"


settings = Settings()
