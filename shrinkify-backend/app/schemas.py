from pydantic import BaseModel
from typing import Optional

class LinkCreate(BaseModel):
    original_url: str
    client_id: str
    created_at: Optional[str] = None

class LinkResponse(BaseModel):
    id: int
    short_code: str
    original_url: str
    created_at: str

    class Config:
        from_attributes = True

class PaginatedLinksResponse(BaseModel):
    items: list[LinkResponse]
    total: int
    page: int
    totalPages: int