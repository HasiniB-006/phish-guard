
import sqlite3

DATABASE_NAME = "phishguard.db"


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
        "ALTER TABLE scam_reports ADD COLUMN verification_status TEXT DEFAULT 'Pending Verification'"
    )

    # Quiz results table
    connection.execute("""
    CREATE TABLE IF NOT EXISTS scam_reports (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        category TEXT NOT NULL,
        description TEXT NOT NULL,
        campus_area TEXT,
        risk_level TEXT,
        risk_score INTEGER,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
""")

    connection.commit()
    connection.close()


if __name__ == "__main__":
    initialize_database()
    print("Database created successfully!")

