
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


/* ==========================================
   1A. SCAM SIMULATION SYSTEM
========================================== */

const simulationChoices = document.getElementById("simulationChoices");

if (simulationChoices) {

    const scenarios = [

        {
            title: "The too-good-to-be-true offer",
            message: "Congratulations! You have been selected for a special student reward. Act quickly and share sensitive details to claim it.",
            warnings: [
                "Unexpected reward or prize",
                "Pressure to act immediately",
                "Request for sensitive information",
                "No clear way to verify the sender"
            ],
            question: "What is the safest next step?",
            options: [
                "Reply immediately to ask for the reward.",
                "Pause and verify the offer independently.",
                "Share an OTP to confirm your identity."
            ],
            answer: 1,
            explanation: "Correct! Unexpected rewards should always be verified independently. Never share OTPs or banking details."
        },

        {
            title: "The digital arrest threat",
            message: "A caller claims to be a police officer and says your identity is involved in a serious crime. They demand that you stay on a video call and transfer money.",
            warnings: [
                "Threatening language",
                "Impersonation of law enforcement",
                "Pressure to remain on a video call",
                "Demand for immediate money transfer"
            ],
            question: "How should you respond?",
            options: [
                "Transfer money to prove your innocence.",
                "Follow every instruction from the caller.",
                "End the call and verify through official channels."
            ],
            answer: 2,
            explanation: "Correct! Genuine law enforcement does not conduct arrests through video calls or demand money transfers to settle cases."
        },

        {
            title: "The fake placement offer",
            message: "Congratulations! You are selected for a high-paying campus placement. Pay a registration fee immediately to confirm your job.",
            warnings: [
                "Guaranteed job without proper selection",
                "Unexpected registration fee",
                "Urgent payment demand",
                "Unverified recruiter"
            ],
            question: "What should you do?",
            options: [
                "Pay the fee immediately.",
                "Verify the recruiter with your placement cell.",
                "Share your bank details with the recruiter."
            ],
            answer: 1,
            explanation: "Correct! Verify job offers directly with your college placement cell or the company's official recruitment channel."
        },

        {
            title: "The urgent banking message",
            message: "Your bank account will be blocked today. Click this unknown link and enter your account details and OTP to prevent suspension.",
            warnings: [
                "Threat of account suspension",
                "Unknown website link",
                "Request for OTP",
                "Urgent pressure to act"
            ],
            question: "What is the safest action?",
            options: [
                "Click the link and enter your OTP.",
                "Forward the OTP to the sender.",
                "Contact the bank using its official number or app."
            ],
            answer: 2,
            explanation: "Correct! Never share OTPs. Contact your bank through its official app, website or verified phone number."
        },

        {
            title: "The malicious application",
            message: "You receive a message asking you to install an unknown application to receive a scholarship. The application requests access to SMS, contacts and other personal information.",
            warnings: [
                "Application from an unknown source",
                "Unnecessary permissions",
                "Unexpected scholarship offer",
                "Potential access to private information"
            ],
            question: "What should you do?",
            options: [
                "Install it and grant all permissions.",
                "Avoid installing it and verify the scholarship officially.",
                "Share the application with friends."
            ],
            answer: 1,
            explanation: "Correct! Install applications only from trusted sources and review permissions carefully before granting access."
        }

    ];

    let currentScenario = 0;
    let simulationScore = 0;
    let answered = false;

    const title = document.getElementById("scenarioTitle");
    const message = document.getElementById("scenarioMessage");
    const warningList = document.getElementById("warningList");
    const question = document.getElementById("scenarioQuestion");
    const feedback = document.getElementById("simulationFeedback");
    const progress = document.getElementById("simulationProgress");
    const nextButton = document.getElementById("nextScenario");
    const tag = document.getElementById("scenarioTag");
    const learningPoint = document.getElementById("learningPoint");
    const result = document.getElementById("simulationResult");

    function loadScenario() {

        const scenario = scenarios[currentScenario];

        answered = false;

        tag.textContent = `SCENARIO ${currentScenario + 1} OF ${scenarios.length}`;
        title.textContent = scenario.title;
        message.textContent = scenario.message;
        question.textContent = scenario.question;
        progress.textContent = `Question ${currentScenario + 1} of ${scenarios.length}`;

        warningList.replaceChildren();

        scenario.warnings.forEach(warning => {
            const item = document.createElement("li");
            item.textContent = warning;
            warningList.appendChild(item);
        });

        learningPoint.textContent = "Identify the warning signs and choose the safest response.";

        feedback.textContent = "";
        feedback.className = "feedback";

        simulationChoices.replaceChildren();

        scenario.options.forEach((option, index) => {

            const button = document.createElement("button");

            button.type = "button";
            button.className = "choice";
            button.textContent = option;

            button.addEventListener("click", () => {

                if (answered) return;

                answered = true;

                const correct = index === scenario.answer;

                if (correct) {
                    simulationScore++;
                }

                simulationChoices.querySelectorAll(".choice").forEach((item, itemIndex) => {

                    item.disabled = true;

                    if (itemIndex === scenario.answer) {
                        item.classList.add("correct");
                    } else if (itemIndex === index && !correct) {
                        item.classList.add("incorrect");
                    }

                });

                feedback.textContent = correct
                    ? scenario.explanation
                    : "Incorrect. " + scenario.explanation;

                feedback.style.color = correct ? "#16a36a" : "#dc4545";

                learningPoint.textContent = scenario.explanation;

                nextButton.disabled = false;

            });

            simulationChoices.appendChild(button);

        });

        nextButton.disabled = true;

        nextButton.textContent =
            currentScenario === scenarios.length - 1
                ? "View Final Result →"
                : "Next Scenario →";

    }

    
nextButton.addEventListener("click", async () => {

    if (!answered) return;

    // Move to the next scenario
    if (currentScenario < scenarios.length - 1) {

        currentScenario++;
        loadScenario();
        return;

    }

    // Save final simulation score
    nextButton.disabled = true;
    nextButton.textContent = "Saving Result...";

    try {

        const response = await fetch("/api/submit-simulation", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                simulation_name: "Scam Awareness Simulation",
                score: simulationScore,
                total_questions: scenarios.length
            })

        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Unable to save result");
        }

        // Display final result
        document.getElementById("scenarioQuestion").hidden = true;
        simulationChoices.hidden = true;
        feedback.hidden = true;
        nextButton.hidden = true;
        progress.hidden = true;

        result.hidden = false;

        document.getElementById("finalSimulationScore").textContent =
            `Your Score: ${simulationScore} / ${scenarios.length}`;

        document.getElementById("finalSimulationMessage").textContent =
            simulationScore === 5
                ? "Excellent! You identified every scam correctly."
                : simulationScore >= 3
                    ? "Good effort! Review the learning points to improve your scam awareness."
                    : "Keep learning! Review the warning signs and try the simulation again.";

        console.log("Simulation result saved:", data);

    } catch (error) {

        console.error("Simulation saving error:", error);

        feedback.textContent =
            "Your score could not be saved. Please try again.";

        feedback.style.color = "#dc4545";

        nextButton.disabled = false;
        nextButton.textContent = "Retry Saving Result →";

    }

});


    document.getElementById("restartSimulation").addEventListener("click", () => {

        currentScenario = 0;
        simulationScore = 0;

        result.hidden = true;
        document.getElementById("scenarioQuestion").hidden = false;
        simulationChoices.hidden = false;
        feedback.hidden = false;
        nextButton.hidden = false;
        progress.hidden = false;

        loadScenario();

    });

    loadScenario();

}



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
