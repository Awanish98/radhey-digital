import os
import zipfile

BASE_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
BRAND_KIT_DIR = os.path.join(BASE_DIR, "brand-kit")
PUBLIC_BRAND = os.path.join(BASE_DIR, "public", "brand")
PUBLIC_QR = os.path.join(BASE_DIR, "public", "qr")
DOCS_DIR = os.path.join(BASE_DIR, "docs")
ZIP_OUT = os.path.join(BASE_DIR, "radhey-digital-brand-kit.zip")

with zipfile.ZipFile(ZIP_OUT, "w", zipfile.ZIP_DEFLATED) as zf:
    # Add everything from brand-kit
    for root, _, files in os.walk(BRAND_KIT_DIR):
        for f in files:
            full_p = os.path.join(root, f)
            rel_p = os.path.relpath(full_p, BASE_DIR)
            zf.write(full_p, arcname=rel_p)

    # Add public brand SVGs and PNGs
    for root, _, files in os.walk(PUBLIC_BRAND):
        for f in files:
            full_p = os.path.join(root, f)
            rel_p = os.path.join("brand-kit", "public-assets", f)
            zf.write(full_p, arcname=rel_p)

    # Add QR codes
    for root, _, files in os.walk(PUBLIC_QR):
        for f in files:
            full_p = os.path.join(root, f)
            rel_p = os.path.join("brand-kit", "qr-codes", f)
            zf.write(full_p, arcname=rel_p)

    # Add documentation guides
    for root, _, files in os.walk(DOCS_DIR):
        for f in files:
            full_p = os.path.join(root, f)
            rel_p = os.path.join("brand-kit", "documentation", f)
            zf.write(full_p, arcname=rel_p)

print(f"[✓] Created ZIP package: {ZIP_OUT} (Size: {os.path.getsize(ZIP_OUT)} bytes)")
