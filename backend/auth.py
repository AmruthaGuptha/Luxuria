from flask import Blueprint, request, jsonify

auth_bp = Blueprint("auth", __name__)

users = {}

@auth_bp.route("/signup", methods=["POST"])
def signup():
    data = request.get_json()
    username = data["username"]
    password = data["password"]

    if username in users:
        return jsonify({"message": "User already exists"})

    users[username] = password
    return jsonify({"message": "Signup successful"})


@auth_bp.route("/login", methods=["POST"])
def login():
    data = request.get_json()
    username = data["username"]
    password = data["password"]

    if users.get(username) == password:
        return jsonify({"message": "Login successful"})

    return jsonify({"message": "Invalid credentials"})