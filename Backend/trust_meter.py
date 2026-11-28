
import re
from urllib.parse import urlparse
from url_detector import detect_url

def analyze_url(url):
    result = detect_url(url)

    risk_mapping = {
        "Safe": "Low Risk",
        "Suspicious": "Medium Risk",
        "Dangerous": "High Risk"
    }

    return {
        "risk_score": result["risk_score"],
        "classification": risk_mapping[result["classification"]],
        "reasons": result["reasons"]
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
