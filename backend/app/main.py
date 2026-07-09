from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import auth, users, products

app = FastAPI(
    title="OSK-Ocean API",
    description="Backend API cho dự án OSK-Ocean",
    version="0.1.0"
)

# CORS - cho phép frontend gọi API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # TODO: đổi thành domain thật khi deploy
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def root():
    return {"message": "OSK-Ocean API is running 🚀"}


# TODO: Uncomment khi đã tạo các router
# app.include_router(auth.router, prefix="/auth", tags=["Auth"])
# app.include_router(users.router, prefix="/users", tags=["Users"])
# app.include_router(products.router, prefix="/products", tags=["Products"])
