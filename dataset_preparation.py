import pandas as pd
# Original dataset
INPUT_FILE = "message_url_trust_dataset_1000.csv"
# New dataset
OUTPUT_FILE = "SMS_Email_Dataset_500.csv"
def prepare_dataset():
    df = pd.read_csv(INPUT_FILE)
    # Clean message text
    df["message_text"] = (
        df["message_text"]
        .fillna("")
        .astype(str)
        .str.strip()
    )
    # Remove empty messages and duplicates
    df = df[df["message_text"] != ""]
    df = df.drop_duplicates(subset=["message_text"])
    # Select balanced records
    genuine = df[df["message_label"] == "legitimate"]
    scam = df[df["message_label"] == "scam"]
    if len(genuine) < 250 or len(scam) < 250:
        raise ValueError("Not enough records for the balanced dataset.")
    genuine = genuine.sample(n=250, random_state=42)
    scam = scam.sample(n=250, random_state=42)
    records = []
    # Create 250 SMS and 250 Email records
    for message_type in ["SMS", "Email"]:
        for label, source in [
            ("Genuine", genuine),
            ("Scam", scam)
        ]:
            # 125 records per label per message type
            start = 0 if message_type == "SMS" else 125
            selected = source.iloc[start:start + 125]
            for _, row in selected.iterrows():
                message = row["message_text"]
                category = row["scam_category"]
                if message_type == "Email":
                    if label == "Genuine":
                        sender = "notification@example.test"
                    else:
                        sender = "alert@example.test"
                    subject_map = {
                        "normal_notification": "Account Notification",
                        "phishing": "Important Account Verification",
                        "payment_scam": "Payment Required",
                        "threat": "Urgent Security Notice",
                        "impersonation": "Official Notice",
                        "prize_scam": "Prize Notification"
                    }
                    subject = subject_map.get(
                        category,
                        "Message Notification"
                    )
                else:
                    sender = "SMS Sender"
                    subject = ""
                records.append({
                    "message_id": row["message_id"],
                    "message_type": message_type,
                    "sender": sender,
                    "subject": subject,
                    "message_text": message,
                    "message_label": label,
                    "scam_category": category,
                    "url": row["url"],
                    "url_label": row["url_label"]
                })
    result = pd.DataFrame(records)
    # Shuffle the final dataset
    result = result.sample(
        frac=1,
        random_state=42
    ).reset_index(drop=True)
    # Validate dataset
    print("Total records:", len(result))
    print("\nMessage type:")
    print(result["message_type"].value_counts())
    print("\nLabels by message type:")
    print(
        result.groupby(
            ["message_type", "message_label"]
        ).size()
    )
    result.to_csv(OUTPUT_FILE, index=False)
    print("\nDataset successfully saved:", OUTPUT_FILE)
if __name__ == "__main__":
    prepare_dataset()