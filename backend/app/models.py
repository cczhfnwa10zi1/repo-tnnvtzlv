from datetime import datetime, timezone

from pydantic import BaseModel, EmailStr, Field


class ContactRequest(BaseModel):
    """Payload submitted from the contact form on the website."""

    name: str = Field(..., min_length=2, max_length=120)
    email: EmailStr
    phone: str = Field("", max_length=40)
    message: str = Field(..., min_length=5, max_length=4000)


class ContactResponse(BaseModel):
    ok: bool
    detail: str
    received_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
