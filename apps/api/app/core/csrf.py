"""CSRF protection middleware for state-changing requests.

Exempts auth endpoints (JWT bearer auth, not cookie sessions) and safe methods.
Clients must send `X-CSRF-Token` header matching the `csrf_token` cookie
for POST/PUT/PATCH/DELETE requests.
"""

import secrets

from starlette.middleware.base import BaseHTTPMiddleware, RequestResponseEndpoint
from starlette.requests import Request
from starlette.responses import Response

SAFE_METHODS = {'GET', 'HEAD', 'OPTIONS', 'TRACE'}
EXEMPT_PATHS = {
    '/v1/auth/signup',
    '/v1/auth/login',
    '/v1/auth/refresh',
    '/v1/auth/logout',
    '/health',
    '/ready',
    '/docs',
    '/openapi.json',
}


class CSRFMiddleware(BaseHTTPMiddleware):
    async def dispatch(self, request: Request, call_next: RequestResponseEndpoint) -> Response:
        if request.method in SAFE_METHODS:
            # Set a CSRF token cookie on safe responses
            response = await call_next(request)
            if 'csrf_token' not in request.cookies:
                token = secrets.token_urlsafe(32)
                response.set_cookie(
                    'csrf_token',
                    token,
                    httponly=True,
                    samesite='lax',
                    secure=request.url.scheme == 'https',
                    path='/',
                )
            return response

        # Unsafe method: require CSRF token unless exempt
        path = request.url.path
        if any(path.startswith(p) for p in EXEMPT_PATHS):
            return await call_next(request)

        cookie_token = request.cookies.get('csrf_token')
        header_token = request.headers.get('x-csrf-token') or request.headers.get('x-xsrf-token')

        if not cookie_token or not header_token or cookie_token != header_token:
            return Response(
                content='{"error":"csrf_token_mismatch","message":"CSRF token mismatch"}',
                status_code=403,
                media_type='application/json',
            )

        return await call_next(request)
