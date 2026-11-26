from urllib.parse import urlparse
import ipaddress
import re
import math
from collections import Counter


def extract_features(url):

    if not url.startswith(("http://", "https://")):
        url = "http://" + url

    parsed = urlparse(url)
    domain = parsed.hostname or ""
    domain_lower = domain.lower()

    # Suspicious TLD detection
    suspicious_tlds = [
        "click", "top", "xyz", "tk",
        "buzz", "gq", "sbs", "club"
    ]

    tld = domain_lower.split(".")[-1] if "." in domain_lower else ""

    has_suspicious_tld = tld in suspicious_tlds

    # Domain characteristics
    has_hyphen = "-" in domain_lower
    has_multiple_hyphens = domain_lower.count("-") >= 2

    has_many_digits = sum(
        char.isdigit() for char in domain_lower
    ) >= 3

    # URL parts
    path = parsed.path
    query = parsed.query

    url_length = len(url)
    domain_length = len(domain)
    number_of_dots = domain.count(".")
    dot_count = url.count(".")

    # IP address detection
    try:
        ipaddress.ip_address(domain)
        has_ip = True
    except ValueError:
        has_ip = False

    parts = domain.split(".")

    subdomain_count = (
        max(len(parts) - 2, 0) if not has_ip else 0
    )

    tld_length = len(parts[-1]) if len(parts) > 1 else 0

    # Character analysis
    digit_count = sum(char.isdigit() for char in url)

    special_count = len(
        re.findall(r"[^a-zA-Z0-9]", url)
    )

    digit_ratio = digit_count / url_length if url_length else 0
    special_ratio = special_count / url_length if url_length else 0

    uses_https = parsed.scheme == "https"

    # URL shortener detection
    shorteners = [
        "bit.ly", "tinyurl.com", "t.co", "is.gd",
        "cutt.ly", "ow.ly", "qrco.de", "rebrand.ly",
        "urlz.fr", "ln.run", "l.ead.me", "q-r.to",
        "clk.li", "l.wl.co"
    ]

    is_shortened = domain_lower in shorteners

    # Free hosting detection
    hosting_platforms = [
        "weebly.com", "pages.dev", "webwave.dev",
        "blogspot.com", "sites.google.com",
        "wixsite.com", "webflow.io",
        "firebaseapp.com", "vercel.app"
    ]

    uses_free_hosting = any(
        domain_lower == platform or
        domain_lower.endswith("." + platform)
        for platform in hosting_platforms
    )

    # Suspicious characters
    suspicious_characters = [
        char for char in ["@", "%"]
        if char in url
    ]

    # Suspicious words
    suspicious_words = [
        word for word in [
            "login", "verify", "update", "secure",
            "bank", "account", "password", "confirm"
        ]
        if word in (domain + path + query).lower()
    ]

    # URL entropy
    counts = Counter(url)

    entropy = -sum(
        (count / url_length) * math.log2(count / url_length)
        for count in counts.values()
    ) if url_length else 0

    # Path and query
    path_length = len(path)
    query_length = len(query)

    return {
        "url": url,
        "url_length": url_length,
        "domain_length": domain_length,
        "number_of_dots": number_of_dots,
        "dot_count": dot_count,
        "has_ip": has_ip,
        "subdomain_count": subdomain_count,
        "tld_length": tld_length,
        "digit_count": digit_count,
        "special_count": special_count,
        "digit_ratio": digit_ratio,
        "special_ratio": special_ratio,
        "uses_https": uses_https,
        "is_shortened": is_shortened,
        "uses_free_hosting": uses_free_hosting,
        "has_suspicious_tld": has_suspicious_tld,
        "has_hyphen": has_hyphen,
        "has_multiple_hyphens": has_multiple_hyphens,
        "has_many_digits": has_many_digits,
        "suspicious_characters": suspicious_characters,
        "suspicious_words": suspicious_words,
        "entropy": entropy,
        "path_length": path_length,
        "query_length": query_length
    }