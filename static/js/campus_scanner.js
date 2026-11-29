
const messageInput = document.getElementById("messageInput");

const charCount = document.getElementById("charCount");

const scanButton = document.getElementById("scanButton");

const scannerResult = document.getElementById("scannerResult");


if (messageInput) {

    messageInput.addEventListener("input", () => {

        charCount.textContent =
            `${messageInput.value.length} / 3000`;

    });

}


const patterns = [

    {
        label: "Urgency or pressure",

        regex: /\b(urgent|immediately|right now|act fast|within \d+ hours|last chance|account suspended)\b/i,

        detail: "The message may be pressuring the reader to act without checking."
    },

    {
        label: "Sensitive information request",

        regex: /\b(otp|one.time.password|password|pin|cvv|bank details|card details)\b/i,

        detail: "Never share passwords, OTPs, PINs or full payment-card details in response to an unexpected message."
    },

    {
        label: "Payment demand",

        regex: /\b(pay|payment|processing fee|transfer|deposit|send money|fee)\b/i,

        detail: "An unexpected payment demand should be independently verified."
    },

    {
        label: "Unrealistic reward or offer",

        regex: /\b(won|winner|selected|free gift|guaranteed job|scholarship|prize|reward)\b/i,

        detail: "Unexpected rewards or guaranteed opportunities can be used to attract attention."
    },

    {
        label: "Threat or intimidation",

        regex: /\b(arrest|legal action|police case|fine|penalty|warrant|digital arrest)\b/i,

        detail: "Threatening language can be used to frighten people into acting quickly."
    },

    {
        label: "Secrecy or discouraging verification",

        regex: /\b(don't tell|do not tell|keep this secret|don't contact|do not contact|don't verify)\b/i,

        detail: "A request to keep things secret or avoid verification is a warning sign."
    }

];


function showResult(title, items, note) {

    scannerResult.replaceChildren();

    const heading = document.createElement("span");

    heading.className = "tag";

    heading.textContent = "EDUCATIONAL REVIEW";

    const h2 = document.createElement("h2");

    h2.textContent = title;

    scannerResult.append(heading, h2);


    if (items.length) {

        const list = document.createElement("ul");

        list.className = "check-list";

        items.forEach(item => {

            const li = document.createElement("li");

            const strong = document.createElement("strong");

            strong.textContent = item.label;

            const p = document.createElement("p");

            p.textContent = item.detail;

            li.append(strong, p);

            list.append(li);

        });

        scannerResult.append(list);

    } else {

        const p = document.createElement("p");

        p.textContent =
            "No selected warning patterns were detected. That does not prove the message is genuine or safe.";

        scannerResult.append(p);

    }


    const notice = document.createElement("div");

    notice.className = "notice";

    notice.textContent = note;

    scannerResult.append(notice);

}


if (scanButton) {

    scanButton.addEventListener("click", () => {

        const text = messageInput.value.trim();

        if (!text) {

            showResult(
                "Add a message first",
                [],
                "Paste text you want to review. Remove personal details before doing so."
            );

            return;

        }


        const found = patterns.filter(pattern => {

            return pattern.regex.test(text);

        });


        showResult(

            found.length
                ? `${found.length} possible warning sign(s) found`
                : "No selected warning signs found",

            found,

            "This simple educational checker uses selected text patterns only. It cannot confirm fraud, inspect links or attachments, or guarantee safety. Verify unexpected requests independently."

        );

    });

}
