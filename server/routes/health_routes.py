from flask_restx import Namespace, Resource
from http import HTTPStatus

ns_health = Namespace('health', description='Health check endpoint')

@ns_health.route('')
class Health(Resource):
    def get(self):
        """Health check endpoint"""
        return {"status": "healthy"}, HTTPStatus.OK
