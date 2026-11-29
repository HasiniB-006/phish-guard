
from flask import Flask, request, jsonify, render_template

from Backend.database import get_db_connection, initialize_database
from Backend.trust_meter import analyze_url, analyze_message
from Backend.campus_detector import analyze_campus_message

app = Flask(__name__)

initialize_database()


# ================= FRONTEND PAGE ROUTES =================

@app.route("/")
def home():
    return render_template("home.html")


@app.route("/explore")
def explore():
    return render_template("explore.html")


@app.route("/learning")
def learning():
    return render_template("learning.html")


@app.route("/scammer-desk")
def scammer_desk():
    return render_template("scammer_desk.html")


@app.route("/trust-meter")
def trust_meter():
    return render_template("trust_meter.html")


@app.route("/behind-curtain")
def behind_curtain():
    return render_template("behind_curtain.html")


@app.route("/campus-scanner")
def campus_scanner():
    return render_template("campus_scanner.html")


# ================= HEALTH API =================

@app.route("/api/health", methods=["GET"])
def health():
    return jsonify({
        "status": "success",
        "message": "Phish Guard backend is running"
    })


# ================= URL ANALYSIS API =================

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


# ================= MESSAGE ANALYSIS API =================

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


# ================= CAMPUS SCAM RADAR ANALYSIS =================

@app.route("/api/campus-analyze", methods=["POST"])
def analyze_campus():
    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({
            "status": "error",
            "message": "Please provide JSON input"
        }), 400

    message = data.get("message", "")

    if not isinstance(message, str) or not message.strip():
        return jsonify({
            "status": "error",
            "message": "Message is required"
        }), 400

    message = message.strip()
    result = analyze_campus_message(message)

    return jsonify({
        "status": "success",
        "type": "campus_message",
        "input": message,
        **result
    })


# ================= SUBMIT SCAM REPORT =================

@app.route("/api/reports", methods=["POST"])
def submit_report():
    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({
            "status": "error",
            "message": "Please provide report details"
        }), 400

    category = data.get("category", "")
    description = data.get("description", "")
    campus_area = data.get("campus_area", "")

    if not isinstance(category, str) or not category.strip():
        return jsonify({
            "status": "error",
            "message": "Category is required"
        }), 400

    if not isinstance(description, str) or not description.strip():
        return jsonify({
            "status": "error",
            "message": "Description is required"
        }), 400

    if not isinstance(campus_area, str):
        return jsonify({
            "status": "error",
            "message": "Campus area must be text"
        }), 400

    category = category.strip()
    description = description.strip()
    campus_area = campus_area.strip()

    result = analyze_campus_message(description)

    connection = get_db_connection()

    connection.execute("""
        INSERT INTO scam_reports
        (category, description, campus_area, risk_level,
         risk_score, verification_status)
        VALUES (?, ?, ?, ?, ?, ?)
    """, (
        category,
        description,
        campus_area,
        result["risk_level"],
        result["risk_score"],
        "Pending Verification"
    ))

    connection.commit()
    connection.close()

    return jsonify({
        "status": "success",
        "message": "Scam report submitted successfully",
        "report_analysis": result
    }), 201


# ================= VIEW SCAM REPORTS =================

@app.route("/api/reports", methods=["GET"])
def get_reports():
    connection = get_db_connection()

    reports = connection.execute(
        "SELECT * FROM scam_reports ORDER BY id DESC"
    ).fetchall()

    connection.close()

    return jsonify([dict(report) for report in reports])


# ================= UPDATE REPORT VERIFICATION =================

@app.route("/api/reports/<int:report_id>/verification", methods=["PUT"])
def update_verification_status(report_id):
    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({
            "status": "error",
            "message": "Please provide JSON input"
        }), 400

    verification_status = data.get("verification_status", "")

    allowed_statuses = [
        "Pending Verification",
        "Verified",
        "Rejected"
    ]

    if verification_status not in allowed_statuses:
        return jsonify({
            "status": "error",
            "message": "Invalid verification status"
        }), 400

    connection = get_db_connection()

    report = connection.execute(
        "SELECT id FROM scam_reports WHERE id = ?",
        (report_id,)
    ).fetchone()

    if report is None:
        connection.close()
        return jsonify({
            "status": "error",
            "message": "Report not found"
        }), 404

    connection.execute("""
        UPDATE scam_reports
        SET verification_status = ?
        WHERE id = ?
    """, (verification_status, report_id))

    connection.commit()
    connection.close()

    return jsonify({
        "status": "success",
        "message": "Verification status updated successfully",
        "report_id": report_id,
        "verification_status": verification_status
    })


# ================= QUIZ API =================


@app.route("/api/submit-quiz", methods=["POST"])
def submit_quiz():
    data = request.get_json(silent=True)

    if not data:
        return jsonify({
            "status": "error",
            "message": "Please provide quiz details"
        }), 400

    quiz_name = data.get("quiz_name")
    score = data.get("score")
    total_questions = data.get("total_questions")

    if quiz_name not in ["Pre-test", "Final Test"]:
        return jsonify({
            "status": "error",
            "message": "Invalid quiz name"
        }), 400

    if not isinstance(score, int) or isinstance(score, bool):
        return jsonify({
            "status": "error",
            "message": "Invalid score"
        }), 400

    if not isinstance(total_questions, int) or isinstance(total_questions, bool):
        return jsonify({
            "status": "error",
            "message": "Invalid total questions"
        }), 400

    expected_questions = {
        "Pre-test": 10,
        "Final Test": 20
    }

    if total_questions != expected_questions[quiz_name]:
        return jsonify({
            "status": "error",
            "message": "Incorrect number of questions"
        }), 400

    if score < 0 or score > total_questions:
        return jsonify({
            "status": "error",
            "message": "Score is out of range"
        }), 400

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


# ================= SCAM SIMULATION API =================

@app.route("/api/submit-simulation", methods=["POST"])
def submit_simulation():

    data = request.get_json(silent=True)

    if not data:
        return jsonify({
            "status": "error",
            "message": "Please provide simulation details"
        }), 400

    simulation_name = data.get(
        "simulation_name", "Scam Awareness Simulation"
    )

    score = data.get("score")
    total_questions = data.get("total_questions")

    if (
        not isinstance(score, int)
        or isinstance(score, bool)
        or not isinstance(total_questions, int)
        or isinstance(total_questions, bool)
    ):
        return jsonify({
            "status": "error",
            "message": "Score and total questions must be integers"
        }), 400

    if total_questions != 5 or score < 0 or score > 5:
        return jsonify({
            "status": "error",
            "message": "Invalid simulation score"
        }), 400

    connection = get_db_connection()

    connection.execute("""
        INSERT INTO simulation_results
        (simulation_name, score, total_questions)
        VALUES (?, ?, ?)
    """, (simulation_name, score, total_questions))

    connection.commit()
    connection.close()

    return jsonify({
        "status": "success",
        "message": "Simulation result saved successfully",
        "score": score,
        "total_questions": total_questions
    }), 201


# ================= GET SIMULATION RESULTS =================

@app.route("/api/simulation-results", methods=["GET"])
def get_simulation_results():

    connection = get_db_connection()

    results = connection.execute("""
        SELECT * FROM simulation_results
        ORDER BY id DESC
    """).fetchall()

    connection.close()

    return jsonify({
        "status": "success",
        "results": [dict(row) for row in results]
    }), 200


# ================= VIEW QUIZ RESULTS =================

@app.route("/api/quiz-results", methods=["GET"])
def get_quiz_results():
    connection = get_db_connection()

    results = connection.execute("""
        SELECT * FROM quiz_results
        ORDER BY id DESC
    """).fetchall()

    connection.close()

    return jsonify({
        "status": "success",
        "results": [dict(result) for result in results]
    })


# ==========================================
# LESSON PROGRESS API
# ==========================================

@app.route("/api/lesson-progress", methods=["POST"])
def save_lesson_progress():

    data = request.get_json(silent=True)

    if not data:
        return jsonify({
            "status": "error",
            "message": "Please provide lesson details"
        }), 400

    learner_id = data.get("learner_id")
    lesson_id = data.get("lesson_id")
    score = data.get("score")

    if not isinstance(learner_id, str) or not learner_id.strip() or len(learner_id) > 100:
        return jsonify({
            "status": "error",
            "message": "Invalid learner ID"
        }), 400

    if type(lesson_id) is not int or not 0 <= lesson_id < 20:
        return jsonify({
            "status": "error",
            "message": "Invalid lesson ID"
        }), 400

    if type(score) is not int or score != 3:
        return jsonify({
            "status": "error",
            "message": "A score of 3/3 is required to complete a lesson"
        }), 400

    connection = get_db_connection()

    connection.execute("""
        INSERT INTO lesson_progress
            (learner_id, lesson_id, score)
        VALUES (?, ?, ?)
        ON CONFLICT(learner_id, lesson_id)
        DO UPDATE SET
            score = excluded.score,
            completed_at = CURRENT_TIMESTAMP
    """, (learner_id.strip(), lesson_id, score))

    connection.commit()
    connection.close()

    return jsonify({
        "status": "success",
        "message": "Lesson progress saved successfully",
        "lesson_id": lesson_id,
        "score": score
    })


@app.route("/api/lesson-progress/<learner_id>", methods=["GET"])
def get_lesson_progress(learner_id):

    if not learner_id.strip() or len(learner_id) > 100:
        return jsonify({
            "status": "error",
            "message": "Invalid learner ID"
        }), 400

    connection = get_db_connection()

    results = connection.execute("""
        SELECT lesson_id, score, completed_at
        FROM lesson_progress
        WHERE learner_id = ?
        ORDER BY lesson_id
    """, (learner_id,)).fetchall()

    connection.close()

    completed_lessons = [
        {
            "lesson_id": row["lesson_id"],
            "score": row["score"],
            "completed_at": row["completed_at"]
        }
        for row in results
    ]

    return jsonify({
        "status": "success",
        "completed_lessons": completed_lessons,
        "total_completed": len(completed_lessons)
    })



if __name__ == "__main__":
    app.run(debug=True)
