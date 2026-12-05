# Ankana Chowdhury — Personal Portfolio

A responsive React + Vite frontend and Flask backend for a personal AI / Data Engineering portfolio.

## Stack
- React, JavaScript, HTML, CSS, Vite
- Flask REST API
- Flask-CORS
- Optional SMTP email delivery for the contact form

## Run locally

### 1. Frontend
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```
Frontend runs at http://localhost:5173.

### 2. Backend
```bash
cd backend
python -m venv .venv
# Windows: .venv\Scripts\activate
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
python app.py
```
API runs at http://localhost:5000.

The contact form sends email only after SMTP settings are configured. Without them, the API returns a clear configuration error rather than pretending a message was sent.

## Personalise before publishing
1. Add your latest PDF resume at `frontend/public/Ankana_Chowdhury_Resume.pdf`.
2. Replace the sample email and social URLs in `frontend/src/data.js`.
3. Review every project description and metric. Keep only details you can confidently discuss in an interview.
4. Add real GitHub project links where available.
5. Update the page title and SEO description in `frontend/index.html`.

## Deployment
- Deploy `frontend` to Vercel. Set `VITE_API_URL` to your deployed Flask API URL.
- Deploy `backend` to Render as a Python web service. Set `FRONTEND_ORIGIN` to your Vercel domain.
- Configure `SMTP_HOST`, `SMTP_PORT`, `SMTP_USERNAME`, `SMTP_PASSWORD`, `CONTACT_RECEIVER`, and `MAIL_FROM` in the backend environment.
- Do not commit `.env` files or credentials.

This is a portfolio starter, not a verified public deployment. Review and personalise the content before sharing it with recruiters.
