from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    # Without a key the homepage leaves out Ask
    openai_api_key: str = ""
    ai_model: str = "gpt-6-luna"


settings = Settings()
