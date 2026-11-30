import os
import qrcode
from PIL import Image, ImageDraw, ImageFont
import reportlab
from reportlab.lib.pagesizes import letter, A4
from reportlab.pdfgen import canvas
from reportlab.lib.units import inch
from reportlab.lib.colors import HexColor

# Base directories
BASE_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
PUBLIC_DIR = os.path.join(BASE_DIR, "public")
BRAND_DIR = os.path.join(PUBLIC_DIR, "brand")
QR_DIR = os.path.join(PUBLIC_DIR, "qr")
BRAND_KIT_DIR = os.path.join(BASE_DIR, "brand-kit")

for d in [BRAND_DIR, QR_DIR, BRAND_KIT_DIR,
          os.path.join(BRAND_KIT_DIR, "logos"),
          os.path.join(BRAND_KIT_DIR, "visiting-card"),
          os.path.join(BRAND_KIT_DIR, "brochure"),
          os.path.join(BRAND_KIT_DIR, "letterhead"),
          os.path.join(BRAND_KIT_DIR, "social-media"),
          os.path.join(BRAND_KIT_DIR, "email-signature"),
          os.path.join(BRAND_KIT_DIR, "invoice")]:
    os.makedirs(d, exist_ok=True)

# Brand Colors
OBSIDIAN = "#080D0B"
DARK_EMERALD = "#071D17"
PRIMARY_EMERALD = "#10B981"
MINT = "#34D399"
SOFT_WHITE = "#F5F7F6"
MUTED_GRAY = "#9CA9A3"

# --- 1. SVG LOGOS ---
# Standalone Symbol SVG: Modern Hex/Squircle Emblem with R+D Growth Vector & GPS Beacon
SVG_SYMBOL = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">
  <defs>
    <!-- Background Shield Gradient: Rich Emerald Obsidian -->
    <linearGradient id="rdShield" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#072A1F"/>
      <stop offset="45%" stop-color="#031610"/>
      <stop offset="100%" stop-color="#010A07"/>
    </linearGradient>

    <!-- Border Specular Edge Gradient -->
    <linearGradient id="rdBorder" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="{MINT}" stop-opacity="0.9"/>
      <stop offset="35%" stop-color="{PRIMARY_EMERALD}" stop-opacity="0.5"/>
      <stop offset="100%" stop-color="#059669" stop-opacity="0.15"/>
    </linearGradient>

    <!-- Inner Radial Glow -->
    <radialGradient id="rdCoreGlow" cx="50%" cy="45%" r="55%">
      <stop offset="0%" stop-color="{PRIMARY_EMERALD}" stop-opacity="0.22"/>
      <stop offset="70%" stop-color="{PRIMARY_EMERALD}" stop-opacity="0.04"/>
      <stop offset="100%" stop-color="{PRIMARY_EMERALD}" stop-opacity="0"/>
    </radialGradient>

    <!-- Emerald Primary Pillar Gradient -->
    <linearGradient id="rdPillar" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#6EE7B7"/>
      <stop offset="25%" stop-color="{MINT}"/>
      <stop offset="70%" stop-color="{PRIMARY_EMERALD}"/>
      <stop offset="100%" stop-color="#047857"/>
    </linearGradient>

    <!-- 'R' Loop Gradient with High-Energy Arch -->
    <linearGradient id="rdLoop" x1="0%" y1="0%" x2="100%" y2="60%">
      <stop offset="0%" stop-color="#6EE7B7"/>
      <stop offset="30%" stop-color="{MINT}"/>
      <stop offset="75%" stop-color="{PRIMARY_EMERALD}"/>
      <stop offset="100%" stop-color="#059669"/>
    </linearGradient>

    <!-- Dynamic Growth Leg Gradient -->
    <linearGradient id="rdLeg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="{MINT}"/>
      <stop offset="60%" stop-color="{PRIMARY_EMERALD}"/>
      <stop offset="100%" stop-color="#047857"/>
    </linearGradient>

    <!-- 'D' Outer Orbit Gradient -->
    <linearGradient id="rdOrbitD" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="{PRIMARY_EMERALD}" stop-opacity="0.95"/>
      <stop offset="50%" stop-color="{MINT}" stop-opacity="0.8"/>
      <stop offset="100%" stop-color="#059669" stop-opacity="0.5"/>
    </linearGradient>

    <!-- Soft Drop Shadow Filter for Glyph Depth -->
    <filter id="rdGlyphShadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#010A07" flood-opacity="0.8"/>
    </filter>

    <!-- Beacon Specular Glow -->
    <filter id="beaconGlow" x="-50%" y="-50%" width="200%" height="200%">
      <feDropShadow dx="0" dy="0" stdDeviation="2" flood-color="#F59E0B" flood-opacity="0.9"/>
    </filter>
  </defs>

  <!-- Ambient Glow Behind Shield -->
  <rect x="7" y="7" width="86" height="86" rx="25" fill="{PRIMARY_EMERALD}" opacity="0.14" filter="url(#beaconGlow)"/>

  <!-- Squircle Base Shield -->
  <rect x="5" y="5" width="90" height="90" rx="25" fill="url(#rdShield)" stroke="url(#rdBorder)" stroke-width="1.75"/>
  <rect x="5" y="5" width="90" height="90" rx="25" fill="url(#rdCoreGlow)"/>

  <!-- Subtle Precision Tech Coordinate Grid Orbit -->
  <circle cx="50" cy="50" r="35" stroke="{MINT}" stroke-opacity="0.12" stroke-width="1" stroke-dasharray="2 4"/>

  <!-- 'D' Growth Envelope Ribbon (Outer Forward Arc) -->
  <path d="M47 22 C69 22 79 34 79 50 C79 66 69 78 47 78" 
        stroke="url(#rdOrbitD)" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/>

  <!-- 'R' Vertical Pillar (Anchor of Trust) -->
  <path d="M25 28 C25 25.2 27.2 23 30 23 H36 C38.8 23 41 25.2 41 28 V72 C41 74.8 38.8 77 36 77 H30 C27.2 77 25 74.8 25 72 Z" 
        fill="url(#rdPillar)" filter="url(#rdGlyphShadow)"/>

  <!-- 'R' Upper Loop (Energy Flow) -->
  <path d="M38 23 H56 C67 23 74 30 74 41 C74 52 67 59 56 59 H38" 
        stroke="url(#rdLoop)" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round" filter="url(#rdGlyphShadow)"/>

  <!-- 'R' Ascending Growth Vector (Dynamic Scale Leg) -->
  <path d="M48 56 L69 77" 
        stroke="url(#rdLeg)" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round" filter="url(#rdGlyphShadow)"/>

  <!-- Maps Pin / Local Beacon Core (Google Maps Precision Node) -->
  <circle cx="55" cy="41" r="3.5" fill="#FBBF24" filter="url(#beaconGlow)"/>
  <circle cx="55" cy="41" r="7.5" stroke="#6EE7B7" stroke-width="1.2" stroke-dasharray="2 2" opacity="0.85"/>

  <!-- Apex Vector Node: Terminal Pulse -->
  <circle cx="69" cy="77" r="2.5" fill="#6EE7B7"/>
</svg>'''

# Primary Horizontal Logo (Dark Surface)
SVG_PRIMARY = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 96" fill="none">
  <defs>
    <!-- Background Shield Gradient -->
    <linearGradient id="rdShieldH" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#072A1F"/>
      <stop offset="45%" stop-color="#031610"/>
      <stop offset="100%" stop-color="#010A07"/>
    </linearGradient>
    <linearGradient id="rdBorderH" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="{MINT}" stop-opacity="0.9"/>
      <stop offset="35%" stop-color="{PRIMARY_EMERALD}" stop-opacity="0.5"/>
      <stop offset="100%" stop-color="#059669" stop-opacity="0.15"/>
    </linearGradient>
    <linearGradient id="rdPillarH" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#6EE7B7"/>
      <stop offset="25%" stop-color="{MINT}"/>
      <stop offset="70%" stop-color="{PRIMARY_EMERALD}"/>
      <stop offset="100%" stop-color="#047857"/>
    </linearGradient>
    <linearGradient id="rdLoopH" x1="0%" y1="0%" x2="100%" y2="60%">
      <stop offset="0%" stop-color="#6EE7B7"/>
      <stop offset="30%" stop-color="{MINT}"/>
      <stop offset="75%" stop-color="{PRIMARY_EMERALD}"/>
      <stop offset="100%" stop-color="#059669"/>
    </linearGradient>
    <linearGradient id="rdLegH" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="{MINT}"/>
      <stop offset="60%" stop-color="{PRIMARY_EMERALD}"/>
      <stop offset="100%" stop-color="#047857"/>
    </linearGradient>
    <linearGradient id="rdOrbitDH" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="{PRIMARY_EMERALD}" stop-opacity="0.95"/>
      <stop offset="50%" stop-color="{MINT}" stop-opacity="0.8"/>
      <stop offset="100%" stop-color="#059669" stop-opacity="0.5"/>
    </linearGradient>
    <filter id="beaconGlowH" x="-50%" y="-50%" width="200%" height="200%">
      <feDropShadow dx="0" dy="0" stdDeviation="2" flood-color="#F59E0B" flood-opacity="0.9"/>
    </filter>
  </defs>

  <!-- Scaled Symbol on Left -->
  <g transform="translate(10, 4) scale(0.88)">
    <rect x="5" y="5" width="90" height="90" rx="25" fill="url(#rdShieldH)" stroke="url(#rdBorderH)" stroke-width="1.75"/>
    <circle cx="50" cy="50" r="35" stroke="{MINT}" stroke-opacity="0.12" stroke-width="1" stroke-dasharray="2 4"/>
    <path d="M47 22 C69 22 79 34 79 50 C79 66 69 78 47 78" stroke="url(#rdOrbitDH)" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/>
    <path d="M25 28 C25 25.2 27.2 23 30 23 H36 C38.8 23 41 25.2 41 28 V72 C41 74.8 38.8 77 36 77 H30 C27.2 77 25 74.8 25 72 Z" fill="url(#rdPillarH)"/>
    <path d="M38 23 H56 C67 23 74 30 74 41 C74 52 67 59 56 59 H38" stroke="url(#rdLoopH)" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M48 56 L69 77" stroke="url(#rdLegH)" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="55" cy="41" r="3.5" fill="#FBBF24" filter="url(#beaconGlowH)"/>
    <circle cx="55" cy="41" r="7.5" stroke="#6EE7B7" stroke-width="1.2" stroke-dasharray="2 2" opacity="0.85"/>
    <circle cx="69" cy="77" r="2.5" fill="#6EE7B7"/>
  </g>

  <!-- Refined Modern Wordmark -->
  <text x="110" y="48" font-family="'Inter', system-ui, sans-serif" font-size="28" font-weight="900" fill="{SOFT_WHITE}" letter-spacing="1.2">RADHEY<tspan fill="{PRIMARY_EMERALD}"> DIGITAL</tspan></text>
  <circle cx="375" cy="40" r="3.5" fill="{PRIMARY_EMERALD}"/>
  <text x="111" y="70" font-family="'Inter', system-ui, sans-serif" font-size="11" font-weight="700" fill="{MUTED_GRAY}" letter-spacing="2.8">LOCAL BUSINESS GROWTH &amp; TECH</text>
</svg>'''

# Light Background Version
SVG_LIGHT = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 96" fill="none">
  <defs>
    <!-- Background Shield Gradient: Soft Emerald Mist for Light Surface -->
    <linearGradient id="rdShieldL" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#E8F5EE"/>
      <stop offset="60%" stop-color="#D4EDE0"/>
      <stop offset="100%" stop-color="#C2E5D3"/>
    </linearGradient>
    <linearGradient id="rdBorderL" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#047857" stop-opacity="0.8"/>
      <stop offset="50%" stop-color="#059669" stop-opacity="0.5"/>
      <stop offset="100%" stop-color="#10B981" stop-opacity="0.3"/>
    </linearGradient>
    <linearGradient id="rdPillarL" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#059669"/>
      <stop offset="40%" stop-color="#047857"/>
      <stop offset="100%" stop-color="#064E3B"/>
    </linearGradient>
    <linearGradient id="rdLoopL" x1="0%" y1="0%" x2="100%" y2="60%">
      <stop offset="0%" stop-color="#10B981"/>
      <stop offset="40%" stop-color="#059669"/>
      <stop offset="100%" stop-color="#047857"/>
    </linearGradient>
    <linearGradient id="rdLegL" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#059669"/>
      <stop offset="60%" stop-color="#047857"/>
      <stop offset="100%" stop-color="#064E3B"/>
    </linearGradient>
    <linearGradient id="rdOrbitDL" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#047857" stop-opacity="0.9"/>
      <stop offset="60%" stop-color="#059669" stop-opacity="0.75"/>
      <stop offset="100%" stop-color="#10B981" stop-opacity="0.4"/>
    </linearGradient>
  </defs>

  <!-- Scaled Symbol on Left -->
  <g transform="translate(10, 4) scale(0.88)">
    <rect x="5" y="5" width="90" height="90" rx="25" fill="url(#rdShieldL)" stroke="url(#rdBorderL)" stroke-width="1.75"/>
    <circle cx="50" cy="50" r="35" stroke="#047857" stroke-opacity="0.12" stroke-width="1" stroke-dasharray="2 4"/>
    <path d="M47 22 C69 22 79 34 79 50 C79 66 69 78 47 78" stroke="url(#rdOrbitDL)" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/>
    <path d="M25 28 C25 25.2 27.2 23 30 23 H36 C38.8 23 41 25.2 41 28 V72 C41 74.8 38.8 77 36 77 H30 C27.2 77 25 74.8 25 72 Z" fill="url(#rdPillarL)"/>
    <path d="M38 23 H56 C67 23 74 30 74 41 C74 52 67 59 56 59 H38" stroke="url(#rdLoopL)" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M48 56 L69 77" stroke="url(#rdLegL)" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="55" cy="41" r="3.5" fill="#D97706"/>
    <circle cx="55" cy="41" r="7.5" stroke="#047857" stroke-width="1.2" stroke-dasharray="2 2" opacity="0.85"/>
    <circle cx="69" cy="77" r="2.5" fill="#047857"/>
  </g>

  <!-- Light Wordmark -->
  <text x="110" y="48" font-family="'Inter', system-ui, sans-serif" font-size="28" font-weight="900" fill="#0F172A" letter-spacing="1.2">RADHEY<tspan fill="#047857"> DIGITAL</tspan></text>
  <circle cx="375" cy="40" r="3.5" fill="#047857"/>
  <text x="111" y="70" font-family="'Inter', system-ui, sans-serif" font-size="11" font-weight="700" fill="#475569" letter-spacing="2.8">LOCAL BUSINESS GROWTH &amp; TECH</text>
</svg>'''

# Monochrome Version (Black & White for single-color print)
SVG_MONO = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 96" fill="none">
  <g transform="translate(10, 4) scale(0.88)">
    <rect x="5" y="5" width="90" height="90" rx="25" fill="#000000"/>
    <path d="M47 22 C69 22 79 34 79 50 C79 66 69 78 47 78" stroke="#FFFFFF" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M25 28 C25 25.2 27.2 23 30 23 H36 C38.8 23 41 25.2 41 28 V72 C41 74.8 38.8 77 36 77 H30 C27.2 77 25 74.8 25 72 Z" fill="#FFFFFF"/>
    <path d="M38 23 H56 C67 23 74 30 74 41 C74 52 67 59 56 59 H38" stroke="#FFFFFF" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M48 56 L69 77" stroke="#FFFFFF" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="55" cy="41" r="3.5" fill="#FFFFFF"/>
    <circle cx="69" cy="77" r="2.5" fill="#FFFFFF"/>
  </g>
  <text x="110" y="48" font-family="'Inter', system-ui, sans-serif" font-size="28" font-weight="900" fill="#000000" letter-spacing="1.2">RADHEY DIGITAL</text>
  <text x="111" y="70" font-family="'Inter', system-ui, sans-serif" font-size="11" font-weight="700" fill="#334155" letter-spacing="2.8">LOCAL BUSINESS GROWTH &amp; TECH</text>
</svg>'''

# Stacked Logo Version
SVG_STACKED = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" fill="none">
  <defs>
    <linearGradient id="rdShieldS" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#072A1F"/>
      <stop offset="45%" stop-color="#031610"/>
      <stop offset="100%" stop-color="#010A07"/>
    </linearGradient>
    <linearGradient id="rdBorderS" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="{MINT}" stop-opacity="0.9"/>
      <stop offset="35%" stop-color="{PRIMARY_EMERALD}" stop-opacity="0.5"/>
      <stop offset="100%" stop-color="#059669" stop-opacity="0.15"/>
    </linearGradient>
    <linearGradient id="rdPillarS" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#6EE7B7"/>
      <stop offset="25%" stop-color="{MINT}"/>
      <stop offset="70%" stop-color="{PRIMARY_EMERALD}"/>
      <stop offset="100%" stop-color="#047857"/>
    </linearGradient>
    <linearGradient id="rdLoopS" x1="0%" y1="0%" x2="100%" y2="60%">
      <stop offset="0%" stop-color="#6EE7B7"/>
      <stop offset="30%" stop-color="{MINT}"/>
      <stop offset="75%" stop-color="{PRIMARY_EMERALD}"/>
      <stop offset="100%" stop-color="#059669"/>
    </linearGradient>
    <linearGradient id="rdLegS" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="{MINT}"/>
      <stop offset="60%" stop-color="{PRIMARY_EMERALD}"/>
      <stop offset="100%" stop-color="#047857"/>
    </linearGradient>
    <linearGradient id="rdOrbitDS" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="{PRIMARY_EMERALD}" stop-opacity="0.95"/>
      <stop offset="50%" stop-color="{MINT}" stop-opacity="0.8"/>
      <stop offset="100%" stop-color="#059669" stop-opacity="0.5"/>
    </linearGradient>
    <filter id="beaconGlowS" x="-50%" y="-50%" width="200%" height="200%">
      <feDropShadow dx="0" dy="0" stdDeviation="2" flood-color="#F59E0B" flood-opacity="0.9"/>
    </filter>
  </defs>

  <!-- Symbol Centered -->
  <g transform="translate(70, 16)">
    <rect x="5" y="5" width="90" height="90" rx="25" fill="url(#rdShieldS)" stroke="url(#rdBorderS)" stroke-width="1.75"/>
    <circle cx="50" cy="50" r="35" stroke="{MINT}" stroke-opacity="0.12" stroke-width="1" stroke-dasharray="2 4"/>
    <path d="M47 22 C69 22 79 34 79 50 C79 66 69 78 47 78" stroke="url(#rdOrbitDS)" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/>
    <path d="M25 28 C25 25.2 27.2 23 30 23 H36 C38.8 23 41 25.2 41 28 V72 C41 74.8 38.8 77 36 77 H30 C27.2 77 25 74.8 25 72 Z" fill="url(#rdPillarS)"/>
    <path d="M38 23 H56 C67 23 74 30 74 41 C74 52 67 59 56 59 H38" stroke="url(#rdLoopS)" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M48 56 L69 77" stroke="url(#rdLegS)" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="55" cy="41" r="3.5" fill="#FBBF24" filter="url(#beaconGlowS)"/>
    <circle cx="55" cy="41" r="7.5" stroke="#6EE7B7" stroke-width="1.2" stroke-dasharray="2 2" opacity="0.85"/>
    <circle cx="69" cy="77" r="2.5" fill="#6EE7B7"/>
  </g>

  <!-- Wordmark Centered -->
  <text x="120" y="160" text-anchor="middle" font-family="'Inter', system-ui, sans-serif" font-size="22" font-weight="900" fill="{SOFT_WHITE}" letter-spacing="1.2">RADHEY<tspan fill="{PRIMARY_EMERALD}"> DIGITAL</tspan></text>
  <text x="120" y="185" text-anchor="middle" font-family="'Inter', system-ui, sans-serif" font-size="10" font-weight="700" fill="{MUTED_GRAY}" letter-spacing="2.4">LOCAL BUSINESS GROWTH</text>
</svg>'''

# Save SVGs
files_to_save = {
    os.path.join(BRAND_DIR, "logo-symbol.svg"): SVG_SYMBOL,
    os.path.join(BRAND_DIR, "logo-primary.svg"): SVG_PRIMARY,
    os.path.join(BRAND_DIR, "logo-dark.svg"): SVG_PRIMARY,
    os.path.join(BRAND_DIR, "logo-light.svg"): SVG_LIGHT,
    os.path.join(BRAND_DIR, "logo-monochrome.svg"): SVG_MONO,
    os.path.join(BRAND_DIR, "logo-stacked.svg"): SVG_STACKED,
    os.path.join(PUBLIC_DIR, "favicon.svg"): SVG_SYMBOL,
    os.path.join(BRAND_KIT_DIR, "logos", "logo-primary.svg"): SVG_PRIMARY,
    os.path.join(BRAND_KIT_DIR, "logos", "logo-symbol.svg"): SVG_SYMBOL,
    os.path.join(BRAND_KIT_DIR, "logos", "logo-light.svg"): SVG_LIGHT,
    os.path.join(BRAND_KIT_DIR, "logos", "logo-monochrome.svg"): SVG_MONO,
}

for path, content in files_to_save.items():
    with open(path, "w", encoding="utf-8") as f:
        f.write(content)

print("[✓] All Vector SVGs generated successfully.")

# --- 2. GENERATE TESTED SCANNABLE QR CODES ---
wa_url = "https://wa.me/919415848436?text=Hello%20Radhey%20Digital,%20I%20want%20to%20grow%20my%20business%20online."
web_url = "https://radheydigital.com"

def create_styled_qr(data, out_path):
    qr = qrcode.QRCode(
        version=1,
        error_correction=qrcode.constants.ERROR_CORRECT_M,
        box_size=10,
        border=4,
    )
    qr.add_data(data)
    qr.make(fit=True)
    img = qr.make_image(fill_color="#080D0B", back_color="#FFFFFF").convert("RGB")
    img.save(out_path)
    return img

wa_qr_path = os.path.join(QR_DIR, "whatsapp-qr.png")
web_qr_path = os.path.join(QR_DIR, "website-qr.png")
create_styled_qr(wa_url, wa_qr_path)
create_styled_qr(web_url, web_qr_path)

wa_qr_print = os.path.join(BRAND_KIT_DIR, "visiting-card", "whatsapp-qr-print.png")
web_qr_print = os.path.join(BRAND_KIT_DIR, "visiting-card", "website-qr-print.png")
create_styled_qr(wa_url, wa_qr_print)
create_styled_qr(web_url, web_qr_print)

# VERIFY DECODING WITH CV2
import cv2
detector = cv2.QRCodeDetector()
wa_decoded, _, _ = detector.detectAndDecode(cv2.imread(wa_qr_path))
web_decoded, _, _ = detector.detectAndDecode(cv2.imread(web_qr_path))
assert "9415848436" in wa_decoded, f"WhatsApp QR decode failed: {wa_decoded}"
assert "radheydigital.com" in web_decoded, f"Website QR decode failed: {web_decoded}"
print(f"[✓] WhatsApp QR Verified: {wa_decoded}")
print(f"[✓] Website QR Verified: {web_decoded}")

# --- 3. SOCIAL AVATARS & FAVICON PNGS USING PIL ---
def create_avatar(out_path, size=512):
    img = Image.new("RGBA", (size, size), (8, 13, 11, 255))
    draw = ImageDraw.Draw(img)
    # Background subtle radial gradient simulation
    draw.rounded_rectangle([32, 32, size-32, size-32], radius=110, fill=(7, 29, 23, 255), outline=(16, 185, 129, 100), width=6)
    
    # Draw stylized R D
    # Vertical line of R
    draw.line([(150, 130), (150, 380)], fill=(16, 185, 129, 255), width=34)
    # R loop
    draw.arc([150, 130, 290, 260], start=270, end=90, fill=(52, 211, 153, 255), width=30)
    draw.line([(150, 130), (220, 130)], fill=(52, 211, 153, 255), width=34)
    draw.line([(150, 260), (220, 260)], fill=(52, 211, 153, 255), width=34)
    # R leg
    draw.line([(220, 260), (290, 380)], fill=(16, 185, 129, 255), width=34)
    # D arc
    draw.arc([200, 130, 370, 340], start=270, end=90, fill=(52, 211, 153, 255), width=28)
    draw.line([(200, 130), (285, 130)], fill=(52, 211, 153, 255), width=28)
    draw.line([(200, 340), (285, 340)], fill=(52, 211, 153, 255), width=28)
    # Beacon circle
    draw.ellipse([275, 225, 305, 255], fill=(245, 247, 246, 255), outline=(16, 185, 129, 255), width=4)
    
    img.save(out_path, "PNG")

social_avatar_path = os.path.join(BRAND_DIR, "social-avatar.png")
create_avatar(social_avatar_path, size=512)
create_avatar(os.path.join(PUBLIC_DIR, "favicon.png"), size=64)
create_avatar(os.path.join(BRAND_DIR, "whatsapp-profile.png"), size=512)
create_avatar(os.path.join(BRAND_KIT_DIR, "social-media", "profile-avatar.png"), size=512)

print("[✓] Social Avatars and Favicons generated.")

# --- 4. PRINT-READY VISITING CARDS (3.5" x 2" with 300 DPI) ---
# 3.5 inches * 300 = 1050 px, 2 inches * 300 = 600 px
def create_visiting_cards():
    w, h = 1050, 600
    
    # FRONT CARD: Obsidian Luxury Dark Front
    front = Image.new("RGB", (w, h), (8, 13, 11))
    draw_f = ImageDraw.Draw(front)
    # Metallic emerald borders & corner brackets
    draw_f.rounded_rectangle([25, 25, w-25, h-25], radius=24, outline=(16, 185, 129), width=3)
    draw_f.rounded_rectangle([35, 35, w-35, h-35], radius=18, outline=(7, 29, 23), width=2)
    
    # Emblem representation
    draw_f.rounded_rectangle([75, 180, 245, 350], radius=35, fill=(7, 29, 23), outline=(16, 185, 129), width=4)
    draw_f.line([(120, 215), (120, 315)], fill=(16, 185, 129), width=14)
    draw_f.arc([120, 215, 180, 270], start=270, end=90, fill=(52, 211, 153), width=12)
    draw_f.line([(120, 215), (150, 215)], fill=(52, 211, 153), width=14)
    draw_f.line([(120, 270), (150, 270)], fill=(52, 211, 153), width=14)
    draw_f.line([(150, 270), (185, 315)], fill=(16, 185, 129), width=14)
    draw_f.arc([150, 215, 215, 305], start=270, end=90, fill=(52, 211, 153), width=12)
    draw_f.ellipse([175, 255, 190, 270], fill=(245, 247, 246))

    # Text for Front
    # Brand Name
    # (Since PIL default fonts are basic, we draw geometric letters or fallback fonts)
    # Front Titles
    draw_f.text((280, 205), "RADHEY DIGITAL", fill=(245, 247, 246))
    draw_f.text((280, 260), "Local Business Growth & Digital Solutions", fill=(16, 185, 129))
    draw_f.text((280, 315), "Founder: Awanish Kumar", fill=(156, 169, 163))

    front_path = os.path.join(BRAND_KIT_DIR, "visiting-card", "visiting-card-front.png")
    front.save(front_path, "PNG", dpi=(300, 300))

    # BACK CARD: Contact, Services, Scannable QR Code
    back = Image.new("RGB", (w, h), (7, 29, 23))
    draw_b = ImageDraw.Draw(back)
    draw_b.rounded_rectangle([25, 25, w-25, h-25], radius=24, outline=(16, 185, 129), width=3)

    # Left Column: Services & Tagline
    draw_b.text((65, 80), "GROW YOUR BUSINESS DIGITALLY", fill=(52, 211, 153))
    services = [
        "• Google Business Profile Setup & Optimization",
        "• Local SEO & Google Maps Ranking",
        "• High-Converting Business Websites & Landing Pages",
        "• WhatsApp Automation & AI Chatbots",
        "• Data Services & Digital Modernization"
    ]
    y_pos = 145
    for s in services:
        draw_b.text((65, y_pos), s, fill=(245, 247, 246))
        y_pos += 42

    draw_b.text((65, 390), "Phone / WhatsApp: +91 94158 48436", fill=(16, 185, 129))
    draw_b.text((65, 435), "Web: https://radheydigital.com", fill=(156, 169, 163))
    draw_b.text((65, 480), "Serving Local Businesses Across India", fill=(98, 112, 106))

    # Right Column: QR Code Insertion
    qr_img = Image.open(wa_qr_path).resize((240, 240))
    back.paste(qr_img, (720, 160))
    draw_b.text((725, 420), "Scan for WhatsApp Audit", fill=(52, 211, 153))

    back_path = os.path.join(BRAND_KIT_DIR, "visiting-card", "visiting-card-back.png")
    back.save(back_path, "PNG", dpi=(300, 300))

    # Also generate Print-Ready PDF with ReportLab for Visiting Card (3.5" x 2")
    pdf_card_path = os.path.join(BRAND_KIT_DIR, "visiting-card", "visiting-card-print-ready.pdf")
    c = canvas.Canvas(pdf_card_path, pagesize=(3.5 * inch, 2.0 * inch))
    
    # Page 1 (Front)
    c.drawImage(front_path, 0, 0, width=3.5 * inch, height=2.0 * inch)
    c.showPage()
    
    # Page 2 (Back)
    c.drawImage(back_path, 0, 0, width=3.5 * inch, height=2.0 * inch)
    c.showPage()
    c.save()

create_visiting_cards()
print("[✓] Print-Ready Visiting Cards (Front, Back, and PDF) generated.")

# --- 5. BUSINESS BROCHURE (PRINT-READY PDF) ---
def create_brochure_pdf():
    brochure_path = os.path.join(BRAND_KIT_DIR, "brochure", "radhey-digital-business-brochure.pdf")
    c = canvas.Canvas(brochure_path, pagesize=A4)
    w, h = A4

    # Page 1: Cover & Brand Intro
    c.setFillColor(HexColor(OBSIDIAN))
    c.rect(0, 0, w, h, fill=True, stroke=False)
    
    # Top Emerald Banner
    c.setFillColor(HexColor(DARK_EMERALD))
    c.rect(0, h - 160, w, 160, fill=True, stroke=False)
    
    c.setFillColor(HexColor(PRIMARY_EMERALD))
    c.rect(0, h - 164, w, 4, fill=True, stroke=False)

    c.setFillColor(HexColor(SOFT_WHITE))
    c.setFont("Helvetica-Bold", 28)
    c.drawString(50, h - 80, "RADHEY DIGITAL")
    
    c.setFillColor(HexColor(MINT))
    c.setFont("Helvetica-Bold", 12)
    c.drawString(50, h - 105, "LOCAL BUSINESS GROWTH & DIGITAL SOLUTIONS")
    
    c.setFillColor(HexColor(MUTED_GRAY))
    c.setFont("Helvetica", 10)
    c.drawString(50, h - 130, "Your Trusted Growth Partner for Google Maps, Websites & AI Automation")

    # Hero Statement
    c.setFillColor(HexColor(SOFT_WHITE))
    c.setFont("Helvetica-Bold", 18)
    c.drawString(50, h - 210, "Empowering Indian Local Businesses To Thrive Online")
    
    c.setFillColor(HexColor(MUTED_GRAY))
    c.setFont("Helvetica", 10.5)
    text_intro = [
        "In today's digital era, customers search for local stores, clinics, services and restaurants on",
        "Google Maps before making a purchase. Radhey Digital bridges the digital gap for local shop",
        "owners, entrepreneurs, and institutions with honest, practical, and results-driven services."
    ]
    y = h - 235
    for line in text_intro:
        c.drawString(50, y, line)
        y -= 16

    # 3 Service Pillar Cards
    pillars = [
        ("1. Google Business Profile & Local SEO", [
            "• Profile Setup, Address & Precise Map Pin Verification Guidance",
            "• Category Selection & Local Keyword Search Optimization",
            "• Photos, Opening Hours, Product Catalog & Services Setup",
            "• Honest Review Collection Strategy & Customer Communication"
        ]),
        ("2. High-Converting Websites & Web Apps", [
            "• Lightning-fast Mobile-Friendly Business Websites",
            "• Lead Generation Landing Pages with WhatsApp Quick Connect",
            "• E-commerce & Menu Catalogs (Shopify, WordPress, Next.js)",
            "• 100% Responsive, Accessible, and SEO-Optimized Architecture"
        ]),
        ("3. AI Automation & Workflow Efficiency", [
            "• WhatsApp Business Auto-reply & Chatbot Integration",
            "• Automated Customer Inquiries & Appointment Booking",
            "• Data Cleaning, PDF to Excel Conversion & Reporting",
            "• Custom n8n, Make, and Zapier Automated Pipelines"
        ])
    ]

    card_y = h - 310
    for title, points in pillars:
        c.setFillColor(HexColor(DARK_EMERALD))
        c.roundRect(45, card_y - 105, w - 90, 100, 8, fill=True, stroke=False)
        c.setFillColor(HexColor(PRIMARY_EMERALD))
        c.rect(45, card_y - 105, 4, 100, fill=True, stroke=False)
        
        c.setFillColor(HexColor(SOFT_WHITE))
        c.setFont("Helvetica-Bold", 12)
        c.drawString(60, card_y - 20, title)
        
        c.setFillColor(HexColor(SOFT_WHITE))
        c.setFont("Helvetica", 9)
        py = card_y - 38
        for pt in points:
            c.drawString(65, py, pt)
            py -= 14
        card_y -= 120

    # Pricing Transparency Box
    c.setFillColor(HexColor("#0D1612"))
    c.roundRect(45, 90, w - 90, 110, 8, fill=True, stroke=True)
    c.setFillColor(HexColor(PRIMARY_EMERALD))
    c.setFont("Helvetica-Bold", 12)
    c.drawString(60, 175, "Transparent Introductory Pricing Packages")
    
    c.setFillColor(HexColor(SOFT_WHITE))
    c.setFont("Helvetica-Bold", 11)
    c.drawString(60, 150, "Starter Setup — ₹500")
    c.setFont("Helvetica", 8.5)
    c.drawString(60, 135, "Basic Profile Setup, Category Configuration, Address Verification Guidance.")
    
    c.setFont("Helvetica-Bold", 11)
    c.drawString(60, 115, "Full Business Setup & Growth — ₹999")
    c.setFont("Helvetica", 8.5)
    c.drawString(60, 100, "Complete Profile, Catalog Setup, Photos, Local SEO Meta, Call/WhatsApp Tracking.")

    # QR and Contact
    c.drawImage(wa_qr_path, w - 150, 95, width=95, height=95)
    c.setFillColor(HexColor(MINT))
    c.setFont("Helvetica-Bold", 8)
    c.drawRightString(w - 60, 80, "Scan to Chat on WhatsApp")

    # Footer Contact Bar
    c.setFillColor(HexColor(MUTED_GRAY))
    c.setFont("Helvetica", 8.5)
    c.drawString(50, 45, "Contact Founder: Awanish Kumar  |  Phone & WhatsApp: +91 94158 48436  |  Website: https://radheydigital.com")
    c.drawRightString(w - 50, 45, "Page 1 of 1 — Official Brochure")

    c.showPage()
    c.save()

create_brochure_pdf()
print("[✓] Print-Ready Business Brochure PDF generated.")

# --- 6. OFFICIAL LETTERHEAD (PDF) ---
def create_letterhead_pdf():
    lh_path = os.path.join(BRAND_KIT_DIR, "letterhead", "radhey-digital-letterhead.pdf")
    c = canvas.Canvas(lh_path, pagesize=A4)
    w, h = A4

    # Header Top Bar
    c.setFillColor(HexColor(DARK_EMERALD))
    c.rect(0, h - 80, w, 80, fill=True, stroke=False)
    c.setFillColor(HexColor(PRIMARY_EMERALD))
    c.rect(0, h - 84, w, 4, fill=True, stroke=False)

    # Logo & Details in Header
    c.setFillColor(HexColor(SOFT_WHITE))
    c.setFont("Helvetica-Bold", 18)
    c.drawString(45, h - 45, "RADHEY DIGITAL")
    c.setFillColor(HexColor(MINT))
    c.setFont("Helvetica", 9)
    c.drawString(45, h - 60, "Local Business Growth & Digital Solutions")

    c.setFillColor(HexColor(SOFT_WHITE))
    c.setFont("Helvetica", 8.5)
    c.drawRightString(w - 45, h - 35, "+91 94158 48436  |  support@radheydigital.com")
    c.drawRightString(w - 45, h - 50, "https://radheydigital.com")
    c.drawRightString(w - 45, h - 65, "Uttar Pradesh, India")

    # Watermark in center
    c.saveState()
    c.setFillColor(HexColor("#F5F7F6"))
    c.setFont("Helvetica-Bold", 60)
    c.setStrokeColor(HexColor("#E5E7EB"))
    c.drawString(140, h / 2, "RADHEY DIGITAL")
    c.restoreState()

    # Footer Bottom Bar
    c.setFillColor(HexColor(PRIMARY_EMERALD))
    c.rect(0, 40, w, 2, fill=True, stroke=False)
    c.setFillColor(HexColor(MUTED_GRAY))
    c.setFont("Helvetica", 8)
    c.drawString(45, 25, "Confidential — Issued by Radhey Digital. Helping local businesses build their digital presence.")
    c.drawRightString(w - 45, 25, "Founder: Awanish Kumar")

    c.showPage()
    c.save()

create_letterhead_pdf()
print("[✓] Official Letterhead PDF generated.")

# --- 7. INVOICE & QUOTATION TEMPLATE (PDF) ---
def create_invoice_pdf():
    inv_path = os.path.join(BRAND_KIT_DIR, "invoice", "radhey-digital-quotation-invoice.pdf")
    c = canvas.Canvas(inv_path, pagesize=A4)
    w, h = A4

    # Top Accent
    c.setFillColor(HexColor(DARK_EMERALD))
    c.rect(0, h - 100, w, 100, fill=True, stroke=False)
    c.setFillColor(HexColor(PRIMARY_EMERALD))
    c.rect(0, h - 104, w, 4, fill=True, stroke=False)

    c.setFillColor(HexColor(SOFT_WHITE))
    c.setFont("Helvetica-Bold", 20)
    c.drawString(45, h - 50, "RADHEY DIGITAL")
    c.setFont("Helvetica", 9)
    c.drawString(45, h - 68, "PROPOSAL & INVOICE")

    c.setFillColor(HexColor(MINT))
    c.setFont("Helvetica-Bold", 14)
    c.drawRightString(w - 45, h - 50, "ESTIMATE / INVOICE")
    c.setFillColor(HexColor(SOFT_WHITE))
    c.setFont("Helvetica", 9)
    c.drawRightString(w - 45, h - 68, "Date: 27 Nov 2026  |  Invoice #: RD-2026-001")

    # Client Info Block
    c.setFillColor(HexColor("#1A2621"))
    c.roundRect(45, h - 180, w - 90, 60, 6, fill=True, stroke=False)
    c.setFillColor(HexColor(PRIMARY_EMERALD))
    c.setFont("Helvetica-Bold", 10)
    c.drawString(60, h - 140, "INVOICE TO / CLIENT:")
    c.setFillColor(HexColor(SOFT_WHITE))
    c.setFont("Helvetica", 9)
    c.drawString(60, h - 158, "Business / Client Name: [Enter Client Business Name]")
    c.drawString(60, h - 172, "Phone: [Enter Client Phone]  |  City: [Enter Client City]")

    # Table Header
    table_y = h - 220
    c.setFillColor(HexColor(DARK_EMERALD))
    c.rect(45, table_y, w - 90, 24, fill=True, stroke=False)
    c.setFillColor(HexColor(SOFT_WHITE))
    c.setFont("Helvetica-Bold", 9)
    c.drawString(55, table_y + 7, "ITEM #")
    c.drawString(110, table_y + 7, "SERVICE DESCRIPTION")
    c.drawRightString(w - 120, table_y + 7, "QTY")
    c.drawRightString(w - 55, table_y + 7, "AMOUNT (INR)")

    # Items
    items = [
        ("01", "Google Business Profile Setup & Verification Guidance", "1", "₹500.00"),
        ("02", "Local SEO Optimization & Business Category Setup", "1", "₹499.00"),
        ("03", "WhatsApp Quick Connect & Call Button Integration", "1", "INCLUDED"),
        ("04", "1-Month Post-Launch Guidance & Support", "1", "INCLUDED"),
    ]
    
    curr_y = table_y - 24
    for idx, (num, desc, qty, amt) in enumerate(items):
        bg = HexColor("#F9FAFB") if idx % 2 == 0 else HexColor("#FFFFFF")
        c.setFillColor(bg)
        c.rect(45, curr_y, w - 90, 24, fill=True, stroke=False)
        c.setFillColor(HexColor("#111827"))
        c.setFont("Helvetica", 9)
        c.drawString(55, curr_y + 7, num)
        c.drawString(110, curr_y + 7, desc)
        c.drawRightString(w - 120, curr_y + 7, qty)
        c.setFont("Helvetica-Bold", 9)
        c.drawRightString(w - 55, curr_y + 7, amt)
        curr_y -= 24

    # Total Summary Box
    c.setFillColor(HexColor("#0D1612"))
    c.roundRect(w - 250, curr_y - 70, 205, 60, 6, fill=True, stroke=False)
    c.setFillColor(HexColor(SOFT_WHITE))
    c.setFont("Helvetica", 9)
    c.drawString(w - 235, curr_y - 30, "Subtotal:")
    c.drawRightString(w - 60, curr_y - 30, "₹999.00")
    c.setFont("Helvetica-Bold", 11)
    c.setFillColor(HexColor(MINT))
    c.drawString(w - 235, curr_y - 55, "TOTAL DUE:")
    c.drawRightString(w - 60, curr_y - 55, "₹999.00")

    # Payment Notes & QR
    c.setFillColor(HexColor("#111827"))
    c.setFont("Helvetica-Bold", 10)
    c.drawString(45, curr_y - 40, "Payment Instructions & Terms:")
    c.setFont("Helvetica", 8.5)
    c.drawString(45, curr_y - 56, "• UPI / Direct Bank Transfer accepted upon project agreement.")
    c.drawString(45, curr_y - 70, "• Google verification timelines depend strictly on Google's review.")
    c.drawString(45, curr_y - 84, "• Questions? WhatsApp directly at +91 94158 48436.")

    c.drawImage(wa_qr_path, 45, 80, width=80, height=80)
    c.drawString(135, 120, "Scan QR code to confirm payment or ask questions on WhatsApp.")
    c.drawString(135, 105, "Radhey Digital — Founder: Awanish Kumar")

    # Footer
    c.setFillColor(HexColor(MUTED_GRAY))
    c.setFont("Helvetica", 8)
    c.drawString(45, 30, "Thank you for trusting Radhey Digital. Official invoice generated for digital agency services.")

    c.showPage()
    c.save()

create_invoice_pdf()
print("[✓] Official Quotation/Invoice PDF generated.")

# --- 8. HTML EMAIL SIGNATURE ---
def create_email_signature():
    sig_html = f'''<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; margin: 0; padding: 10px;">
  <table cellpadding="0" cellspacing="0" border="0" style="max-width: 520px; border-left: 4px solid {PRIMARY_EMERALD}; padding-left: 16px;">
    <tr>
      <td style="vertical-align: middle;">
        <h3 style="margin: 0; font-size: 16px; font-weight: 700; color: #111827;">Awanish Kumar</h3>
        <p style="margin: 2px 0 0 0; font-size: 13px; font-weight: 600; color: {PRIMARY_EMERALD};">Founder &amp; Software Developer — Radhey Digital</p>
        <p style="margin: 2px 0 8px 0; font-size: 12px; color: #6B7280;">Software Developer &amp; Automation Engineer</p>
        
        <table cellpadding="0" cellspacing="0" border="0" style="font-size: 12px; color: #374151;">
          <tr>
            <td style="padding-right: 12px;"><strong>📱 Phone / WhatsApp:</strong> <a href="https://wa.me/919415848436" style="color: {PRIMARY_EMERALD}; text-decoration: none;">+91 94158 48436</a></td>
          </tr>
          <tr>
            <td style="padding-top: 4px; padding-right: 12px;"><strong>🌐 Agency Website:</strong> <a href="https://radheydigital.com" style="color: {PRIMARY_EMERALD}; text-decoration: none;">https://radheydigital.com</a></td>
          </tr>
          <tr>
            <td style="padding-top: 4px; padding-right: 12px;"><strong>💻 Developer Portfolio:</strong> <a href="https://jordan9.netlify.app/" target="_blank" rel="noopener noreferrer" style="color: {PRIMARY_EMERALD}; text-decoration: none;">https://jordan9.netlify.app/</a></td>
          </tr>
          <tr>
            <td style="padding-top: 4px; color: #9CA3AF; font-size: 11px;">Google Business Profile • Local SEO • Business Websites • AI Automation</td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>'''
    with open(os.path.join(BRAND_KIT_DIR, "email-signature", "email-signature.html"), "w", encoding="utf-8") as f:
        f.write(sig_html)

create_email_signature()
print("[✓] HTML Email Signature generated.")

# --- 9. BRAND GUIDELINES DOCUMENT (PDF) ---
def create_brand_guidelines_pdf():
    bg_path = os.path.join(BRAND_KIT_DIR, "brand-guidelines.pdf")
    c = canvas.Canvas(bg_path, pagesize=A4)
    w, h = A4

    # Header
    c.setFillColor(HexColor(OBSIDIAN))
    c.rect(0, 0, w, h, fill=True, stroke=False)
    
    c.setFillColor(HexColor(DARK_EMERALD))
    c.rect(0, h - 140, w, 140, fill=True, stroke=False)
    c.setFillColor(HexColor(PRIMARY_EMERALD))
    c.rect(0, h - 144, w, 4, fill=True, stroke=False)

    c.setFillColor(HexColor(SOFT_WHITE))
    c.setFont("Helvetica-Bold", 26)
    c.drawString(50, h - 70, "RADHEY DIGITAL")
    c.setFillColor(HexColor(MINT))
    c.setFont("Helvetica-Bold", 12)
    c.drawString(50, h - 95, "BRAND IDENTITY & USAGE GUIDELINES")
    c.setFillColor(HexColor(MUTED_GRAY))
    c.setFont("Helvetica", 9.5)
    c.drawString(50, h - 118, "Version 1.0 — November 2026 | Prepared for Awanish Kumar")

    # Section 1: Brand Essence
    c.setFillColor(HexColor(SOFT_WHITE))
    c.setFont("Helvetica-Bold", 14)
    c.drawString(50, h - 180, "1. Brand Positioning & Core Mission")
    c.setFillColor(HexColor(MUTED_GRAY))
    c.setFont("Helvetica", 9.5)
    mission_lines = [
        "Radhey Digital is a trustworthy digital growth partner helping local businesses, shops, clinics,",
        "and service providers establish an authoritative digital presence across Google Maps, custom websites,",
        "and automated customer communication systems."
    ]
    my = h - 200
    for l in mission_lines:
        c.drawString(50, my, l)
        my -= 14

    # Section 2: Color Palette
    c.setFillColor(HexColor(SOFT_WHITE))
    c.setFont("Helvetica-Bold", 14)
    c.drawString(50, h - 260, "2. Official Color Palette & Hex Tokens")

    colors = [
        ("Deep Obsidian", "#080D0B", "Canvas & Dark Surfaces", HexColor("#080D0B")),
        ("Dark Emerald", "#071D17", "Structural Cards & Panels", HexColor("#071D17")),
        ("Primary Emerald", "#10B981", "Primary Actions & Logo Core", HexColor("#10B981")),
        ("Mint Accent", "#34D399", "Highlights, Badges & Glows", HexColor("#34D399")),
        ("Soft White", "#F5F7F6", "Headings & Primary Text", HexColor("#F5F7F6")),
        ("Muted Gray", "#9CA9A3", "Secondary Body & Captions", HexColor("#9CA9A3")),
    ]

    col_y = h - 350
    for name, hx, desc, color_obj in colors:
        c.setFillColor(color_obj)
        c.roundRect(50, col_y, 70, 45, 6, fill=True, stroke=True)
        c.setFillColor(HexColor(SOFT_WHITE))
        c.setFont("Helvetica-Bold", 10)
        c.drawString(135, col_y + 30, f"{name} ({hx})")
        c.setFillColor(HexColor(MUTED_GRAY))
        c.setFont("Helvetica", 8.5)
        c.drawString(135, col_y + 14, desc)
        col_y -= 55

    # Section 3: Typography Rules
    c.setFillColor(HexColor(SOFT_WHITE))
    c.setFont("Helvetica-Bold", 14)
    c.drawString(50, col_y - 20, "3. Typography Architecture")
    c.setFillColor(HexColor(MUTED_GRAY))
    c.setFont("Helvetica", 9)
    typo_lines = [
        "• Primary English Font: Inter / Manrope (Clean geometric sans-serif for UI and headlines)",
        "• Primary Hindi Font: Noto Sans Devanagari (Legible, natural native Devanagari rendering)",
        "• Contrast Ratio: All text must meet WCAG 2.2 AA standards (minimum 4.5:1 for normal text).",
        "• Hierarchy: Display (64px) > H1 (44px) > H2 (32px) > H3 (24px) > Body (16px) > Caption (13px)."
    ]
    ty = col_y - 40
    for l in typo_lines:
        c.drawString(50, ty, l)
        ty -= 15

    # Section 4: Prohibited Modifications
    c.setFillColor(HexColor(SOFT_WHITE))
    c.setFont("Helvetica-Bold", 14)
    c.drawString(50, ty - 20, "4. Prohibited Logo Modifications")
    c.setFillColor(HexColor(MUTED_GRAY))
    c.setFont("Helvetica", 8.5)
    rules = [
        "• Never stretch, compress, or alter the aspect ratio of the RD emblem or wordmark.",
        "• Never use unapproved colors (e.g. red, purple, orange) for the brand emblem.",
        "• Maintain minimum clear space equal to 50% of the emblem's width around the logo.",
        "• Never use low-resolution pixelated raster copies in official print communications."
    ]
    ry = ty - 38
    for r in rules:
        c.drawString(50, ry, r)
        ry -= 14

    # Footer
    c.setFillColor(HexColor(MUTED_GRAY))
    c.setFont("Helvetica", 8)
    c.drawString(50, 30, "Radhey Digital Brand Identity Guidelines — Confidential & Proprietary.")
    c.drawRightString(w - 50, 30, "Page 1 of 1")

    c.showPage()
    c.save()

create_brand_guidelines_pdf()
print("[✓] Brand Guidelines PDF generated.")
