
from .feature_extractor import extract_features
from .risk_calculator import calculate_risk


def detect_url(url):

    # Extract URL features
    features = extract_features(url)

    # Calculate risk score
    result = calculate_risk(features)

    # Combine all results
    detection_result = {
        "url": features["url"],
        "risk_score": result["risk_score"],
        "classification": result["classification"],
        "reasons": result["reasons"]
    }

    return detection_result


# Run the detector independently
if __name__ == "__main__":

    print("===== URL TRUST METER =====")

    url = input("Enter a URL to check: ")

    result = detect_url(url)

    print("\n----- Detection Result -----")
    print("URL:", result["url"])
    print("Risk Score:", result["risk_score"], "/ 100")
    print("Classification:", result["classification"])

    print("Reasons:")
    if result["reasons"]:
        for reason in result["reasons"]:
            print("-", reason)
    else:
        print("- No suspicious indicators detected.")
