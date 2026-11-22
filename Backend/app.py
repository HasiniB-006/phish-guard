
from flask import Flask, request, jsonify
from database import get_db_connection, initialize_database

# Create Flask application
app = Flask(__name__)

# Initialize database
initialize_database()


# Home page
@app.route("/")
def home():
    return "Welcome to Phish Guard Backend!"


# Check whether backend is running
@app.route("/api/health", methods=["GET"])
def health():
    return jsonify({
        "status": "success",
        "message": "Phish Guard backend is running"
    })


# Submit a scam report
@app.route("/api/reports", methods=["POST"])
def submit_report():

    data = request.get_json(silent=True)

    if not data:
        return jsonify({"error": "Please provide report details"}), 400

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


# Retrieve scam reports
@app.route("/api/reports", methods=["GET"])
def get_reports():

    connection = get_db_connection()

    reports = connection.execute(
        "SELECT * FROM scam_reports ORDER BY id DESC"
    ).fetchall()

    connection.close()

    report_list = [dict(report) for report in reports]

    return jsonify(report_list)


if __name__ == "__main__":
    app.run(debug=True)
