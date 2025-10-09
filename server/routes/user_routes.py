# routes/user_routes.py
from flask_restx import Namespace, Resource, fields
from models import db
from models.user import User as UserModel
from http import HTTPStatus
from flask import request

ns_users = Namespace('users', description='User management')

user_model = ns_users.model('User', {
    'id': fields.Integer(readonly=True),
    'name': fields.String(required=True),
    'email': fields.String(required=True),
})

@ns_users.route('')
class UserList(Resource):
    @ns_users.marshal_list_with(user_model)
    def get(self):
        """Get all users"""
        return UserModel.query.all()

    @ns_users.expect(user_model)
    @ns_users.marshal_with(user_model, code=getattr(HTTPStatus, 'CREATED'))
    def post(self):
        """Create a new user"""
        data = request.get_json()
        new_user = UserModel(name=data['name'], email=data['email'])
        db.session.add(new_user)
        db.session.commit()
        return new_user, HTTPStatus.CREATED


@ns_users.route('/<int:id>')
@ns_users.response(HTTPStatus.NOT_FOUND, 'User not found')
@ns_users.param('id', 'The user identifier')
class UserResource(Resource):
    @ns_users.marshal_with(user_model)
    def get(self, id):
        """Get a single user"""
        user = UserModel.query.get(id)
        if not user:
            ns_users.abort(HTTPStatus.NOT_FOUND, "User not found")
        return user
