
/* ==========================================
   PHISHGUARD - CYBER AWARENESS ACADEMY
   20 Lessons | Pre-test | Mini-quizzes | Final Test
========================================== */

const preQuestions = [
    ["What is cybersecurity?", ["Protecting digital devices and information", "Making websites", "Playing online games", "Increasing internet speed"], 0],
    ["What is a strong password?", ["123456", "Your name", "A long, unique combination of characters", "Your birthday"], 2],
    ["What is phishing?", ["A computer update", "A trick used to steal sensitive information", "A search engine", "A type of browser"], 1],
    ["What should you do with a suspicious link?", ["Click it immediately", "Share it", "Verify it before opening", "Enter your password"], 2],
    ["What does OTP stand for?", ["One Time Password", "Online Transfer Process", "Open Text Protocol", "One Type Program"], 0],
    ["What is 2FA?", ["Two-Factor Authentication", "Two File Access", "Fast File Application", "Two-Folder Account"], 0],
    ["What is malware?", ["A safe application", "Malicious software", "A website design", "A password manager"], 1],
    ["What should you do if someone asks for your banking OTP?", ["Share it", "Post it online", "Keep it private", "Send it to a friend"], 2],
    ["Which is safer when using public Wi-Fi?", ["Accessing sensitive accounts without caution", "Sharing passwords", "Using trusted secure connections", "Disabling all security"], 2],
    ["What is the official Indian cybercrime reporting portal?", ["cybercrime.gov.in", "example.com", "google.com", "shopping.com"], 0]
];

const modules = [
    {
        title: "Cybersecurity Foundations",
        description: "Understand the basics of staying safe online.",
        lessons: [0, 1, 2, 3, 4]
    },
    {
        title: "Understanding Phishing",
        description: "Recognise deceptive messages, links and websites.",
        lessons: [5, 6, 7, 8, 9]
    },
    {
        title: "Everyday Online Scams",
        description: "Learn about common digital scams.",
        lessons: [10, 11, 12, 13, 14]
    },
    {
        title: "Protection and Response",
        description: "Build safer habits and learn how to respond.",
        lessons: [15, 16, 17, 18, 19]
    }
];

// Each question: [question, options, correct option index]
const lessons = [
    {
        title: "What is Cybersecurity?",
        intro: "Cybersecurity means protecting computers, mobile phones, networks and digital information from unauthorised access, misuse or damage.",
        terms: [["Cyber", "Related to computers, networks and digital technology."], ["Security", "Protection from risks and threats."]],
        points: ["It protects personal information and online accounts.", "It helps keep devices and networks secure.", "It includes safe habits as well as security technology."],
        example: "Using a screen lock and keeping your phone software updated are simple cybersecurity habits.",
        tip: "Think before sharing personal information or clicking unfamiliar links.",
        quiz: [
            ["What is the main purpose of cybersecurity?", ["To protect digital systems and information", "To make devices heavier", "To increase screen brightness", "To create social media posts"], 0],
            ["Which is an example of cybersecurity?", ["Sharing your password", "Using a screen lock", "Ignoring software updates", "Clicking every link"], 1],
            ["Cybersecurity applies to:", ["Only computers", "Only banks", "Digital devices, networks and information", "Only gaming consoles"], 2]
        ]
    },
    {
        title: "Why Is Online Safety Important?",
        intro: "We use the internet for learning, communication, shopping and payments. Online safety helps protect our identity, privacy, money and accounts.",
        terms: [["Privacy", "Control over personal information."], ["Identity theft", "Misuse of someone's personal information while pretending to be them."]],
        points: ["Personal details can be misused.", "Online scams can cause financial loss.", "Safe habits help protect your reputation and accounts."],
        example: "A public social media post containing your phone number may expose information you did not intend to share widely.",
        tip: "Share only the information necessary, and review your privacy settings.",
        quiz: [
            ["Why is online safety important?", ["To protect personal information", "To increase followers", "To make the internet slower", "To avoid learning"], 0],
            ["What is privacy?", ["Sharing everything publicly", "Control over personal information", "A type of virus", "A browser"], 1],
            ["Which is a safer habit?", ["Posting passwords", "Sharing OTPs", "Reviewing privacy settings", "Accepting every request"], 2]
        ]
    },
    {
        title: "Common Cyber Threats",
        intro: "A cyber threat is a possible danger to a device, account, network or information. Threats can involve deceptive messages, malicious software or unauthorised access.",
        terms: [["Threat", "Something that could cause harm."], ["Vulnerability", "A weakness that could be misused."], ["Malware", "Software designed to cause harm or perform unwanted actions."]],
        points: ["Phishing uses deceptive communication.", "Malware can affect devices and data.", "Unauthorised access happens when someone accesses an account or system without permission."],
        example: "An unexpected attachment may contain harmful software. Verify the sender before opening attachments.",
        tip: "Keep software updated and be cautious with unexpected files.",
        quiz: [
            ["What is a cyber threat?", ["A possible danger to digital systems", "A computer desk", "A safe password", "A screen setting"], 0],
            ["What does malware mean?", ["Useful hardware", "Malicious software", "A web browser", "A network cable"], 1],
            ["Unauthorised access means:", ["Logging into your own account", "Updating an app", "Accessing a system without permission", "Changing your wallpaper"], 2]
        ]
    },
    {
        title: "Passwords and Account Security",
        intro: "Passwords help prevent other people from accessing your accounts. A strong password should be difficult to guess and unique to each important account.",
        terms: [["Password", "A secret combination used to access an account."], ["Password manager", "A tool that securely stores and helps manage passwords."]],
        points: ["Use long, unique passwords.", "Avoid names, birthdays and common patterns.", "Never share passwords with other people.", "Use a reputable password manager if appropriate."],
        example: "Using the same password for email and shopping accounts means one compromised password could put both accounts at risk.",
        tip: "Use a different password for every important account.",
        quiz: [
            ["Which password practice is safer?", ["Using your birthday", "Using one password everywhere", "Using long, unique passwords", "Writing passwords in public"], 2],
            ["Why should passwords be unique?", ["To reduce the impact if one account is compromised", "To make them easier to guess", "To share them quickly", "To avoid logging in"], 0],
            ["What is a password manager?", ["A social network", "A tool to manage passwords securely", "A gaming app", "A search engine"], 1]
        ]
    },
    {
        title: "Two-Factor Authentication (2FA)",
        intro: "Two-factor authentication adds another verification step when signing in. It helps protect an account even if a password is exposed.",
        terms: [["Authentication", "The process of checking that someone is who they claim to be."], ["2FA", "Using two different types of verification to access an account."]],
        points: ["A password is one authentication factor.", "A second factor may be an authenticator app or security key.", "Never share verification codes with someone who contacts you unexpectedly."],
        example: "An account may ask for your password and then a code from an authenticator app.",
        tip: "Enable 2FA on important accounts when available.",
        quiz: [
            ["What does 2FA stand for?", ["Two-Factor Authentication", "Two File Access", "Two-Folder Application", "Fast Account Access"], 0],
            ["Why is 2FA useful?", ["It removes all online risks", "It adds another layer of account protection", "It shares your password", "It disables your account"], 1],
            ["Should you share an unexpected login code with a caller?", ["Always", "Only with strangers", "No, keep it private", "Post it publicly"], 2]
        ]
    },
    {
        title: "What Is Phishing?",
        intro: "Phishing is a deceptive attempt to trick people into revealing sensitive information, clicking unsafe links or taking actions that benefit a scammer.",
        terms: [["Phishing", "A deceptive attempt to obtain information or access."], ["Impersonation", "Pretending to be another person or organisation."]],
        points: ["Messages may pretend to come from banks or familiar services.", "They may create urgency or fear.", "They may ask for passwords, OTPs or payment details."],
        example: "A message claiming that your account will be blocked unless you verify your details through an unfamiliar link may be phishing.",
        tip: "Contact the organisation through its official app or website instead of using the message link.",
        quiz: [
            ["What is phishing?", ["A type of online scam", "A computer keyboard", "A safe update", "A video format"], 0],
            ["What might a phishing message request?", ["A favourite colour", "Passwords or OTPs", "A book review", "A music playlist"], 1],
            ["What should you do with a suspicious account warning?", ["Immediately enter details", "Forward it to everyone", "Verify through an official channel", "Reply with your password"], 2]
        ]
    },
    {
        title: "How Phishing Works",
        intro: "Phishing often begins with a deceptive email, message, call or website. The scammer tries to gain trust, create urgency and persuade someone to reveal information or perform an action.",
        terms: [["Deception", "Making something false appear genuine."], ["Credential", "A login detail used to access an account."]],
        points: ["A message may imitate a trusted organisation.", "A link may lead to a misleading website.", "The victim may be asked to enter private details.", "Verification through a trusted channel can help prevent harm."],
        example: "A delivery message may claim a parcel is delayed and ask you to provide information on an unfamiliar website.",
        tip: "Do not rely on logos or display names as proof that a message is genuine.",
        quiz: [
            ["What may happen first in a phishing attempt?", ["A deceptive message arrives", "Your device becomes faster", "Your screen changes colour", "A safe update installs"], 0],
            ["Why might a scam message create urgency?", ["To encourage careful research", "To pressure someone into acting quickly", "To improve security", "To explain a lesson"], 1],
            ["How can you verify a suspicious message?", ["Use its unknown link", "Share your OTP", "Contact the organisation independently", "Reply with personal details"], 2]
        ]
    },
    {
        title: "Types of Phishing Attacks",
        intro: "Phishing can happen through different communication channels. Recognising the names helps you understand warnings and security advice.",
        terms: [["Email phishing", "Deceptive emails sent to potential victims."], ["Smishing", "Phishing through SMS or text messages."], ["Vishing", "Phishing through voice calls."]],
        points: ["Email phishing uses deceptive emails.", "Smishing uses text messages.", "Vishing uses phone calls.", "Some attacks target a particular person or organisation."],
        example: "A fake bank text is an example of smishing. A caller pretending to be bank support may be an example of vishing.",
        tip: "Treat unexpected requests for confidential information with caution, regardless of the channel.",
        quiz: [
            ["What is smishing?", ["Phishing through text messages", "Phishing through printed books", "A software update", "A password type"], 0],
            ["What is vishing?", ["A fake website", "Phishing through voice calls", "A computer game", "A file format"], 1],
            ["Email phishing uses:", ["Only phone calls", "Only QR codes", "Deceptive emails", "Only printed letters"], 2]
        ]
    },
    {
        title: "Spotting Fake Emails and Messages",
        intro: "Suspicious messages may contain unusual requests, unexpected attachments, misleading sender details or pressure to act quickly.",
        terms: [["Sender address", "The email address an email appears to come from."], ["Attachment", "A file included with an email or message."]],
        points: ["Check the complete sender address.", "Be cautious about unexpected attachments.", "Look for unusual requests or unexpected payment instructions.", "Verify important requests independently."],
        example: "An email display name may say 'University Office' while the actual sender address belongs to an unrelated domain.",
        tip: "When in doubt, contact the organisation using contact details you already trust.",
        quiz: [
            ["Which detail should you check in an email?", ["Only the logo", "The complete sender address", "The font colour", "The background image"], 1],
            ["What should you do with an unexpected attachment?", ["Open it immediately", "Forward it to everyone", "Verify the sender first", "Upload it publicly"], 2],
            ["A familiar display name proves an email is genuine.", ["True", "False", "Always", "Only on weekends"], 1]
        ]
    },
    {
        title: "Suspicious Links and Fake Websites",
        intro: "Some deceptive websites imitate trusted services. A familiar-looking design does not prove that a website is genuine.",
        terms: [["URL", "The address of a page or resource on the internet."], ["Domain", "The main registered name identifying a website."]],
        points: ["Read website addresses carefully.", "Be cautious of misspellings and unexpected domain names.", "Do not enter passwords after following an unsolicited link.", "Use bookmarks or official apps for important services."],
        example: "A website address that slightly changes the spelling of a familiar brand may be misleading.",
        tip: "Navigate to important websites yourself rather than trusting unexpected links.",
        quiz: [
            ["What is a URL?", ["A website address", "A password", "A phone number", "A type of virus"], 0],
            ["Does a familiar website design prove a site is genuine?", ["Yes, always", "No", "Only on mobile", "Only at night"], 1],
            ["What is a safer way to visit your bank online?", ["Use an unexpected text link", "Use a random search advertisement", "Use the official app or a trusted bookmark", "Follow a caller's instructions"], 2]
        ]
    },
    {
        title: "OTP and UPI Scams",
        intro: "Payment-related scams may involve impersonation, false payment claims or attempts to persuade people to reveal confidential codes. An OTP should remain private.",
        terms: [["OTP", "One-Time Password, a temporary verification code."], ["UPI", "Unified Payments Interface, a system for instant bank-to-bank payments in India."], ["UPI PIN", "A confidential PIN used to authorise certain UPI transactions."]],
        points: ["Never share an OTP or UPI PIN.", "Check payment status in your own trusted payment app.", "Receiving money does not require you to disclose your UPI PIN.", "Be cautious of screenshots presented as proof of payment."],
        example: "Someone sends a payment screenshot, but the money does not appear in your own payment app. Verify the transaction independently.",
        tip: "Never disclose your UPI PIN or OTP to another person.",
        quiz: [
            ["Should you share your UPI PIN with a caller?", ["Yes", "No", "Only if they say they are support", "Only with a stranger"], 1],
            ["How should you verify a payment?", ["Trust any screenshot", "Ask for an OTP", "Check your own trusted payment app", "Trust a message alone"], 2],
            ["What does OTP mean?", ["One-Time Password", "Online Transfer Payment", "Open Text Page", "One Type Process"], 0]
        ]
    },
    {
        title: "Online Shopping Scams",
        intro: "Online shopping scams may involve fake stores, misleading offers, counterfeit goods or requests to pay outside a trusted platform.",
        terms: [["Seller", "A person or business offering a product for sale."], ["Secure payment", "A payment process that uses appropriate protections."]],
        points: ["Check seller reviews and details.", "Be cautious of prices that seem unrealistically low.", "Read return and refund policies.", "Avoid payment requests through unrelated channels."],
        example: "A social media page offers an expensive product at an unusually low price and insists on direct payment before providing any details.",
        tip: "Use reputable shopping platforms and keep transaction records.",
        quiz: [
            ["Which may be a warning sign in online shopping?", ["Clear return policies", "Verified seller information", "Unusually low prices with pressure to pay", "A detailed product description"], 2],
            ["What should you check before purchasing?", ["Only the product colour", "Seller details and reviews", "The seller's favourite song", "Nothing"], 1],
            ["Where is it safer to keep payment records?", ["In a public post", "Nowhere", "In a private, secure place", "In a stranger's chat"], 2]
        ]
    },
    {
        title: "Social Media Scams",
        intro: "Social media scams may use fake profiles, impersonation, giveaway claims or messages that encourage users to share personal details.",
        terms: [["Impersonation account", "A profile pretending to represent another person or organisation."], ["Giveaway scam", "A misleading prize offer used to obtain information or money."]],
        points: ["Check whether an account is authentic.", "Be careful with unexpected prize messages.", "Do not share login codes.", "Review privacy and account security settings."],
        example: "A fake profile copies a friend's photograph and messages you asking for urgent financial help.",
        tip: "Verify unusual requests by contacting the person through another trusted method.",
        quiz: [
            ["What is an impersonation account?", ["A genuine verified account", "A profile pretending to be someone else", "A private folder", "A browser setting"], 1],
            ["What should you do if a friend's account sends an unusual money request?", ["Send money immediately", "Share your OTP", "Verify with your friend independently", "Post their message publicly"], 2],
            ["What can improve social media account safety?", ["Sharing passwords", "Using unique passwords and 2FA", "Accepting every request", "Posting private details"], 1]
        ]
    },
    {
        title: "Job and Internship Scams",
        intro: "Fraudulent job or internship offers may promise unrealistic benefits, imitate real companies or request suspicious payments and personal information.",
        terms: [["Recruitment", "The process of finding and selecting candidates for a role."], ["Verification", "Checking whether information is genuine and accurate."]],
        points: ["Verify vacancies on the company's official careers page.", "Be cautious if someone demands payment to guarantee a job.", "Check email domains and recruiter identity.", "Do not send sensitive identity documents without verifying the request."],
        example: "A message promises a guaranteed internship but asks for an unexplained registration fee before sharing any company details.",
        tip: "Confirm opportunities directly through official company channels.",
        quiz: [
            ["What is a warning sign of a job scam?", ["A clear job description", "An official careers page", "A demand for unexplained payment to guarantee selection", "A formal interview"], 2],
            ["How can you verify an internship?", ["Trust a forwarded message", "Check the company's official website", "Pay immediately", "Share your password"], 1],
            ["Should you send sensitive documents to an unverified recruiter?", ["Yes", "No", "Always", "Only after a random call"], 1]
        ]
    },
    {
        title: "QR Code and Payment Scams",
        intro: "QR codes can open websites or initiate payment actions. A QR code should not be treated as trustworthy simply because it looks official.",
        terms: [["QR code", "A scannable code that can contain information such as a web link."], ["Payee", "The person or organisation receiving a payment."]],
        points: ["Check the payee details before approving payment.", "Do not scan unexpected codes from unknown sources without checking.", "Be cautious of QR codes placed over legitimate ones.", "Never enter confidential information on an unfamiliar page."],
        example: "A fake payment QR code is placed over a shop's genuine code. The customer should verify the displayed recipient before paying.",
        tip: "Always check the recipient name and amount before confirming a payment.",
        quiz: [
            ["What should you check before approving a QR payment?", ["Only the QR colour", "The recipient and amount", "The phone wallpaper", "Nothing"], 1],
            ["A QR code can contain:", ["Only photographs", "Only passwords", "A web link or other information", "Only music"], 2],
            ["What is a safer payment habit?", ["Approve without checking", "Check the recipient details", "Share your PIN", "Trust every printed code"], 1]
        ]
    },
    {
        title: "Safe Browsing Habits",
        intro: "Safe browsing means using the internet carefully, checking websites and avoiding unnecessary risks when visiting pages or downloading files.",
        terms: [["Browser", "Software used to access websites."], ["HTTPS", "A protocol that encrypts communication between a browser and a website."]],
        points: ["Keep your browser updated.", "Download files from trusted sources.", "Check website addresses.", "Remember that HTTPS alone does not prove a site is honest."],
        example: "A fake shopping website may still use HTTPS. You should also verify the domain and business details.",
        tip: "Use official websites and avoid downloading unknown files.",
        quiz: [
            ["What is a browser?", ["A device charger", "Software used to access websites", "A payment PIN", "A social media post"], 1],
            ["Does HTTPS guarantee that a website is genuine?", ["Yes, always", "No", "Only on laptops", "Only for shopping"], 1],
            ["Where should you download software?", ["Unknown pop-ups", "Random message links", "Trusted official sources", "Unverified advertisements"], 2]
        ]
    },
    {
        title: "Privacy and Personal Information",
        intro: "Personal information can identify or describe you. Protecting it means thinking carefully about what you share, where you share it and who can access it.",
        terms: [["Personal information", "Information relating to an identifiable person."], ["Data privacy", "Appropriate handling and protection of personal information."]],
        points: ["Avoid publicly sharing sensitive details.", "Review app permissions.", "Think before posting location information.", "Use privacy controls on online accounts."],
        example: "A photograph of an identity card posted publicly may reveal details that others could misuse.",
        tip: "Share less personal information publicly and check permissions regularly.",
        quiz: [
            ["Which is personal information?", ["A public weather report", "Your phone number", "A general news headline", "A public holiday date"], 1],
            ["What should you review in an app?", ["Only its icon", "Your wallpaper", "Its permissions", "Your screen brightness"], 2],
            ["What is a safer social media habit?", ["Posting identity documents", "Sharing your live location publicly", "Limiting personal information", "Sharing account passwords"], 2]
        ]
    },
    {
        title: "Malware and Ransomware Basics",
        intro: "Malware is software designed to perform harmful or unwanted actions. Ransomware is a type of malware that can prevent access to files or systems and demand payment.",
        terms: [["Malware", "Malicious software."], ["Ransomware", "Malware that can lock or encrypt data and demand a ransom."], ["Antivirus", "Software that helps detect and handle malicious programs."]],
        points: ["Malware may arrive through unsafe downloads or attachments.", "Keep devices and applications updated.", "Back up important files regularly.", "Use trusted security software."],
        example: "An unexpected attachment may contain malware. Avoid opening it until the sender and file are verified.",
        tip: "Keep backups and install software only from trusted sources.",
        quiz: [
            ["What is malware?", ["Malicious software", "A safe browser", "A keyboard shortcut", "A network provider"], 0],
            ["What is ransomware?", ["A photo editor", "A type of malware that can restrict access to data", "A password manager", "A search engine"], 1],
            ["Which habit can help protect important files?", ["Never updating", "Opening unknown attachments", "Keeping regular backups", "Sharing files publicly"], 2]
        ]
    },
    {
        title: "What to Do After a Cyber Fraud",
        intro: "If you suspect a cyber fraud, act promptly. Use trusted channels, contact your bank or service provider when relevant and preserve useful transaction information.",
        terms: [["Evidence", "Information that may help explain or investigate an incident."], ["Transaction ID", "A reference number associated with a transaction."]],
        points: ["Contact your bank or payment provider promptly if money is involved.", "Use official channels to secure affected accounts.", "Preserve messages and transaction references.", "Report the incident through appropriate official channels."],
        example: "If you notice an unauthorised payment, contact your bank using its official contact details and report the incident promptly.",
        tip: "In India, call 1930 promptly for financial cyber fraud and use the official cybercrime reporting portal.",
        quiz: [
            ["What should you do if you notice an unauthorised bank transaction?", ["Ignore it", "Contact your bank promptly through official channels", "Share your PIN", "Delete every record"], 1],
            ["Which information may help when reporting fraud?", ["Transaction reference details", "Your social media likes", "Your favourite colour", "A random password"], 0],
            ["Which Indian helpline handles financial cyber fraud reporting?", ["100", "101", "1930", "1098"], 2]
        ]
    },
    {
        title: "Reporting Cybercrime in India",
        intro: "India provides an official National Cyber Crime Reporting Portal. People can use it to report cybercrime through the appropriate reporting options.",
        terms: [["Cybercrime", "Criminal activity involving computers, networks or digital technology."], ["National Cyber Crime Reporting Portal", "The Government of India's official online cybercrime reporting service."]],
        points: ["The official portal is cybercrime.gov.in.", "The helpline 1930 is used for reporting financial cyber fraud.", "Provide accurate information when reporting.", "Keep acknowledgement or reference details for future communication."],
        example: "A person who suspects online payment fraud can contact 1930 promptly and submit details through the official portal.",
        tip: "Use official government channels rather than links sent by unknown people.",
        quiz: [
            ["What is India's official cybercrime reporting website?", ["cybercrime.gov.in", "example.com", "randomshop.in", "socialmedia.com"], 0],
            ["Which helpline is associated with financial cyber fraud reporting?", ["1930", "101", "102", "1098"], 0],
            ["What should you provide in a report?", ["Accurate incident details", "A stranger's password", "False information", "Unrelated personal details"], 0]
        ]
    }
];

const finalQuestions = [
    ["What does cybersecurity protect?", ["Digital devices and information", "Only furniture", "Only books", "Only games"], 0],
    ["What is a strong password practice?", ["Using your birthday", "Reusing one password", "Using long, unique passwords", "Sharing passwords"], 2],
    ["What does 2FA add?", ["Another verification layer", "A new social account", "A faster screen", "A public profile"], 0],
    ["What is phishing?", ["A deceptive attempt to obtain information", "A safe update", "A browser setting", "A file type"], 0],
    ["What is smishing?", ["Phishing through text messages", "A computer game", "A safe payment", "A password"], 0],
    ["What is vishing?", ["Phishing through voice calls", "A photo editor", "A browser", "A shopping app"], 0],
    ["What should you check in an email?", ["Only the logo", "The sender's full address", "Only the colour", "Nothing"], 1],
    ["What is a URL?", ["A website address", "A phone PIN", "A computer part", "An email attachment"], 0],
    ["What should you do with an unfamiliar link?", ["Verify it first", "Enter your password", "Forward it", "Trust it immediately"], 0],
    ["Should you share your OTP?", ["Yes, with callers", "No, keep it private", "Post it online", "Send it to strangers"], 1],
    ["What should you verify before a UPI payment?", ["Recipient and amount", "Only the screen colour", "The phone wallpaper", "Nothing"], 0],
    ["What may indicate an online shopping scam?", ["Clear policies", "Verified seller", "Unusually low price and pressure to pay", "Detailed product information"], 2],
    ["What is an impersonation account?", ["A profile pretending to be someone else", "A genuine password", "A browser", "A payment receipt"], 0],
    ["How should you verify a job offer?", ["Pay immediately", "Check the official company website", "Trust a forwarded message", "Share your password"], 1],
    ["What is a QR code?", ["A scannable code containing information", "A password manager", "An antivirus", "A phone number"], 0],
    ["Does HTTPS guarantee a website is genuine?", ["Yes", "No", "Always on mobile", "Only for banks"], 1],
    ["What is personal information?", ["Information relating to an identifiable person", "A general weather report", "A public news headline", "A common word"], 0],
    ["What is ransomware?", ["A type of malware", "A browser", "A payment app", "A safe update"], 0],
    ["What is a useful response to suspected financial cyber fraud?", ["Ignore it", "Contact your bank promptly and report it", "Share your PIN", "Delete all evidence"], 1],
    ["Which is the official Indian cybercrime reporting portal?", ["cybercrime.gov.in", "example.com", "randomsite.in", "shopping.com"], 0]
];


let preScore = null;
let finalScore = null;

let completedLessons = new Set();
let lessonScores = {};
let currentLesson = null;

let preSubmitted = false;
let finalSubmitted = false;

const $ = id => document.getElementById(id);

// ==========================================
// PERSISTENT LEARNER AND LESSON PROGRESS
// ==========================================

let learnerId = localStorage.getItem("phishguard_learner_id");

if (!learnerId) {
    learnerId = "learner_" + (
        window.crypto?.randomUUID
            ? window.crypto.randomUUID()
            : Date.now() + "_" + Math.random().toString(36).slice(2)
    );

    localStorage.setItem("phishguard_learner_id", learnerId);
}


// Save a completed lesson to SQLite
async function saveLessonProgress(lessonId, score) {
    try {
        const response = await fetch("/api/lesson-progress", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                learner_id: learnerId,
                lesson_id: lessonId,
                score: score
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Could not save lesson progress");
        }

        console.log("Lesson progress saved:", data);
        return true;

    } catch (error) {
        console.error("Lesson progress error:", error);
        alert("Your lesson progress could not be saved. Please try again.");
        return false;
    }
}


// Load previously completed lessons from SQLite
async function loadSavedLessonProgress() {
    try {
        const response = await fetch(
            `/api/lesson-progress/${encodeURIComponent(learnerId)}`
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Could not load lesson progress");
        }

        completedLessons = new Set(
            data.completed_lessons.map(item => item.lesson_id)
        );

        renderModules();
        updateProgress();
        updateFinalButton();

        console.log(
            "Previously completed lessons:",
            [...completedLessons]
        );

    } catch (error) {
        console.error("Loading lesson progress error:", error);
    }
}



// ==========================================
// QUESTION RENDERING
// ==========================================

function renderQuestions(containerId, questions, prefix) {
    const container = $(containerId);
    if (!container) return;

    container.innerHTML = questions.map((q, index) => `
        <div class="academy-question">
            <h4>${index + 1}. ${q[0]}</h4>

            ${q[1].map((option, optionIndex) => `
                <label class="academy-option">
                    <input
                        type="radio"
                        name="${prefix}_${index}"
                        value="${optionIndex}"
                    >
                    ${String.fromCharCode(65 + optionIndex)}. ${option}
                </label>
            `).join("")}
        </div>
    `).join("");
}


function calculateScore(questions, prefix) {
    let score = 0;
    let unanswered = 0;

    questions.forEach((q, index) => {
        const selected = document.querySelector(
            `input[name="${prefix}_${index}"]:checked`
        );

        if (!selected) {
            unanswered++;
        } else if (Number(selected.value) === q[2]) {
            score++;
        }
    });

    return { score, unanswered };
}


function showFeedback(id, message, color = "#cbb9ff") {
    const element = $(id);
    if (!element) return;

    element.textContent = message;
    element.style.color = color;
}

async function saveQuizResult(quizName, score, totalQuestions) {
    try {
        const response = await fetch("/api/submit-quiz", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                quiz_name: quizName,
                score: score,
                total_questions: totalQuestions
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Unable to save quiz result");
        }

        console.log("Quiz result saved:", data);
        return true;

    } catch (error) {
        console.error("Quiz saving error:", error);
        alert("Your quiz result could not be saved. Please try again.");
        return false;
    }
}


// ==========================================
// INSTANT LESSON ANSWER EXPLANATIONS
// ==========================================

// Uses the correct answer and the lesson's actual
// learning material to explain the concept.

function getLessonExplanation(lesson, question) {

    // If you later add a fourth item to a question array,
    // that custom explanation will be used automatically.
    if (question[3]) {
        return question[3];
    }

    const correctAnswer = question[1][question[2]];

    const lessonConcept = lesson.intro;

    const relatedPoints = lesson.points
        .slice(0, 2)
        .join(" ");

    return `
        The correct answer is "${correctAnswer}".

        This is correct because ${lessonConcept}

        Remember: ${relatedPoints}
    `;
}


function showLessonAnswerFeedback(lesson, answers) {

    const feedbackBox = $("lessonQuizFeedback");
    if (!feedbackBox) return;

    let correctCount = 0;

    const feedbackHTML = lesson.quiz.map((question, index) => {

        const selectedAnswer = answers[index];
        const correctIndex = question[2];

        const isCorrect = selectedAnswer === correctIndex;

        if (isCorrect) {
            correctCount++;
        }

        const selectedText = question[1][selectedAnswer];
        const correctText = question[1][correctIndex];

        const explanation = getLessonExplanation(
            lesson,
            question
        );

        return `
            <div class="academy-answer-feedback"
                 style="
                    margin:18px 0;
                    padding:18px;
                    border-radius:14px;
                    background:${isCorrect
                        ? "rgba(40,190,120,0.12)"
                        : "rgba(255,75,95,0.12)"};
                    border:1px solid ${isCorrect
                        ? "#36c98b"
                        : "#ff6478"};
                 ">

                <h4 style="color:${isCorrect ? "#55e6a5" : "#ff7588"}">
                    ${isCorrect ? "✓ Correct!" : "✕ Incorrect"}
                </h4>

                <p>
                    <strong>Question ${index + 1}:</strong>
                    ${question[0]}
                </p>

                <p>
                    <strong>Your answer:</strong>
                    ${selectedText}
                </p>

                <p>
                    <strong>Correct answer:</strong>
                    <span style="color:#55e6a5">
                        ${correctText}
                    </span>
                </p>

                ${!isCorrect ? `
                    <p style="color:#ff9aa7">
                        Your selected option does not match
                        the cybersecurity concept explained in this lesson.
                    </p>
                ` : ""}

                <div style="
                    margin-top:12px;
                    padding:12px;
                    border-radius:10px;
                    background:rgba(255,255,255,0.06);
                ">
                    <strong>💡 Explanation</strong>
                    <p>${explanation}</p>
                </div>

            </div>
        `;
    }).join("");

    feedbackBox.innerHTML = `
        <h3>Quiz Results: ${correctCount}/3</h3>
        ${feedbackHTML}

        ${correctCount === 3 ? `
            <div style="
                padding:16px;
                border-radius:12px;
                background:rgba(40,190,120,0.12);
                border:1px solid #36c98b;
            ">
                <h3 style="color:#55e6a5">
                    🎉 Lesson completed!
                </h3>
                <p>
                    Excellent work! You answered all three questions correctly.
                    You can now continue to the next lesson.
                </p>

                <button
                    type="button"
                    class="academy-btn"
                    id="nextLessonBtn"
                >
                    ${currentLesson === 19
                        ? "Finish lessons →"
                        : "Next lesson →"}
                </button>
            </div>
        ` : `
            <div style="
                margin-top:18px;
                padding:16px;
                border-radius:12px;
                background:rgba(255,190,100,0.10);
                border:1px solid rgba(255,190,100,0.5);
            ">
                <h3 style="color:#ffc77a">
                    Keep practising!
                </h3>

                <p>
                    You scored ${correctCount}/3.
                    Read the explanations above and try the quiz again.
                    You need all three correct answers to complete this lesson.
                </p>

                <button
                    type="button"
                    class="academy-btn"
                    id="retryLessonBtn"
                >
                    ↻ Try Again
                </button>
            </div>
        `}
    `;

    return correctCount;
}


// ==========================================
// PROGRESS TRACKER
// ==========================================

function updateProgress() {

    const done =
        (preSubmitted ? 1 : 0) +
        completedLessons.size +
        (finalSubmitted ? 1 : 0);

    const percent = Math.round((done / 22) * 100);

    const bar = $("academyProgressBar");
    const title = $("academyProgressTitle");
    const text = $("academyProgressText");

    if (bar) {
        bar.style.width = percent + "%";
    }

    if (title) {
        title.textContent =
            done === 22
                ? "Learning journey completed!"
                : `${percent}% completed`;
    }

    if (text) {
        text.textContent =
            `${completedLessons.size} of 20 lessons completed · ` +
            `${done} of 22 learning steps finished`;
    }
}


// ==========================================
// MODULE DISPLAY
// ==========================================

function renderModules() {

    const moduleContainer = $("moduleGrid");
    if (!moduleContainer) return;

    moduleContainer.innerHTML = modules.map(
        (module, moduleIndex) => `
            <div class="academy-module">

                <span class="academy-step">
                    MODULE 0${moduleIndex + 1}
                </span>

                <h3>${module.title}</h3>
                <p>${module.description}</p>

                <div class="academy-lesson-list">

                    ${module.lessons.map(index => `
                        <button
                            type="button"
                            class="academy-lesson-link ${
                                currentLesson === index ? "active" : ""
                            }"
                            data-lesson="${index}"
                        >
                            <span>
                                ${String(index + 1).padStart(2, "0")}.
                                ${lessons[index].title}
                            </span>

                            <span>
                                ${completedLessons.has(index) ? "✓" : "→"}
                            </span>
                        </button>
                    `).join("")}

                </div>
            </div>
        `
    ).join("");

    document.querySelectorAll("[data-lesson]").forEach(button => {

        button.addEventListener("click", () => {

            openLesson(Number(button.dataset.lesson));

        });

    });
}


// ==========================================
// OPEN A LESSON
// ==========================================

function openLesson(index) {

    currentLesson = index;

    const lesson = lessons[index];
    const lessonArea = $("lessonArea");

    if (!lessonArea) return;

    lessonArea.innerHTML = `

        <article class="academy-lesson-content">

            <span class="academy-step">
                LESSON ${String(index + 1).padStart(2, "0")} / 20
            </span>

            <h2>${lesson.title}</h2>

            <p>${lesson.intro}</p>

            <h3>📖 Important words</h3>

            ${lesson.terms.map(term => `
                <div class="academy-note">
                    <strong>${term[0]}</strong>
                    <p>${term[1]}</p>
                </div>
            `).join("")}

            <h3>✦ Key points to remember</h3>

            <ul>
                ${lesson.points.map(point => `
                    <li>${point}</li>
                `).join("")}
            </ul>

            <h3>💡 Real-life example</h3>

            <div class="academy-note">
                ${lesson.example}
            </div>

            <h3>🛡️ Safety tip</h3>

            <div class="academy-note">
                ${lesson.tip}
            </div>

            <hr style="
                border-color:rgba(255,255,255,.1);
                margin:28px 0;
            ">

            <span class="academy-step">
                KNOWLEDGE CHECK
            </span>

            <h2>Quick lesson quiz</h2>

            <p>
                Answer all three questions.
                You must get all three correct to complete this lesson.
            </p>

            <div id="lessonQuizQuestions"></div>

            <button
                type="button"
                class="academy-btn"
                id="submitLessonQuiz"
            >
                Submit lesson quiz →
            </button>

            <div
                class="academy-feedback"
                id="lessonQuizFeedback"
            ></div>

        </article>
    `;

    renderQuestions(
        "lessonQuizQuestions",
        lesson.quiz,
        `lesson${index}`
    );

    // Submit quiz
 $("submitLessonQuiz").addEventListener("click", async () => {

        const result = calculateScore(
            lesson.quiz,
            `lesson${index}`
        );

        if (result.unanswered > 0) {

            showFeedback(
                "lessonQuizFeedback",
                `Please answer all three questions. ${result.unanswered} remaining.`,
                "#ffbd79"
            );

            return;
        }

        const answers = lesson.quiz.map((question, questionIndex) => {

            const selected = document.querySelector(
                `input[name="lesson${index}_${questionIndex}"]:checked`
            );

            return Number(selected.value);

        });

        const score = showLessonAnswerFeedback(
            lesson,
            answers
        );

        lessonScores[index] = score;

        // Complete ONLY when all three are correct.
        // Complete ONLY when all three are correct.
        if (score === 3) {

            const saved = await saveLessonProgress(index, score);

            if (!saved) return;

                completedLessons.add(index);

            $("submitLessonQuiz").disabled = true;

            $("submitLessonQuiz").textContent =
                "Lesson completed ✓";

            renderModules();
            updateProgress();
            updateFinalButton();

            $("nextLessonBtn").addEventListener("click", () => {

                if (index < lessons.length - 1) {

                    openLesson(index + 1);

                } else {

                    updateFinalButton();

                    const finalButton = $("goToFinalTestBtn");

                    if (finalButton) {
                        finalButton.scrollIntoView({
                            behavior: "smooth"
                        });
                    }

                }

            });

        } else {

            // Incorrect answers do not complete the lesson.
            completedLessons.delete(index);

            $("submitLessonQuiz").disabled = true;

            $("submitLessonQuiz").textContent =
                "Quiz submitted";

            updateProgress();
            updateFinalButton();

            $("retryLessonBtn").addEventListener("click", () => {

                openLesson(index);

            });

        }

    });

    renderModules();

    lessonArea.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}


// ==========================================
// FINAL TEST BUTTON
// ==========================================

function updateFinalButton() {

    const button = $("goToFinalTestBtn");

    if (!button) return;

    button.hidden = completedLessons.size !== 20;
}


// ==========================================
// PRE-TEST
// ==========================================

renderQuestions(
    "pretestQuestions",
    preQuestions,
    "pre"
);

const beginPretestBtn = $("beginPretestBtn");

if (beginPretestBtn) {

    beginPretestBtn.addEventListener("click", () => {

        const questionBox = $("pretestQuestions");
        const submitButton = $("submitPretest");

        if (questionBox) questionBox.hidden = false;
        if (submitButton) submitButton.hidden = false;

        beginPretestBtn.hidden = true;

        if (questionBox) {
            questionBox.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

}


if ($("submitPretest")) {

    $("submitPretest").addEventListener("click", async () => {

        if (preSubmitted) return;

        const result = calculateScore(
            preQuestions,
            "pre"
        );

        if (result.unanswered > 0) {

            showFeedback(
                "pretestFeedback",
                `Please answer all 10 questions. ${result.unanswered} remaining.`,
                "#ffbd79"
            );

            return;
        }

        preScore = result.score;

        const saved = await saveQuizResult("Pre-test", preScore, 10);

        if (!saved) return;

        preSubmitted = true;

        const recommendation = preScore <= 5
            ? "Your beginner learning path is recommended. The lessons will help you build your knowledge from the basics."
            : "Great start! You already know some basics. Explore the lessons to strengthen your knowledge.";

        showFeedback(
            "pretestFeedback",
            `Your score: ${preScore}/10. ${recommendation}`
        );

        $("submitPretest").disabled = true;

        $("submitPretest").textContent =
            "Pre-test completed ✓";

        const startButton = $("startLearningBtn");

        if (startButton) {
            startButton.hidden = false;
        }

        updateProgress();

    });

}


// ==========================================
// START LEARNING
// ==========================================

const startButton = $("startLearningBtn");

if (startButton) {

    startButton.addEventListener("click", () => {

        const dashboard = $("learningDashboard");

        if (dashboard) {
            dashboard.hidden = false;
        }

        renderModules();

        const firstLesson = $("lessonArea");

        if (firstLesson && !firstLesson.innerHTML.trim()) {
            openLesson(0);
        }

        if (dashboard) {
            dashboard.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

}


// ==========================================
// FINAL TEST
// ==========================================

renderQuestions(
    "finaltestQuestions",
    finalQuestions,
    "final"
);


const finalTestButton = $("goToFinalTestBtn");

if (finalTestButton) {

    finalTestButton.addEventListener("click", () => {

        if (completedLessons.size !== 20) {
            alert("Complete all 20 lessons before taking the final test.");
            return;
        }

        const finalSection = $("finaltestSection");

        if (finalSection) {
            finalSection.hidden = false;

            finalSection.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

}


if ($("submitFinalTest")) {

    $("submitFinalTest").addEventListener("click", async () => {

        if (finalSubmitted) return;

        const result = calculateScore(
            finalQuestions,
            "final"
        );

        if (result.unanswered > 0) {

            showFeedback(
                "finaltestFeedback",
                `Please answer all 20 questions. ${result.unanswered} remaining.`,
                "#ffbd79"
            );

            return;
        }

        finalScore = result.score;

        const saved = await saveQuizResult("Final Test", finalScore, 20);

        if (!saved) return;

        finalSubmitted = true;

        showFeedback(
            "finaltestFeedback",
            `Final assessment submitted! Your score is ${finalScore}/20.`
        );

        $("submitFinalTest").disabled = true;

        $("submitFinalTest").textContent =
            "Assessment completed ✓";

        updateProgress();

        showResults();

    });

}


// ==========================================
// RESULTS AND SCORE COMPARISON
// ==========================================

function showResults() {

    if ($("preScore")) {
        $("preScore").textContent = `${preScore}/10`;
    }

    if ($("postScore")) {
        $("postScore").textContent = `${finalScore}/20`;
    }

    if ($("lessonScore")) {
        $("lessonScore").textContent =
            `${completedLessons.size}/20`;
    }

    const prePercent = preScore * 10;
    const finalPercent = finalScore * 5;

    const difference = finalPercent - prePercent;

    let message =
        `Your score changed from ${prePercent}% to ${finalPercent}%. `;

    if (difference > 0) {

        message +=
            `You improved by ${difference} percentage points. Keep learning! 🎉`;

    } else if (difference < 0) {

        message +=
            `Your final score was ${Math.abs(difference)} percentage points lower. Review the lessons and keep practising.`;

    } else {

        message +=
            "Your scores stayed the same. Keep practising to strengthen your knowledge.";

    }

    if ($("comparisonText")) {
        $("comparisonText").textContent = message;
    }

    const results = $("resultsSection");

    if (results) {

        results.hidden = false;

        results.scrollIntoView({
            behavior: "smooth"
        });

    }

}


// ==========================================
// REVIEW LESSONS
// ==========================================

// ==========================================
// REVIEW LESSONS
// ==========================================

const reviewButton = $("reviewLessonsBtn");

if (reviewButton) {

    reviewButton.addEventListener("click", () => {

        const dashboard = $("learningDashboard");

        if (dashboard) {
            dashboard.hidden = false;
        }

        renderModules();

        if (currentLesson !== null) {
            openLesson(currentLesson);
        } else {
            openLesson(0);
        }

        if (dashboard) {
            dashboard.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

}



// ==========================================
// RESET PROGRESS
// ==========================================

const resetButton = $("resetProgress");

if (resetButton) {

    resetButton.addEventListener("click", () => {

        if (!confirm(
            "Are you sure you want to restart your learning journey? Your current progress will be reset."
        )) {
            return;
        }

        window.location.reload();

    });

}


// ==========================================
// INITIAL PAGE SETUP
// ==========================================

if ($("startLearningBtn")) {
    $("startLearningBtn").hidden = true;
}

if ($("learningDashboard")) {
    $("learningDashboard").hidden = true;
}

if ($("finaltestSection")) {
    $("finaltestSection").hidden = true;
}

if ($("resultsSection")) {
    $("resultsSection").hidden = true;
}

if ($("goToFinalTestBtn")) {
    $("goToFinalTestBtn").hidden = true;
}

updateProgress();
loadSavedLessonProgress();
