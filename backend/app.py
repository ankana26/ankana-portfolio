import os
import re
import smtplib
from email.message import EmailMessage
from flask import Flask, jsonify, request
from flask_cors import CORS
from dotenv import load_dotenv

load_dotenv()
app = Flask(__name__)
app.config["MAX_CONTENT_LENGTH"] = 20 * 1024  # 20 KB request limit

allowed_origin = os.getenv("FRONTEND_ORIGIN", "http://localhost:5173")
CORS(app, resources={r"/api/*": {"origins": [allowed_origin]}})

EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")

@app.get("/api/health")
def health():
    return jsonify({"status": "ok", "service": "ankana-portfolio-api"})

@app.post("/api/contact")
def contact():
    data = request.get_json(silent=True) or {}
    name = str(data.get("name", "")).strip()
    email = str(data.get("email", "")).strip()
    message = str(data.get("message", "")).strip()

    if not name or not email or not message:
        return jsonify({"error": "Please complete all fields."}), 400
    if len(name) > 100 or len(email) > 254 or len(message) > 5000:
        return jsonify({"error": "One or more fields are too long."}), 400
    if not EMAIL_RE.match(email):
        return jsonify({"error": "Please enter a valid email address."}), 400

    required = ["SMTP_HOST", "SMTP_USERNAME", "SMTP_PASSWORD", "MAIL_FROM", "CONTACT_RECEIVER"]
    if any(not os.getenv(key) for key in required):
        return jsonify({"error": "The contact email service has not been configured yet. Please email me directly."}), 503

    mail = EmailMessage()
    mail["Subject"] = f"Portfolio enquiry from {name}"
    mail["From"] = os.environ["MAIL_FROM"]
    mail["To"] = os.environ["CONTACT_RECEIVER"]
    mail["Reply-To"] = email
    mail.set_content(f"Name: {name}\nEmail: {email}\n\nMessage:\n{message}")

    try:
        with smtplib.SMTP(os.getenv("SMTP_HOST"), int(os.getenv("SMTP_PORT", "587")), timeout=15) as server:
            server.starttls()
            server.login(os.environ["SMTP_USERNAME"], os.environ["SMTP_PASSWORD"])
            server.send_message(mail)
        return jsonify({"message": "Message sent successfully."}), 200
    except (smtplib.SMTPException, OSError, ValueError):
        app.logger.exception("Contact email delivery failed")
        return jsonify({"error": "Message delivery failed. Please email me directly instead."}), 502

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.getenv("PORT", 5000)), debug=False)
