"""Media module stub.

Handles image uploads for avatars, covers, and chat screenshots with
type and size validation.
"""

from app.core.upload_validation import validate_upload


def validate_image_upload(content_type: str | None, size: int | None) -> None:
    """Validate an image upload (MIME type + size)."""
    validate_upload(content_type, size)
