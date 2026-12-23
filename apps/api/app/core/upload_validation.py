"""Upload validation utilities.

Validates file type, size, and SSRF protection for signed upload URLs.
Used by avatars, covers, and chat screenshots.
"""

import ipaddress
from urllib.parse import urlparse

ALLOWED_IMAGE_TYPES = {'image/jpeg', 'image/png', 'image/webp', 'image/gif'}
MAX_UPLOAD_BYTES = 1_048_576  # 1 MB


class UploadValidationError(ValueError):
    """Raised when an upload fails validation."""

    UNSUPPORTED_TYPE = 'Unsupported file type: {}'
    FILE_TOO_LARGE = 'File too large: {} bytes (max {})'
    UNSUPPORTED_SCHEME = 'Unsupported scheme: {}'
    PRIVATE_IP = 'Private IP addresses are not allowed'


def validate_upload(content_type: str | None, size: int | None) -> None:
    """Validate an upload's MIME type and size."""
    if content_type not in ALLOWED_IMAGE_TYPES:
        raise UploadValidationError(UploadValidationError.UNSUPPORTED_TYPE.format(content_type))
    if size is None or size > MAX_UPLOAD_BYTES:
        raise UploadValidationError(
            UploadValidationError.FILE_TOO_LARGE.format(size, MAX_UPLOAD_BYTES)
        )


def is_private_ip(host: str) -> bool:
    """Return True if the host resolves to a private IP (SSRF protection)."""
    try:
        ip = ipaddress.ip_address(host)
        return ip.is_private or ip.is_loopback or ip.is_link_local
    except ValueError:
        private_hosts = {'localhost', '127.0.0.1', '0.0.0.0', '::1'}
        return host.lower() in private_hosts


def validate_oss_url(url: str) -> None:
    """Validate a signed R2/Object Storage URL for SSRF and scheme."""
    parsed = urlparse(url)
    if parsed.scheme != 'https':
        raise UploadValidationError(UploadValidationError.UNSUPPORTED_SCHEME.format(parsed.scheme))
    if is_private_ip(parsed.hostname or ''):
        raise UploadValidationError(UploadValidationError.PRIVATE_IP)
