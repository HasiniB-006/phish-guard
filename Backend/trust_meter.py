
import re
from urllib.parse import urlparse
from .url_detector import detect_url
from .message_detector import detect_message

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
    return detect_message(message)