
import re
import csv
from pathlib import Path

# Campus-related suspicious keywords and phrases



SUSPICIOUS_RULES = {

    "Payment fraud": [
        "registration fee",
        "security deposit",
        "security charge",
        "processing charge",
        "processing fee",
        "verification tax",
        "settlement fee",
        "trading capital",
        "software license fee",
        "departmental fine",
        "portal clearance fee",
        "condonation approval",
        "deposit rs.",
        "pay rs.",
        "transfer rs.",
        "pay to secure",
        "pay to receive",
        "release the grant",
        "release funds",
        "activate your salaried account",
        "salary account pre-activation",
        "dispatch fee",
        "lamination charge"
        "refund alert",
        "tuition fee",
        "upi",
        "onboarding charge",
        "background verification fee",
        "medical and insurance fee",
        "international courier",
        "exam pass guarantee",
        "proxy service",
        "certificate and onboarding charge",
        "forward 90%",
        "keeping 10% commission",
        "license verification charge",
        "clearance and id badge fee",
        "biometric re-verification fee",
        "laptop dispatch fee",
        "agent fee",
        "starter kit",
        "prepaid merchant tasks",
        "processing fee to controller",
        "guaranteed cashback",
        "creative cloud student license verification charge",
        "medical and insurance fee",
        "health card activation fee",
        "refundable background check fee",
        "certificate and account linking fee",
        "mandatory contribution",
        "international tax clearance certificate",
        "biometric verification fee",
    ],

    "Credential theft": [
        "share otp",
        "enter your otp",
        "verify your account",
        "verify password",
        "netbanking login",
        "debit card details",
        "bank account number",
        "ifsc",
        "upi pin",
        "enter your password",
        "share your bank account",
        "college email and password",
        "attached qr code",
        "portal password",
        "microsoft account otp",
        "share your otp",
        "aadhaar and otp",
        "portal login password",
        "portal login password and otp",
        "share your college portal",
        "verify your student status",
        "hall ticket number",
        "bank passbook photo",
        "verify your aadhaar and otp",
        "aadhaar and otp",
        "account linking fee",
    ],

    "Fake placement or job offer": [
        "guaranteed placement",
        "job confirmed",
        "selection confirmed",
        "without aptitude test",
        "selected without exam",
        "share otp",
        "release your offer letter",
        "before hr round",
        "trading analyst role",
        "activate your salaried account"
        "escrow payment coordinator",
        "receive company funds",
        "forward 90%",
        "background verification fee",
        "mandatory medical",
        "joining date",
        "direct screening",
        "laptop dispatch",
        "copy-paste form filling",
        "rating youtube videos",
        "prepaid merchant tasks",
        "earn rs. 3,500 daily"
        "campus offer letter",
        "mandatory medical",
        "joining date",
        "executive assistant",
        "background check fee",
        "virtual interview slot",
    ],

    "Fake internship": [
        "internship fee",
        "pay for internship",
        "work from hostel",
        "receiving client payments",
        "transferring via crypto",
        "zero experience needed",
        "typing simple pdfs",
        "software license fee",
        "first project immediately",
        "direct offer without portfolio review",
        "virtual internship",
        "onboarding charge",
        "direct offer without portfolio review",
        "clearance",
        "id badge fee",
        "ppo",
        "share your college portal login password",
    ],

    "Fake scholarship": [
        "scholarship processing fee",
        "processing charge to release",
        "annual grant",
        "you won rs.",
        "direct approval",
        "selected without exam",
        "registration and portal clearance fee",
        "claim rs.",
        "scholarship desk",
        "scholarship will lapse",
        "biometric re-verification",
        "skip institute verification",
        "guaranteed scholarship sanction",
        "fast-track scholarship",
        "certificate and account linking fee",
        "within 4 hours",
        "biometric re-verification fee",
    ],

    "Suspicious links": [
        "bit.ly/",
        ".ml",
        "http://",
        "telegram @",
        "wipro-verify-onboarding",
        "harvard-cert-in",
        "abc-ugc-verify.top",
        "campus-health-card.top",
        "deloite-careers-in.click",
    ],

    "Impersonation and threats": [
        "grievance cell",
        "exam cell",
        "final warning",
        "before fir registration",
        "internal marks shortage",
        "below passing threshold",
        "question paper leak",
        "official university",
        "roll number",
        "account will be deleted"
        "degree credits will be cancelled",
        "revaluation fast-track",
        "guaranteed pass marks",
        "skip institute verification",
        "final reminder",
        "degree credits will be cancelled",
        "lose hostel medical coverage",
        "national accreditation inspection fund",
        "disciplinary fine",
        "attendance is compulsory",
        "cancelled in 60 minutes",
    ],

    "Suspicious urgency": [
        "immediately",
        "act now",
        "within 24 hours",
        "last chance",
        "urgent",
        "within 1 hour",
        "in 2 hours",
        "before 4 pm",
        "before result declaration",
        "within 4 hours",
        "before 5 pm",
        "tomorrow",
        "in 60 minutes",
    ]
}



def analyze_campus_message(message):

    if not isinstance(message, str) or not message.strip():
        return {
            "classification": "Invalid Input",
            "risk_level": "Unknown",
            "risk_score": 0,
            "matched_rules": []
        }

    message = message.lower()

    matched_rules = []

    for category, keywords in SUSPICIOUS_RULES.items():

        for keyword in keywords:

            if keyword in message:
                matched_rules.append({
                    "category": category,
                    "keyword": keyword
                })

    # Calculate risk score
    risk_score = min(len(matched_rules) * 20, 100)

    # Determine risk level
    if risk_score >= 60:
        risk_level = "High"
        classification = "Suspicious"

    elif risk_score >= 30:
        risk_level = "Medium"
        classification = "Suspicious"

    else:
        risk_level = "Low"
        classification = "No obvious warning signs"

    return {
        "classification": classification,
        "risk_level": risk_level,
        "risk_score": risk_score,
        "matched_rules": matched_rules
    }


def test_campus_dataset():

    dataset_path = Path(__file__).with_name("campus_scam_radar_200.csv")

    total = 0
    correct = 0

    true_positive = 0
    true_negative = 0
    false_positive = 0
    false_negative = 0

    missed_messages = []

    with open(dataset_path, "r", encoding="utf-8") as file:

        reader = csv.DictReader(file)

        for row in reader:

            message = row["message"]
            expected = int(row["expected_label"])

            result = analyze_campus_message(message)

            predicted = 1 if result["classification"] == "Suspicious" else 0

            total += 1

            if predicted == expected:
                correct += 1

            if predicted == 1 and expected == 1:
                true_positive += 1

            elif predicted == 0 and expected == 0:
                true_negative += 1

            elif predicted == 1 and expected == 0:
                false_positive += 1

            elif predicted == 0 and expected == 1:
                false_negative += 1

                missed_messages.append({
                    "category": row["category"],
                    "message": message,
                    "matched_rules": result["matched_rules"]
                })

    accuracy = (correct / total) * 100 if total else 0

    print("\nCAMPUS SCAM RADAR DATASET TEST")
    print("--------------------------------")
    print("Total messages:", total)
    print("Correct predictions:", correct)
    print("Incorrect predictions:", total - correct)
    print("Accuracy:", round(accuracy, 2), "%")

    print("\nCONFUSION MATRIX")
    print("True Positives:", true_positive)
    print("True Negatives:", true_negative)
    print("False Positives:", false_positive)
    print("False Negatives:", false_negative)

    print("\nFIRST 10 MISSED SCAM MESSAGES")
    print("--------------------------------")

    for item in missed_messages[:10]:
        print("\nCategory:", item["category"])
        print("Message:", item["message"])
        print("Matched rules:", item["matched_rules"])


if __name__ == "__main__":
    test_campus_dataset()

