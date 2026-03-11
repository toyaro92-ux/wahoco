from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_env: str = "development"
    app_name: str = "Harambee DMV API"
    app_url: str = "http://localhost:3000"
    api_url: str = "http://localhost:8000"
    database_url: str = "postgresql+psycopg://harambee:harambee@postgres:5432/harambee"
    redis_url: str = "redis://redis:6379/0"
    jwt_secret: str = "change_me"
    jwt_refresh_secret: str = "change_me_too"
    access_token_expire_minutes: int = 30
    refresh_token_expire_days: int = 30
    smtp_host: str = "mailpit"
    smtp_port: int = 1025
    smtp_user: str = ""
    smtp_password: str = ""
    email_from: str = "no-reply@harambeedmv.local"

    model_config = SettingsConfigDict(env_file=".env", extra="ignore")


settings = Settings()