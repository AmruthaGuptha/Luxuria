from flask import Flask
from flask_cors import CORS

from product_routes import product_bp

app = Flask(__name__)
CORS(app)

# register ONLY product route for now
app.register_blueprint(product_bp)

@app.route("/")
def home():
    return "Backend Running"

if __name__ == "__main__":
    print("ALL ROUTES:", app.url_map)  # 🔥 IMPORTANT
    app.run(debug=True)