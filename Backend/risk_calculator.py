
def calculate_risk(features):

    risk_score = 0
    reasons = []

    if features["url_length"] > 54:
        risk_score += 10
        reasons.append("Unusually long URL")

    if features["domain_length"] > 25:
        risk_score += 10
        reasons.append("Long domain name")

    if features["has_ip"]:
        risk_score += 25
        reasons.append("IP address used as hostname")

    if features["subdomain_count"] >= 3:
        risk_score += 10
        reasons.append("Excessive subdomains")

    if features["digit_count"] >= 5:
        risk_score += 10
        reasons.append("Unusual number of digits")

    if features["path_length"] > 15:
        risk_score += 10
        reasons.append("Unusually long URL path")

    if features["query_length"] > 8:
        risk_score += 10
        reasons.append("Long URL query")

    if features["suspicious_characters"]:
        risk_score += 15
        reasons.append("Suspicious characters found")

    if features["suspicious_words"]:
        risk_score += 10
        reasons.append("Suspicious words found")

    if features["has_suspicious_tld"]:
        risk_score += 15
        reasons.append("Suspicious domain extension")

    if features["has_hyphen"]:
        risk_score += 5
        reasons.append("Hyphen present in domain")

    if features["has_multiple_hyphens"]:
        risk_score += 10
        reasons.append("Multiple hyphens in domain")

    if features["has_many_digits"]:
        risk_score += 10
        reasons.append("Multiple digits in domain")

    if features["is_shortened"]:
        risk_score += 15
        reasons.append("URL shortening service detected")

    if features["uses_free_hosting"]:
        risk_score += 10
        reasons.append("URL hosted on a free hosting platform")

    if features["entropy"] > 4.3:
        risk_score += 10
        reasons.append("High URL randomness")

    risk_score = min(risk_score, 100)

    if risk_score < 10:
        classification = "Safe"
    elif risk_score < 30:
        classification = "Suspicious"
    else:
        classification = "Dangerous"

    return {
        "risk_score": risk_score,
        "classification": classification,
        "reasons": reasons
    }
