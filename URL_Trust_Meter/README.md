URL Trust Meter – URL Detection Module

1. Project Overview

The URL Trust Meter is a rule-based URL detection system designed to identify potentially harmful URLs.

It analyses URL characteristics, assigns weighted risk scores and classifies URLs into three categories:

- Safe
- Suspicious
- Dangerous

The system also provides explanations for the indicators that contribute to a URL's risk score.

2. Technologies Used

- Python 3
- Pandas
- Regular Expressions
- Python URL Parsing
- Scikit-learn (dataset splitting and evaluation utilities)
- VS Code

3. Project Structure

URL_Trust_Meter/
│
├── dataset/
│   ├── dataset.csv
│   ├── cleaned_urls.csv
│   ├── sample_1000.csv
│   ├── train_urls.csv
│   ├── test_urls.csv
│   └── prediction_report.csv
│
├── url_detector.py
├── feature_extractor.py
├── risk_calculator.py
├── data_cleaning.py
├── test_urls.py
├── evaluate_model.py
├── prediction_report.py
├── final_test.py
├── analyze_dataset.py
├── create_sample.py
└── README.md

4. Dataset

The project uses a URL phishing dataset.

- Original dataset: 116,600 URLs
- Cleaned dataset: 115,231 URLs
- Working sample: 1,000 URLs
- Safe URLs: 500
- Phishing URLs: 500
- Training dataset: 700 URLs
- Testing dataset: 300 URLs

The working sample was divided into training and testing datasets using stratified splitting.

5. URL Feature Extraction

The system extracts several URL characteristics, including:

- URL length
- Domain length
- IP address usage
- Number of subdomains
- Number of digits
- Suspicious characters
- Suspicious words
- HTTPS usage
- URL shortening services
- Free hosting platforms
- Suspicious domain extensions
- Hyphens and multiple digits in domains
- URL entropy
- Path length
- Query length

6. Risk Calculation

The system uses a weighted rule-based scoring mechanism.

Examples of risk weights:

Suspicious Indicator| Risk Points
IP address used as hostname| +25
Suspicious characters| +15
Suspicious domain extension| +15
URL shortening service| +15
Long URL| +10
Long domain name| +10
Suspicious words| +10
Excessive subdomains| +10
High URL randomness| +10

Additional rules are applied for digits, hyphens, free hosting platforms and URL path/query characteristics.

The final risk score is capped at 100.

7. URL Classification

URLs are classified according to their calculated risk score.

Risk Score| Classification
0–9| Safe
10–29| Suspicious
30–100| Dangerous

8. Performance Evaluation

The detector was evaluated using 300 testing URLs.

Performance Metrics

Metric| Result
Accuracy| 87.67%
Precision| 88.44%
Recall| 86.67%
F1 Score| 87.54%

Confusion Matrix

- True Positives: 130
- True Negatives: 133
- False Positives: 17
- False Negatives: 20

For binary evaluation, both Suspicious and Dangerous classifications are treated as positive detections, while Safe is treated as negative.

Evaluation limitation: The detection rules were developed after examining the full 1,000-URL sample, including the testing portion. Therefore, the testing results are exploratory and should not be considered a fully independent evaluation.

9. How to Run

Install the required libraries:

pip install pandas scikit-learn

Run the URL detector:

python url_detector.py

Run the final evaluation:

python final_test.py

10. Output

The system provides:

- URL being analysed
- Risk score out of 100
- Classification (Safe, Suspicious or Dangerous)
- Reasons for suspicious indicators

11. Limitations

- Detection is based on predefined rules and weighted indicators.
- Some phishing URLs may not be detected.
- Some legitimate URLs may receive elevated risk scores.
- HTTPS does not guarantee that a URL is safe.
- URL shorteners and free hosting platforms are indicators, not proof of malicious activity.
- The system does not verify website content or follow redirects.
- The evaluation is exploratory because the rules were developed after examining the full working sample.

12. Conclusion

The URL Trust Meter provides a basic rule-based approach to identifying potentially harmful URLs. It extracts URL features, calculates weighted risk scores and provides explanations to help users understand suspicious indicators.

The project demonstrates how predefined detection rules and feature analysis can be used to assess URL risk without using a machine learning classification model.