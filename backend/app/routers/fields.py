from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from ..database import get_db
from ..models.field import Field
from ..schemas.field import FieldOut

router = APIRouter(prefix="/fields", tags=["fields"])


@router.get("/", response_model=list[FieldOut])
def list_fields(db: Session = Depends(get_db)):
    return db.query(Field).all()


@router.get("/{field_id}", response_model=FieldOut)
def get_field(field_id: int, db: Session = Depends(get_db)):
    field = db.query(Field).filter(Field.id == field_id).first()
    if not field:
        raise HTTPException(status_code=404, detail="Field not found")
    return field
