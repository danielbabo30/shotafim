"""מייצר תמונות נושא למאמרי הבלוג בסגנון המותג (אינדיגו כהה + צורות גיאומטריות). הרצה: python3 scripts/generate-post-covers.py"""
from PIL import Image, ImageDraw, ImageFilter
import math, os

W, H, S = 1600, 900, 2  # גודל סופי, וסופר-סמפלינג לחלקות
OUT = os.path.join(os.path.dirname(__file__), "assets", "post-covers")
NAVY, PRIMARY, LIGHT = (18, 20, 56), (70, 72, 212), (200, 202, 255)


def base():
    im = Image.new("RGB", (W * S, H * S))
    px = im.load()
    for y in range(H * S):
        for x in range(0, W * S):
            t = (x / (W * S) * 0.55 + y / (H * S) * 0.45)
            px[x, y] = tuple(int(NAVY[i] + (PRIMARY[i] - NAVY[i]) * t) for i in range(3))
    im = im.convert("RGBA")
    glow = Image.new("RGBA", im.size, (0, 0, 0, 0))
    g = ImageDraw.Draw(glow)
    g.ellipse((W * S * 0.55, -H * S * 0.35, W * S * 1.25, H * S * 0.55), fill=(130, 132, 255, 90))
    g.ellipse((-W * S * 0.2, H * S * 0.55, W * S * 0.35, H * S * 1.3), fill=(110, 112, 255, 70))
    glow = glow.filter(ImageFilter.GaussianBlur(120 * S))
    return Image.alpha_composite(im, glow)


def finish(im, name):
    im = im.convert("RGB").resize((W, H), Image.LANCZOS)
    im.save(os.path.join(OUT, name), optimize=True)


def layer():
    l = Image.new("RGBA", (W * S, H * S), (0, 0, 0, 0))
    return l, ImageDraw.Draw(l)


def rr(d, box, r, fill, outline=None, width=0):
    d.rounded_rectangle([v * S for v in box], radius=r * S, fill=fill, outline=outline, width=width * S)


def results():  # עמודות עולות + מטרה
    im = base(); l, d = layer()
    xs = [330, 520, 710, 900, 1090]; hs = [150, 230, 190, 330, 470]
    for i, (x, h) in enumerate(zip(xs, hs)):
        col = (255, 255, 255, 235) if i == 4 else (255, 255, 255, 70)
        rr(d, (x, 720 - h, x + 130, 720), 24, col)
    cx, cy = 1180, 250
    for r, a in ((120, 60), (84, 90), (48, 255)):
        d.ellipse(((cx - r) * S, (cy - r) * S, (cx + r) * S, (cy + r) * S), outline=(255, 255, 255, a), width=10 * S)
    d.ellipse(((cx - 18) * S, (cy - 18) * S, (cx + 18) * S, (cy + 18) * S), fill=(255, 255, 255, 255))
    d.line([(330 * S, 640 * S), (800 * S, 500 * S), (1150 * S, 330 * S)], fill=LIGHT + (200,), width=8 * S)
    finish(Image.alpha_composite(im, l), "results-based-influencer-campaigns.png")


def metrics():  # כרטיס עם שורות מדדים וסימוני וי
    im = base(); l, d = layer()
    rr(d, (360, 150, 1240, 750), 44, (255, 255, 255, 38), outline=(255, 255, 255, 110), width=3)
    for i, w in enumerate((520, 400, 460, 300, 380)):
        y = 215 + i * 105
        d.ellipse((420 * S, y * S, 476 * S, (y + 56) * S), fill=(255, 255, 255, 235))
        d.line([(435 * S, (y + 28) * S), (445 * S, (y + 40) * S), (463 * S, (y + 16) * S)], fill=PRIMARY + (255,), width=7 * S)
        rr(d, (510, y + 10, 510 + w, y + 46), 18, (255, 255, 255, 90 if i % 2 else 160))
    finish(Image.alpha_composite(im, l), "5-metrics-before-signing.png")


def pricing():  # תג מחיר + מטבעות
    im = base(); l, d = layer()
    cx, cy = 800, 450
    big = [(cx - 380, cy - 150), (cx + 120, cy - 150), (cx + 360, cy), (cx + 120, cy + 150), (cx - 380, cy + 150)]
    d.polygon([(x * S, y * S) for x, y in big], fill=(255, 255, 255, 235))
    d.ellipse(((cx + 150) * S, (cy - 26) * S, (cx + 202) * S, (cy + 26) * S), fill=PRIMARY + (255,))
    for i, w in enumerate((380, 260)):
        rr(d, (cx - 320, cy - 60 + i * 72, cx - 320 + w, cy - 24 + i * 72), 18, (70, 72, 212, 200 if i == 0 else 110))
    for k, (x, y, r) in enumerate(((1250, 230, 70), (1360, 330, 46), (260, 640, 62))):
        d.ellipse(((x - r) * S, (y - r) * S, (x + r) * S, (y + r) * S), fill=(255, 255, 255, 60), outline=(255, 255, 255, 150), width=6 * S)
        d.ellipse(((x - r * 0.45) * S, (y - r * 0.45) * S, (x + r * 0.45) * S, (y + r * 0.45) * S), outline=(255, 255, 255, 150), width=5 * S)
    finish(Image.alpha_composite(im, l), "creator-pricing-guide-2026.png")


def disputes():  # מאזניים + מגן
    im = base(); l, d = layer()
    cx = 800
    d.line([(cx * S, 200 * S), (cx * S, 700 * S)], fill=(255, 255, 255, 235), width=18 * S)
    rr(d, (cx - 190, 690, cx + 190, 730), 20, (255, 255, 255, 235))
    d.line([((cx - 380) * S, 300 * S), ((cx + 380) * S, 300 * S)], fill=(255, 255, 255, 235), width=16 * S)
    d.ellipse(((cx - 34) * S, 166 * S, (cx + 34) * S, 234 * S), fill=(255, 255, 255, 255))
    for sx in (-380, 380):
        x = cx + sx
        d.line([(x * S, 300 * S), ((x - 110) * S, 520 * S)], fill=LIGHT + (200,), width=6 * S)
        d.line([(x * S, 300 * S), ((x + 110) * S, 520 * S)], fill=LIGHT + (200,), width=6 * S)
        d.pieslice(((x - 150) * S, 440 * S, (x + 150) * S, 600 * S), 0, 180, fill=(255, 255, 255, 80), outline=(255, 255, 255, 220), width=6 * S)
    # מגן עם וי במרכז
    sh = [(cx, 360), (cx + 95, 395), (cx + 95, 500), (cx, 580), (cx - 95, 500), (cx - 95, 395)]
    d.polygon([(x * S, y * S) for x, y in sh], fill=PRIMARY + (255,), outline=(255, 255, 255, 255))
    d.line([((cx - 40) * S, 470 * S), ((cx - 8) * S, 505 * S), ((cx + 46) * S, 430 * S)], fill=(255, 255, 255, 255), width=14 * S)
    finish(Image.alpha_composite(im, l), "new-dispute-resolution.png")


if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    for f in (results, metrics, pricing, disputes):
        f()
    print("done", os.listdir(OUT))
