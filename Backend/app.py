

from flask import Flask, request, jsonify
from database import get_db_connection, initialize_database
from trust_meter import analyze_url, analyze_message

app = Flask(__name__)

initialize_database()


@app.route("/")
def home():
    return "Welcome to Phish Guard Backend!"


# HEALTH API
@app.route("/api/health", methods=["GET"])
def health():
    return jsonify({
        "status": "success",
        "message": "Phish Guard backend is running"
    })


# URL ANALYSIS API
@app.route("/api/analyze-url", methods=["POST"])
def check_url():

    data = request.get_json(silent=True)

    if not data:
        return jsonify({
            "status": "error",
            "message": "Please provide JSON input"
        }), 400

    url = data.get("url", "").strip()

    if not url:
        return jsonify({
            "status": "error",
            "message": "URL is required"
        }), 400

    result = analyze_url(url)

    return jsonify({
        "status": "success",
        "type": "url",
        "input": url,
        **result
    })


# MESSAGE ANALYSIS API
@app.route("/api/analyze-message", methods=["POST"])
def check_message():

    data = request.get_json(silent=True)

    if not data:
        return jsonify({
            "status": "error",
            "message": "Please provide JSON input"
        }), 400

    message = data.get("message", "").strip()

    if not message:
        return jsonify({
            "status": "error",
            "message": "Message is required"
        }), 400

    result = analyze_message(message)

    return jsonify({
        "status": "success",
        "type": "message",
        "input": message,
        **result
    })


# CAMPUS SCAM RADAR - SUBMIT REPORT
@app.route("/api/reports", methods=["POST"])
def submit_report():

    data = request.get_json(silent=True)

    if not data:
        return jsonify({
            "error": "Please provide report details"
        }), 400

    category = data.get("category")
    description = data.get("description")
    campus_area = data.get("campus_area", "")

    if not category or not description:
        return jsonify({
            "error": "Category and description are required"
        }), 400

    connection = get_db_connection()

    connection.execute("""
        INSERT INTO scam_reports
        (category, description, campus_area)
        VALUES (?, ?, ?)
    """, (category, description, campus_area))

    connection.commit()
    connection.close()

    return jsonify({
        "status": "success",
        "message": "Scam report submitted successfully"
    }), 201


# CAMPUS SCAM RADAR - VIEW REPORTS
@app.route("/api/reports", methods=["GET"])
def get_reports():

    connection = get_db_connection()

    reports = connection.execute(
        "SELECT * FROM scam_reports ORDER BY id DESC"
    ).fetchall()

    connection.close()

    report_list = [dict(report) for report in reports]

    return jsonify(report_list)


# QUIZ API
@app.route("/api/submit-quiz", methods=["POST"])
def submit_quiz():

    data = request.get_json(silent=True)

    if not data:
        return jsonify({
            "status": "error",
            "message": "Please provide quiz details"
        }), 400

    quiz_name = data.get("quiz_name", "Phishing Awareness")
    answers = data.get("answers")

    if not isinstance(answers, list) or not answers:
        return jsonify({
            "status": "error",
            "message": "Please provide quiz answers"
        }), 400

    # Temporary sample answer key
    correct_answers = ["A", "B", "C", "A", "B"]

    if len(answers) != len(correct_answers):
        return jsonify({
            "status": "error",
            "message": "Please answer all 5 questions"
        }), 400

    score = 0

    for i in range(len(correct_answers)):
        if str(answers[i]).strip().upper() == correct_answers[i]:
            score += 1

    total_questions = len(correct_answers)

    # Save quiz result in database
    connection = get_db_connection()

    connection.execute("""
        INSERT INTO quiz_results
        (quiz_name, score, total_questions)
        VALUES (?, ?, ?)
    """, (quiz_name, score, total_questions))

    connection.commit()
    connection.close()

    return jsonify({
        "status": "success",
        "quiz_name": quiz_name,
        "score": score,
        "total_questions": total_questions,
        "percentage": round((score / total_questions) * 100, 2),
        "message": "Quiz submitted successfully"
    })


# VIEW QUIZ RESULTS API
@app.route("/api/quiz-results", methods=["GET"])
def get_quiz_results():

    connection = get_db_connection()

    results = connection.execute("""
        SELECT * FROM quiz_results
        ORDER BY id DESC
    """).fetchall()

    connection.close()

    result_list = [dict(result) for result in results]

    return jsonify({
        "status": "success",
        "results": result_list
    })



if __name__ == "__main__":
    app.run(debug=True)
