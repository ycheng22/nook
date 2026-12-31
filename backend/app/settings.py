from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    database_url: str
    # Signs the sign-in cookie. Whoever knows it can sign in as the owner.
    session_secret: str = Field(min_length=32)
    # The address people type, which is the frontend
    site_url: str = "http://localhost:4200"
    # Without these the site works, but nobody can sign in
    github_client_id: str = ""
    github_client_secret: str = ""
    owner_github_id: str = ""
    # Without a key the homepage leaves out Ask
    openai_api_key: str = ""
    ai_model: str = "gpt-6-luna"
    # Vercel sets this one itself
    vercel_env: str = "local"


settings = Settings()
