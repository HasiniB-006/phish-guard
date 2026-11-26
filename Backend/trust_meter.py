
import re
from urllib.parse import urlparse


def analyze_url(url):

    score = 0
    reasons = []

    url = url.strip()

    parsed_url = urlparse(
        url if "://" in url else "https://" + url
    )

    domain = parsed_url.netloc.lower()

    if not domain:
        return {
            "risk_score": 0,
            "classification": "Invalid URL",
            "reasons": ["Please enter a valid URL."]
        }

    if not url.startswith("https://"):
        score += 15
        reasons.append("Website does not use HTTPS.")

    if re.search(r"\d+\.\d+\.\d+\.\d+", domain):
        score += 30
        reasons.append("URL uses an IP address instead of a domain name.")

    suspicious_words = [
        "login", "verify", "update", "secure",
        "banking", "free", "gift", "prize"
    ]

    for word in suspicious_words:
        if word in url.lower():
            score += 10
            reasons.append(f"Suspicious keyword found: {word}")
    
    if "@" in url:
        score += 20
        reasons.append("URL contains an @ symbol.")

    score = min(score, 100)

    if score >= 60:
        classification = "High Risk"
    elif score >= 30:
        classification = "Medium Risk"
    else:
        classification = "Low Risk"

    return {
        "risk_score": score,
        "classification": classification,
        "reasons": reasons
    }


def analyze_message(message):

    score = 0
    reasons = []

    message = message.lower()

    suspicious_phrases = {
        "urgent": 15,
        "immediately": 15,
        "account blocked": 25,
        "digital arrest": 35,
        "police": 15,
        "share otp": 35,
        "bank account": 10,
        "click here": 20,
        "verify your account": 20,
        "send money": 25
    }

    for phrase, points in suspicious_phrases.items():

        if phrase in message:
            score += points
            reasons.append(
                f"Suspicious phrase detected: {phrase}"
            )

    score = min(score, 100)

    if score >= 60:
        classification = "High Risk"
    elif score >= 30:
        classification = "Medium Risk"
    else:
        classification = "Low Risk"

    return {
        "risk_score": score,
        "classification": classification,
        "reasons": reasons
    }
