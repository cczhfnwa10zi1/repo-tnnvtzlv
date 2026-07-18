"""Pydantic-модели запросов и ответов API."""

from datetime import datetime

from pydantic import BaseModel, EmailStr, Field


class ContactRequest(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    email: EmailStr
    message: str = Field(..., min_length=10, max_length=2000)


class ContactResponse(BaseModel):
    ok: bool
    id: str
    received_at: datetime


class SearchResult(BaseModel):
    type: str
    id: str
    title: str
    excerpt: str
    url: str
