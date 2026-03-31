from flask import Flask, jsonify
from flask_cors import CORS
import os

app = Flask(__name__)

# Enable Cross-Origin Resource Sharing (CORS) to allow React to communicate with this server
CORS(app, resources={r"/api/*": {"origins": "*"}})

@app.route('/')
def home():
    return "Hostel and PG Management System API is running!"


@app.route('/api/test', methods=['GET'])
def test_integration():
    """A simple test route to verify React-Flask integration."""
    return jsonify({
        "status": "success",
        "message": "Hello from your new Flask Backend!",
        "integration": "Active"
    })

if __name__ == '__main__':
    # Run the server on port 5000 in debug mode
    app.run(debug=True, port=5000)
