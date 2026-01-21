import math
from datetime import datetime, timezone
import shortuuid
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, update, func

from app.database import get_async_session
from app.models import Link
from app.schemas import LinkCreate, LinkResponse, PaginatedLinksResponse

router = APIRouter(
    prefix="/links",
    tags=["links"]
)

"""
Get paginated list of links along with search and sorting.
"""
@router.get("", response_model=PaginatedLinksResponse)
async def get_links(
    page: int = 1,
    limit: int = 5,
    search: str | None = None,
    sort: str = "newest",
    client_id: str | None = None,
    session: AsyncSession = Depends(get_async_session),
):
    offset = (page - 1) * limit

    query = select(Link).where(Link.deleted_at.is_(None))

    if client_id:
        query = query.where(Link.client_id == client_id)

    if search:
        query = query.where(Link.original_url.ilike(f"%{search}%"))

    count_query = select(func.count()).select_from(query.subquery())
    count_result = await session.execute(count_query)
    total = count_result.scalar()

    if sort == "oldest":
        query = query.order_by(Link.id.asc())
    else:
        query = query.order_by(Link.id.desc())

    query = query.offset(offset).limit(limit)

    result = await session.execute(query)
    items = result.scalars().all()

    return {
        "items": [LinkResponse.model_validate(item) for item in items],
        "total": total,
        "page": page,
        "totalPages": math.ceil(total / limit) if total > 0 else 0,
    }


"""
Create new short link from a given URL.
"""
@router.post("", response_model=LinkResponse)
async def create_link(
    link_data: LinkCreate, session: AsyncSession = Depends(get_async_session)
):
    short_code = shortuuid.uuid()[:7]

    created_at_str = (
        link_data.created_at
        if link_data.created_at
        else datetime.now(timezone.utc).isoformat()
    )

    new_link = Link(
        short_code=short_code,
        original_url=link_data.original_url,
        client_id=link_data.client_id,
        created_at=created_at_str,
    )

    session.add(new_link)
    await session.commit()
    await session.refresh(new_link)

    return LinkResponse(
        id=new_link.id,
        short_code=new_link.short_code,
        original_url=new_link.original_url,
        created_at=new_link.created_at,
    )


"""
Link soft delete.
"""
@router.delete("/{short_code}")
async def delete_link(
    short_code: str, 
    client_id: str | None = None,
    session: AsyncSession = Depends(get_async_session)
):
    query = select(Link).where(Link.short_code == short_code, Link.deleted_at.is_(None))
    
    if client_id:
        query = query.where(Link.client_id == client_id)
    
    result = await session.execute(query)
    link = result.scalar_one_or_none()

    if not link:
        raise HTTPException(status_code=404, detail="Link not found")

    deleted_at_str = datetime.now(timezone.utc).isoformat()
    await session.execute(
        update(Link)
        .where(Link.short_code == short_code)
        .values(deleted_at=deleted_at_str)
    )
    await session.commit()

    return {"message": "Link deleted successfully"}