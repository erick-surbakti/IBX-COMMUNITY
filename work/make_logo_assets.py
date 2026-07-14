from PIL import Image, ImageFilter, ImageOps
from pathlib import Path

src = Path(r'C:\Users\user\AppData\Local\Temp\codex-clipboard-8280add6-405e-40ba-8a29-c3f77f7c6a70.png')
out_dir = Path('public')
out_dir.mkdir(exist_ok=True)
img = Image.open(src).convert('RGBA')

# The supplied image is a white mark on a grey checker background. Use luminance to isolate the mark.
r, g, b, a = img.split()
gray = ImageOps.grayscale(img)
alpha = gray.point(lambda p: 255 if p > 168 else 0)
# Smooth antialiased edges without pulling checkerboard into the mark.
soft = gray.point(lambda p: max(0, min(255, int((p - 135) * 3.0))))
alpha = Image.composite(soft, alpha, soft)
alpha = alpha.filter(ImageFilter.GaussianBlur(0.35))

white = Image.new('RGBA', img.size, (255, 255, 255, 255))
logo = Image.new('RGBA', img.size, (255, 255, 255, 0))
logo = Image.composite(white, logo, alpha)

bbox = alpha.getbbox()
if not bbox:
    raise SystemExit('Could not detect logo foreground')
left, top, right, bottom = bbox
pad = 52
left = max(0, left - pad)
top = max(0, top - pad)
right = min(logo.width, right + pad)
bottom = min(logo.height, bottom + pad)
logo = logo.crop((left, top, right, bottom))

# Put into a square transparent canvas so it behaves like a real logo mark in UI.
size = max(logo.size)
canvas = Image.new('RGBA', (size, size), (255, 255, 255, 0))
canvas.alpha_composite(logo, ((size - logo.width) // 2, (size - logo.height) // 2))
canvas = canvas.resize((1024, 1024), Image.Resampling.LANCZOS)
canvas.save(out_dir / 'indobox-logo.png')

# Small favicon needs a dark plate so the white mark is visible in light browser chrome.
fav_sizes = [16, 32, 48, 64, 128, 180, 192, 512]
base = Image.new('RGBA', (512, 512), (20, 21, 26, 255))
plate = Image.new('RGBA', (512, 512), (0, 0, 0, 0))
# Simple rounded rectangle via mask.
mask = Image.new('L', (512, 512), 0)
from PIL import ImageDraw
draw = ImageDraw.Draw(mask)
draw.rounded_rectangle((28, 28, 484, 484), radius=92, fill=255)
plate_bg = Image.new('RGBA', (512, 512), (201, 151, 58, 38))
plate_bg.putalpha(mask)
base.alpha_composite(plate_bg)
mark = canvas.resize((356, 356), Image.Resampling.LANCZOS)
base.alpha_composite(mark, (78, 78))
base.save(out_dir / 'favicon.png')
base.save(out_dir / 'apple-touch-icon.png')
base.save(out_dir / 'favicon.ico', sizes=[(16,16), (32,32), (48,48), (64,64)])

print('saved', out_dir / 'indobox-logo.png', out_dir / 'favicon.png', out_dir / 'favicon.ico')
