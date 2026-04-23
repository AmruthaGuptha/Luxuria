from flask import Blueprint, jsonify

product_bp = Blueprint("product_bp", __name__)

@product_bp.route("/api/products/", methods=["GET"])
def products():
    return jsonify([
        {
            "id": 1,
            "name": "Luxury Watch",
            "price": 1500,
            "image": "images/watch.jpg"
        },
        {
            "id": 2,
            "name": "Premium Stilettos",
            "price": 1000,
            "image": "images/stilletos.jpg"
        },
        {
            "id": 3,
            "name": "Dress",
            "price": 3000,
            "image": "images/dress.jpg"
        },
        {
            "id": 4,
            "name": "Designer Gown",
            "price": 5200,
            "image": "images/dress2.jpg"
        },
        {
            "id": 5,
            "name": "Sunglass",
            "price": 1200,
            "image": "images/sunglass.jpg"
        }
    ])