from Backend.message_detector import detect_message

test_data = [

    # SAFE MESSAGES (20)

    ("Good morning, have a wonderful day.", "Safe"),
    ("Your college fee payment was received successfully.", "Safe"),
    ("Your class starts tomorrow at 9 AM.", "Safe"),
    ("Your parcel has been delivered successfully.", "Safe"),
    ("Your electricity bill is due next Monday.", "Safe"),
    ("Your bank statement is ready to download.", "Safe"),
    ("Your appointment is confirmed for 11 AM.", "Safe"),
    ("Thank you for attending our meeting today.", "Safe"),
    ("Your exam timetable has been published.", "Safe"),
    ("Your library book is due tomorrow.", "Safe"),
    ("Your salary has been credited to your account.", "Safe"),
    ("Your train ticket booking is confirmed.", "Safe"),
    ("Please attend the project review on Friday.", "Safe"),
    ("Your application has been successfully submitted.", "Safe"),
    ("Your order is being shipped today.", "Safe"),
    ("The meeting has been postponed to Monday.", "Safe"),
    ("Please check the college website for updates.", "Safe"),
    ("Your account balance is available in the banking app.", "Safe"),
    ("The location pin is shared with you.", "Safe"),
    ("Your subscription will renew next month.", "Safe"),

    # SUSPICIOUS MESSAGES (20)

    ("Your bank account will be blocked. Share your OTP now.", "Suspicious"),
    ("Share your password immediately to access your account.", "Suspicious"),
    ("CBI case registered against you. Pay immediately.", "Suspicious"),
    ("You won a prize. Claim your reward and pay now.", "Suspicious"),
    ("Your account will be suspended. Verify your account now.", "Suspicious"),
    ("Digital arrest case registered. Pay immediately.", "Suspicious"),
    ("Your account is deactivated. Enter your OTP.", "Suspicious"),
    ("Urgent action required. Provide your password.", "Suspicious"),
    ("Share your OTP using this link: https://fake-example.com", "Suspicious"),
    ("Your account is blocked. Enter your password.", "Suspicious"),
    ("Enter your PIN immediately to avoid account suspension.", "Suspicious"),
    ("Verify your identity using your OTP immediately.", "Suspicious"),
    ("Your account is suspended. Enter your password now.", "Suspicious"),
    ("Police case registered against you. Pay immediately.", "Suspicious"),
    ("Claim your reward and pay now to receive your prize.", "Suspicious"),
    ("You won a prize. Claim your prize immediately.", "Suspicious"),
    ("Your account is blocked. Share your PIN.", "Suspicious"),
    ("Urgent action to verify your account using OTP.", "Suspicious"),
    ("Your account is deactivated. Send your password immediately.", "Suspicious"),
    ("Your bank account is blocked. Click https://fake-example.com and enter your OTP.", "Suspicious")
]

correct = 0
total = len(test_data)

true_positive = 0
true_negative = 0
false_positive = 0
false_negative = 0

print("MESSAGE DETECTION TEST RESULTS")
print("=" * 50)

for message, actual in test_data:

    result = detect_message(message)
    predicted = result["classification"].strip().lower()

    actual = actual.lower()

    if predicted == actual:
        correct += 1

    if actual == "suspicious" and predicted == "suspicious":
        true_positive += 1

    elif actual == "safe" and predicted == "safe":
        true_negative += 1

    elif actual == "safe" and predicted == "suspicious":
        false_positive += 1

    elif actual == "suspicious" and predicted == "safe":
        false_negative += 1

    print("\nMessage:", message)
    print("Actual:", actual)
    print("Predicted:", predicted)

accuracy = (correct / total) * 100

precision = (
    true_positive / (true_positive + false_positive) * 100
    if true_positive + false_positive else 0
)

recall = (
    true_positive / (true_positive + false_negative) * 100
    if true_positive + false_negative else 0
)

f1_score = (
    2 * precision * recall / (precision + recall)
    if precision + recall else 0
)

print("\n" + "=" * 50)
print("FINAL EVALUATION")
print("=" * 50)

print("Total Messages:", total)
print("Correct Predictions:", correct)
print("Incorrect Predictions:", total - correct)
print("Accuracy:", round(accuracy, 2), "%")
print("Precision:", round(precision, 2), "%")
print("Recall:", round(recall, 2), "%")
print("F1 Score:", round(f1_score, 2), "%")

print("\nCONFUSION MATRIX")
print("True Positive:", true_positive)
print("True Negative:", true_negative)
print("False Positive:", false_positive)
print("False Negative:", false_negative)

print("=" * 50)