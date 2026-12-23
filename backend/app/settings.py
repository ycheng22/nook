from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    database_url: str
    session_secret: str
    site_url: str = "http://localhost:4200"
    github_client_id: str = ""
    github_client_secret: str = ""
    owner_github_id: str = ""
    vercel_env: str = "local"


settings = Settings()
