import os
import uuid
from pathlib import Path


UPLOAD_DIR = Path(os.getenv("UPLOAD_DIR", "/tmp/harambee_uploads"))
UPLOAD_DIR.mkdir(parents=True, exist_ok=True)


def save_upload_file(filename: str, content: bytes) -> str:
    extension = Path(filename).suffix.lower()
    generated = f"{uuid.uuid4()}{extension}"
    target = UPLOAD_DIR / generated
    target.write_bytes(content)
    return str(target)