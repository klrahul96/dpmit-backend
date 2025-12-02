DPM IT Solutions - Backend

Steps to run:

1. Copy .env.example to .env and fill in MONGO_URI and JWT_SECRET
2. cd backend
3. npm install
4. npm run dev   # requires nodemon OR npm start

Default routes:
- POST  /api/auth/register   (use once to create admin)
- POST  /api/auth/login
- GET   /api/content/:key
- POST  /api/content/:key   (Protected - needs Authorization: Bearer <token>)

Uploaded files are stored in /uploads (development). For production use Cloudinary or S3.
