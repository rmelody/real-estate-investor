from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    database_url: str = "postgresql+asyncpg://reinv:reinv_dev@db:5432/reinv"
    clerk_secret_key: str = ""
    clerk_jwt_issuer: str = ""
    app_name: str = "Real Estate Investor API"
    debug: bool = True

    model_config = {"env_file": ".env", "extra": "ignore"}


settings = Settings()
