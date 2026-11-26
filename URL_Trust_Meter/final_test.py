import pandas as pd
from sklearn.model_selection import train_test_split

# Load existing 1000 URL dataset
df = pd.read_csv("dataset/sample_1000.csv")

# Split into 70% training and 30% testing
train_data, test_data = train_test_split(
    df,
    test_size=0.30,
    random_state=42,
    stratify=df["label"]
)

# Save both datasets
train_data.to_csv("dataset/train_urls.csv", index=False)
test_data.to_csv("dataset/test_urls.csv", index=False)

print("===== DATASET SPLITTING COMPLETED =====")
print("Total URLs:", len(df))
print("Training URLs:", len(train_data))
print("Testing URLs:", len(test_data))

print("\nTraining label distribution:")
print(train_data["label"].value_counts())

print("\nTesting label distribution:")
print(test_data["label"].value_counts())