from fastapi import APIRouter, Depends, HTTPException
from fastapi.responses import RedirectResponse
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from app.database import get_async_session
from app.models import Link

router = APIRouter(
    tags=["redirects"]
)

"""
Redirect to the original URL from a generated short code.
"""
@router.get("/{short_code}")
async def redirect_to_original(
    short_code: str, session: AsyncSession = Depends(get_async_session)
):
    result = await session.execute(
        select(Link).where(Link.short_code == short_code, Link.deleted_at.is_(None))
    )
    link = result.scalar_one_or_none()

    if not link:
        raise HTTPException(status_code=404, detail="Link not found")

    return RedirectResponse(url=link.original_url, status_code=307)