SECRET_KEY = 'g+3nWpuN3rMAWkdA90zHFDf2/Pn4Sy/sgbtWGhwdeadewGhqd8TydHox'

SESSION_COOKIE_SAMESITE = None
ENABLE_PROXY_FIX = True
PUBLIC_ROLE_LIKE_GAMMA = True
FEATURE_FLAGS = {
    "EMBEDDED_SUPERSET": True
}
SQLALCHEMY_DATABASE_URI = 'sqlite:////app/sqlite/superset.db'

CORS_OPTIONS = {
    'supports_credentials': True,
    'allow_headers': ['*'],
    'resources': ['*'],
    'origins': ['*']
}
TALISMAN_ENABLED = False  # Disable security middleware
WTF_CSRF_ENABLED = False  # Disable CSRF for embedding
ENABLE_TEMPLATE_PROCESSING = True