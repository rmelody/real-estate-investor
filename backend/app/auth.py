from fastapi import Depends, HTTPException, Security
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from clerk_backend_api import Clerk
import os

security = HTTPBearer(auto_error=False)

# Initialize Clerk SDK lazily
_clerk = None


def get_clerk():
    global _clerk
    if _clerk is None:
        _clerk = Clerk(bearer_auth=os.getenv("CLERK_SECRET_KEY", ""))
    return _clerk


async def get_current_user(credentials: HTTPAuthorizationCredentials | None = Security(security)) -> str:
    """Verify Clerk JWT and return user_id."""
    if credentials is None:
        raise HTTPException(status_code=401, detail="Missing authorization header")

    token = credentials.credentials

    try:
        # Clerk SDK verify_token
        clerk = get_clerk()
        verified = clerk.verify_token(token)
        return verified.get("sub", "")
    except Exception as e:
        raise HTTPException(status_code=401, detail=f"Invalid token: {str(e)}")