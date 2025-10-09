from flask_restx import Api

def register_namespaces(app):
    """Register all RESTX namespaces"""
    api = Api(
        app,
        title="EBarML API",
        description="E-Books Are Ruining My Life API with Swagger",
        doc="/api-docs"
    )

    from routes.user_routes import ns_users
    from routes.health_routes import ns_health

    api.add_namespace(ns_health, path="/api/health")
    api.add_namespace(ns_users, path="/api/users")

    return api
