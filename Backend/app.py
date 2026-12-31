from flask import Flask, request, jsonify
from flask_cors import CORS
import mysql.connector

app = Flask(__name__)
CORS(app)


def get_db_connection():
    return mysql.connector.connect(
        host="localhost",
        user="root",
        password="nishthacodes@#2121",
        database="student_workspace"
    )


@app.route("/")
def home():
    return jsonify({
        "message": "Welcome to EVIDA API!",
        "status": "running"
    })


@app.route("/api/test-db")
def test_db():
    try:
        connection = get_db_connection()
        connection.close()

        return {"message": "MySQL connected successfully!"}

    except Exception as e:
        return {"error": str(e)}, 500


@app.route("/api/profile", methods=["POST"])
def create_profile():

    profile = request.get_json()

    if not profile:
        return jsonify({"error": "No profile data received"}), 400

    try:
        connection = get_db_connection()
        cursor = connection.cursor()

        query = """
        INSERT INTO students
        (full_name, education, skills, interests, github,
        project_name, project_description, technologies, project_link)
        VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s)
        """

        values = (
            profile.get("fullName"),
            profile.get("education"),
            ", ".join(profile.get("skills", [])),
            ", ".join(profile.get("interests", [])),
            profile.get("github"),
            profile.get("projectName"),
            profile.get("projectDescription"),
            ", ".join(profile.get("technologies", [])),
            profile.get("project")
        )

        cursor.execute(query, values)
        connection.commit()

        cursor.close()
        connection.close()

        return jsonify({
            "message": "Complete EVIDA profile saved successfully!"
        }), 201

    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route("/api/profiles", methods=["GET"])
def get_profiles():
    try:
        connection = get_db_connection()
        cursor = connection.cursor(dictionary=True)

        cursor.execute("SELECT * FROM students ORDER BY id DESC")
        profiles = cursor.fetchall()

        cursor.close()
        connection.close()

        return jsonify(profiles), 200

    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == "__main__":
    app.run(debug=True)

