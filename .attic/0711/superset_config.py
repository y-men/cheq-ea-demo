# Generated using: openssl rand -base64 42
SECRET_KEY = 'g+3nWpuN3rMAWkdA90zHFDf2/Pn4Sy/sgbtWGhwdeadewGhqd8TydHox'

# Database configuration
SQLALCHEMY_DATABASE_URI = 'sqlite:////app/sqlite/superset.db'

# Basic settings
SESSION_COOKIE_SAMESITE = None
ENABLE_PROXY_FIX = True
PUBLIC_ROLE_LIKE_GAMMA = True
PREVENT_UNSAFE_DB_CONNECTIONS = False
ENABLE_IFRAME_EMBED = True

# JWT settings
GUEST_TOKEN_JWT_SECRET = 'g+3nWpuN3rMAWkdA90zHFDf2/Pn4Sy/sgbtWGhwdeadewGhqd8TydHox'
GUEST_ROLE_NAME = "Public"  # Role that will be given to guests

# GUEST_TOKEN_JWT_ALGO = 'HS256'
# GUEST_TOKEN_JWT_AUD = 'superset'  # Add this line
# GUEST_TOKEN_COOKIE_NAME = None

# GUEST_TOKEN_JWT_AUDIENCE = 'superset'  # Alternative audience setting
# GUEST_TOKEN_AUDIENCES = ['superset']   # List of valid audiences
# ENABLE_CORS = True


# Feature flags
FEATURE_FLAGS = {
    "EMBEDDED_SUPERSET": True,
    "ENABLE_TEMPLATE_PROCESSING": True,
}

# Headers and security
TALISMAN_ENABLED = False  # Disable security middleware
WTF_CSRF_ENABLED = False  # Disable CSRF for embedding

# CORS settings
CORS_OPTIONS = {
    'supports_credentials': True,
    'allow_headers': ['*'],
    'resources': ['*'],
    'origins': ['*']
}

# Empty headers to prevent default security headers
#HTTP_HEADERS = {}


