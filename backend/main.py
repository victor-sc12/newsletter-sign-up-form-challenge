from fastapi import FastAPI
from pydantic import BaseModel, EmailStr

app = FastAPI()

class Email(BaseModel):
    email: EmailStr

@app.post("/")
def email_post(email: Email):
    return email