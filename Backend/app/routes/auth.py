# from fastapi import APIRouter
# from pydantic import BaseModel
# from app.core.database import db

# router = APIRouter()

# # -------------------------
# # Models
# # -------------------------
# class User(BaseModel):
#     name: str
#     phone: str

# class FirebaseUser(BaseModel):
#     phone: str

# # -------------------------
# # Signup (optional)
# # -------------------------
# @router.post("/signup")
# async def signup(user: User):
#     existing = await db.users.find_one({"phone": user.phone})

#     if existing:
#         return {"error": "User already exists"}

#     await db.users.insert_one({
#         "name": user.name,
#         "phone": user.phone
#     })

#     return {"message": "Signup successful"}

# # -------------------------
# # Firebase Login (MAIN)
# # -------------------------
# @router.post("/firebase-login")
# async def firebase_login(user: FirebaseUser):

#     existing = await db.users.find_one({"phone": user.phone})

#     if existing:
#         return {"message": "User already exists"}

#     await db.users.insert_one({
#         "phone": user.phone
#     })

#     return {"message": "User created"}


from fastapi import APIRouter
from pydantic import BaseModel
from app.core.database import db

router = APIRouter()

class FirebaseUser(BaseModel):
    phone: str

@router.post("/firebase-login")
async def firebase_login(user: FirebaseUser):

    if not user.phone:
        return {"error": "Phone required"}

    existing = await db.users.find_one({"phone": user.phone})

    if existing:
        return {"message": "User already exists"}

    await db.users.insert_one({
        "phone": user.phone
    })

    return {"message": "User created"}