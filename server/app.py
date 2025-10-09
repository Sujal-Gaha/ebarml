from http import HTTPStatus
from flask import Flask, jsonify
from flask_cors import CORS
from config import config
from models import db
from routes import register_namespaces
from flask_restx import Api

def create_app(config_name='development'):
    """Application factory"""
    app = Flask(__name__)
    
    # Load configuration
    app.config.from_object(config[config_name])
    
    # Enable CORS
    CORS(app)
    
    # Initialize database
    db.init_app(app)
    
    # Register blueprints
    # register_blueprints(app)
    api = register_namespaces(app)
    
    # Create tables
    with app.app_context():
        db.create_all()
   
    # Root route
    @app.route('/')
    def home():
        return jsonify({
            "message": "Flask API Server",
            "status": "running",
            "endpoints": {
                "health": "/api/health",
                "users": "/api/users"
            }
        })
    
    # Error handlers
    @app.errorhandler(404)
    def not_found(error):
        return jsonify({"error": "Resource not found"}), HTTPStatus.NOT_FOUND
    
    @app.errorhandler(500)
    def internal_error(error):
        return jsonify({"error": "Internal server error"}), HTTPStatus.INTERNAL_SERVER_ERROR
    
    return app

if __name__ == '__main__':
    app = create_app('development')
    
    print("🚀 Starting Flask server...")
    print("📍 Server running at: http://localhost:4321")
    print("\n📚 API Endpoints:")
    print("   GET    /api/health")
    print("   GET    /api/users")
    print("   GET    /api/users/<id>")
    print("   POST   /api/users")
    print("   PUT    /api/users/<id>")
    print("   DELETE /api/users/<id>")
    print("\n")
    
    app.run(debug=True, host='0.0.0.0', port=4321)