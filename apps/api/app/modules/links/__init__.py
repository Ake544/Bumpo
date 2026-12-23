"""Links module stub.

Handles proof-of-work link validation and URL preview with SSRF protection.
"""

from app.core.upload_validation import validate_oss_url


def validate_link_url(url: str) -> None:
    """Validate a proof-of-work link URL (SSRF protection, HTTPS only)."""
    validate_oss_url(url)
