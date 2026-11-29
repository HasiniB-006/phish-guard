
const messageInput = document.getElementById("messageInput");
const charCount = document.getElementById("charCount");
const scanButton = document.getElementById("scanButton");
const scannerResult = document.getElementById("scannerResult");

// Character counter
if (messageInput) {
    messageInput.addEventListener("input", () => {
        charCount.textContent =
            `${messageInput.value.length} / 3000`;
    });
}

// Display backend analysis
function showResult(result) {
    scannerResult.replaceChildren();

    const heading = document.createElement("span");
    heading.className = "tag";
    heading.textContent = "CAMPUS SCAM RADAR";

    const title = document.createElement("h2");
    title.textContent = result.classification || "Analysis completed";

    const risk = document.createElement("p");
    risk.textContent = `Risk Level: ${result.risk_level}`;

    const score = document.createElement("p");
    score.textContent = `Risk Score: ${result.risk_score}/100`;

    scannerResult.append(heading, title, risk, score);

    const listTitle = document.createElement("h3");
    listTitle.textContent = "Detected warning signs";
    scannerResult.append(listTitle);

    if (result.matched_rules && result.matched_rules.length > 0) {
        const list = document.createElement("ul");
        list.className = "check-list";

        result.matched_rules.forEach(rule => {
            const item = document.createElement("li");
            item.textContent = `${rule.category}: ${rule.keyword}`;
            list.append(item);
        });

        scannerResult.append(list);
    } else {
        const message = document.createElement("p");
        message.textContent = "No warning patterns were detected.";
        scannerResult.append(message);
    }

    const notice = document.createElement("div");
    notice.className = "notice";
    notice.textContent =
        "This is an automated rule-based assessment, not proof of fraud. Verify unexpected messages independently.";

    scannerResult.append(notice);
}

// Send message to Flask backend
if (scanButton) {
    scanButton.addEventListener("click", async () => {
        const message = messageInput.value.trim();

        if (!message) {
            scannerResult.textContent =
                "Please enter a message to analyse.";
            return;
        }

        scanButton.disabled = true;
        scanButton.textContent = "Analysing...";

        try {
            const response = await fetch("/api/campus-analyze", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ message: message })
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Analysis failed");
            }

            showResult(result);

        } catch (error) {
            scannerResult.textContent =
                `Unable to analyse the message: ${error.message}`;
        } finally {
            scanButton.disabled = false;
            scanButton.textContent = "Check warning signs";
        }
    });
}
