
/* ==========================================
   PHISHGUARD - MODULES JAVASCRIPT
========================================== */


/* ==========================================
   1. GENERIC QUIZ FEEDBACK
========================================== */

document.querySelectorAll(
    "[data-feedback-group] .choice"
).forEach(button => {

    button.addEventListener("click", () => {

        const group = button.closest("[data-feedback-group]");

        group.querySelectorAll(".choice").forEach(item => {
            item.classList.remove("correct", "incorrect");
        });

        const correct = button.dataset.correct === "true";

        button.classList.add(
            correct ? "correct" : "incorrect"
        );

        const feedback = group.parentElement.querySelector(".feedback");

        if (feedback) {
            feedback.textContent = correct
                ? "Correct! Pause and verify independently before sharing information."
                : "Not quite. The safer choice is to pause and verify through a trusted channel.";
        }

    });

});


/* ==========================================
   2. VICTIM TRUST METER SCANNER
========================================== */

const scannerTabs = document.querySelectorAll(".scanner-tab");

const scannerForm = document.getElementById("trustScannerForm");

const scannerInput = document.getElementById("scannerInput");

const scannerLabel = document.getElementById("scannerLabel");

const scannerHint = document.getElementById("scannerHint");

const scannerResults = document.getElementById("scannerResults");

const analyseBtn = document.getElementById("analyseBtn");

let selectedScannerType = "url";


/* SCANNER INPUT MODES */

const scannerModes = {

    url: {
        label: "PASTE WEBSITE URL",
        placeholder: "Example: https://example.com",
        hint: "Paste a website URL you want to check."
    },

    email: {
        label: "PASTE EMAIL CONTENT",
        placeholder: "Paste the email subject, sender and message here...",
        hint: "Paste the email content, including sender details if available."
    },

    message: {
        label: "PASTE MESSAGE",
        placeholder: "Paste an SMS, WhatsApp message or suspicious text here...",
        hint: "Paste the message you received. Remove personal information first."
    }

};


/* SWITCH BETWEEN URL, EMAIL AND MESSAGE */

if (scannerTabs.length > 0) {

    scannerTabs.forEach(tab => {

        tab.addEventListener("click", () => {

            scannerTabs.forEach(item => {

                item.classList.remove("active");
                item.setAttribute("aria-pressed", "false");

            });

            tab.classList.add("active");
            tab.setAttribute("aria-pressed", "true");

            selectedScannerType = tab.dataset.type;

            const mode = scannerModes[selectedScannerType];

            scannerLabel.textContent = mode.label;
            scannerInput.placeholder = mode.placeholder;
            scannerHint.textContent = mode.hint;

            scannerInput.value = "";
            scannerResults.hidden = true;

            scannerInput.focus();

        });

    });

}


/* DISPLAY SCANNER ERRORS */

function showScannerMessage(message) {

    scannerResults.hidden = false;

    document.getElementById("trustScore").textContent = "--";

    document.getElementById("scannerTrustFill").style.width = "0%";

    document.getElementById("riskLevel").textContent = "Unable to analyse";

    document.getElementById("riskDescription").textContent = message;

    document.getElementById("riskIndicators").replaceChildren();

}


/* CHECK BASIC URL FORMAT */

function isValidWebsiteURL(value) {

    try {

        const url = new URL(value);

        return (
            url.protocol === "http:" ||
            url.protocol === "https:"
        );

    } catch (error) {

        return false;

    }

}


/* CREATE WARNING INDICATORS SAFELY */

function displayIndicators(indicators) {

    const list = document.getElementById("riskIndicators");

    list.replaceChildren();

    if (!Array.isArray(indicators) || indicators.length === 0) {

        const item = document.createElement("li");

        item.textContent = "No warning indicators were returned.";

        list.appendChild(item);

        return;

    }

    indicators.forEach(indicator => {

        const item = document.createElement("li");

        item.textContent = String(indicator);

        list.appendChild(item);

    });

}


/* DISPLAY BACKEND RESULTS */

function displayScannerResults(data) {

    const riskScore = Number(data.risk_score);

    if (
        !Number.isFinite(riskScore) ||
        riskScore < 0 ||
        riskScore > 100
    ) {

        showScannerMessage(
            "The analysis service returned an invalid risk score. Please try again."
        );

        return;

    }

    // Convert risk score into trust score for the frontend.
    const trustScore = 100 - riskScore;

    document.getElementById("trustScore").textContent = trustScore;

    document.getElementById("scannerTrustFill").style.width =
        `${trustScore}%`;

    document.getElementById("riskLevel").textContent =
        data.classification || "Result unavailable";

    document.getElementById("riskDescription").textContent =
        `Risk score: ${riskScore}/100. ${
            riskScore >= 40
                ? "Warning signs were detected. Be careful and verify independently."
                : "No major warning signs were detected. Always remain cautious."
        }`;

    displayIndicators(data.reasons);

    scannerResults.hidden = false;

}


/* SUBMIT SCANNER INPUT */

if (scannerForm) {

    scannerForm.addEventListener("submit", async event => {

        event.preventDefault();

        const content = scannerInput.value.trim();

        if (!content) {

            scannerInput.focus();
            return;

        }

        if (
            selectedScannerType === "url" &&
            !isValidWebsiteURL(content)
        ) {

            showScannerMessage(
                "Please enter a valid website URL beginning with http:// or https://."
            );

            return;

        }

        if (content.length > 10000) {

            showScannerMessage(
                "Your input is too long. Please shorten it and try again."
            );

            return;

        }


        /* SELECT THE CORRECT BACKEND API */

        let apiURL;
        let requestBody;

        if (selectedScannerType === "url") {

            apiURL = "/api/analyze-url";

            requestBody = {
                url: content
            };

        } else {

            // Email and Message are checked using the message detector.
            apiURL = "/api/analyze-message";

            requestBody = {
                message: content
            };

        }


        /* SHOW LOADING STATE */

        analyseBtn.disabled = true;
        analyseBtn.textContent = "Analysing...";

        scannerResults.hidden = false;

        document.getElementById("trustScore").textContent = "--";

        document.getElementById("scannerTrustFill").style.width = "0%";

        document.getElementById("riskLevel").textContent =
            "Analysis in progress";

        document.getElementById("riskDescription").textContent =
            "Please wait while the content is being analysed.";

        document.getElementById("riskIndicators").replaceChildren();


        try {

            /* SEND INPUT TO FLASK BACKEND */

            const response = await fetch(apiURL, {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(requestBody)

            });


            const data = await response.json();

            if (!response.ok || data.status === "error") {

                throw new Error(
                    data.message || "The scanner service could not process the request."
                );

            }


            /* DISPLAY ACTUAL BACKEND RESULTS */

            displayScannerResults(data);


        } catch (error) {

            showScannerMessage(
                error.message || "Something went wrong while analysing your input. Please try again."
            );

            console.error("Scanner error:", error);


        } finally {

            analyseBtn.disabled = false;

            analyseBtn.textContent = "Analyse Now →";

        }

    });

}


/* ==========================================
   3. ORIGINAL VICTIM TRUST SCENARIO
========================================== */

const trustChoices = document.getElementById("trustChoices");

if (trustChoices) {

    trustChoices.querySelectorAll(".choice").forEach(button => {

        button.addEventListener("click", () => {

            const score = Number(button.dataset.score);

            trustChoices.querySelectorAll(".choice").forEach(item => {
                item.classList.remove("correct", "incorrect");
            });

            button.classList.add(
                score === 2 ? "correct" : "incorrect"
            );

            document.getElementById("trustFill").style.width =
                `${score * 50}%`;

            document.getElementById("trustResult").textContent =
                score === 2
                    ? "Great choice! Checking through a trusted official channel is the safest response."
                    : "Good moment to pause. Avoid relying on the unexpected message; verify independently.";

        });

    });

}
