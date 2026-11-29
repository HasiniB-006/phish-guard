import re

def detect_message(message):
    text = message.lower()
    reasons = []
    risk_score = 0

    # Urgent account threats
    threat_patterns = [
        r"account.{0,30}(block|suspend|deactivat)",
        r"(block|suspend|deactivat).{0,30}account",
        r"immediately",
        r"urgent action",
    ]

    for pattern in threat_patterns:
        if re.search(pattern, text):
            risk_score += 20
            reasons.append("Urgency or account threat")

    # Requests for sensitive information
    sensitive_patterns = [
        r"\botp\b",
        r"\bpassword\b",
        r"\bpin\b",
        r"share.{0,20}(otp|password|pin)",
        r"verify.{0,20}(account|identity)",
    ]

    for pattern in sensitive_patterns:
        if re.search(pattern, text):
            risk_score += 25
            reasons.append("Sensitive information request")

    # Suspicious payment or reward claims
    financial_patterns = [
        r"\bpay immediately\b",
        r"\bpay now\b",
        r"\bclaim.{0,20}(reward|prize)\b",
        r"\bwon.{0,20}(prize|reward)\b",
        r"\bcbi\b",
        r"\bcase registered\b",
    ]

    for pattern in financial_patterns:
        if re.search(pattern, text):
            risk_score += 20
            reasons.append("Suspicious payment or reward")

    # Suspicious links
    if re.search(r"https?://|www\.", text):
        risk_score += 15
        reasons.append("Contains a link")

    # Keep score within 100
    risk_score = min(risk_score, 100)

    classification = (
        "Suspicious" if risk_score >= 40 else "Safe"
    )

    return {
        "message": message,
        "risk_score": risk_score,
        "classification": classification,
        "reasons": list(set(reasons)),
        "urls": re.findall(r"https?://\S+|www\.\S+", text)
    }