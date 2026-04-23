from flask import Blueprint, request, jsonify
from auth_service import register_user, login_user

auth_bp = Blueprint("auth_bp", __name__)

@auth_bp.route("/register", methods=["POST"])
def register():
    data = request.json
    register_user(data["username"], data["password"])
    return jsonify({"message": "success"})

@auth_bp.route("/login", methods=["POST"])
def login():
    data = request.json
    user = login_user(data["username"], data["password"])

    if user:
        return jsonify({"message": "success"})
    return jsonify({"message": "invalid"})