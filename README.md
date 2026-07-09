# 🌊 OSK-Ocean

Hệ thống quản lý sản phẩm và người dùng với Firebase + FastAPI.

## 📁 Cấu trúc dự án

```
OSK-Ocean/
├── frontend/
│   ├── admin/          # Admin dashboard (Firebase Auth + Firestore)
│   │   ├── css/
│   │   ├── js/
│   │   ├── pages/
│   │   └── index.html
│   └── user/           # User-facing pages (coming soon)
│       ├── css/
│       ├── js/
│       ├── pages/
│       └── index.html
├── backend/            # FastAPI backend (coming soon)
│   ├── app/
│   │   ├── routers/
│   │   ├── models/
│   │   └── schemas/
│   ├── requirements.txt
│   └── .env.example
├── .gitignore
└── README.md
```

## 🚀 Hướng dẫn chạy

### Frontend (Admin)

1. Mở với **Live Server** (VS Code Extension) tại `frontend/admin/index.html`
2. Copy file config Firebase:
   ```bash
   cp frontend/admin/js/firebase-config.example.js frontend/admin/js/firebase-config.js
   ```
3. Điền Firebase credentials thật vào `firebase-config.js`

### Backend (FastAPI) — Coming Soon

```bash
cd backend
python -m venv venv
venv\Scripts\activate        # Windows
pip install -r requirements.txt
cp .env.example .env         # Điền giá trị thật
uvicorn app.main:app --reload
```

## 🔧 Tech Stack

| Layer | Technology |
|-------|-----------|
| Admin Frontend | HTML + CSS + Bootstrap 5 + Vanilla JS |
| User Frontend | HTML + CSS + Bootstrap 5 + Vanilla JS |
| Auth | Firebase Authentication |
| Database | Firebase Firestore |
| Backend API | FastAPI (Python) |

## ⚠️ Bảo mật

- File `firebase-config.js` đã được gitignore — **không commit lên git**
- Luôn dùng file `.example` làm template
- Cấu hình **Firebase Security Rules** trước khi deploy
