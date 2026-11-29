
import sqlite3
from pathlib import Path

DATABASE_NAME = Path(__file__).resolve().parent / "phishguard.db"


def get_db_connection():
    connection = sqlite3.connect(DATABASE_NAME)
    connection.row_factory = sqlite3.Row
    return connection


def initialize_database():

    connection = get_db_connection()

    # Campus Scam Radar table
    connection.execute("""
        CREATE TABLE IF NOT EXISTS scam_reports (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            category TEXT NOT NULL,
            description TEXT NOT NULL,
            campus_area TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)

    columns = [
        row["name"]
        for row in connection.execute(
            "PRAGMA table_info(scam_reports)"
        ).fetchall()
    ]

    if "risk_level" not in columns:
        connection.execute(
            "ALTER TABLE scam_reports ADD COLUMN risk_level TEXT"
        )

    if "risk_score" not in columns:
        connection.execute(
            "ALTER TABLE scam_reports ADD COLUMN risk_score INTEGER"
        )

    if "verification_status" not in columns:
        connection.execute(
            """ALTER TABLE scam_reports
               ADD COLUMN verification_status TEXT
               DEFAULT 'Pending Verification'"""
        )

    # Quiz results table
    connection.execute("""
        CREATE TABLE IF NOT EXISTS quiz_results (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            quiz_name TEXT NOT NULL,
            score INTEGER NOT NULL,
            total_questions INTEGER NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)

    # Scam simulation results table
    connection.execute("""
        CREATE TABLE IF NOT EXISTS simulation_results (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            simulation_name TEXT NOT NULL,
            score INTEGER NOT NULL,
            total_questions INTEGER NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)

    # Lesson progress table
    connection.execute("""
        CREATE TABLE IF NOT EXISTS lesson_progress (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            learner_id TEXT NOT NULL,
            lesson_id INTEGER NOT NULL,
            score INTEGER NOT NULL,
            completed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            UNIQUE (learner_id, lesson_id)
        )
    """)

    connection.commit()
    connection.close()


if __name__ == "__main__":
    initialize_database()
    print("Database created successfully!")
