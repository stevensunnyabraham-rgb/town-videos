from PIL import Image, ImageDraw, ImageFont, ImageFilter
import sys
bg = Image.open('stills/f16158.jpg').convert('RGB').crop((260, 0, 1860, 900)).resize((1280, 720))
# darken left for text
ov = Image.new('RGBA', bg.size, (0, 0, 0, 0)); d = ImageDraw.Draw(ov)
for x in range(640): d.line([(x, 0), (x, 720)], fill=(20, 10, 50, int(200 * (1 - x / 640))))
img = Image.alpha_composite(bg.convert('RGBA'), ov)
d = ImageDraw.Draw(img)
def F(s):
    f = ImageFont.truetype('font.ttf', s); f.set_variation_by_axes([900]); return f
def txt(xy, s, size, fill, stroke=10):
    d.text(xy, s, font=F(size), fill=fill, stroke_width=stroke, stroke_fill=(17, 17, 17))
txt((40, 60), "ONE WEEK.", 96, (255, 255, 255)); txt((40, 170), "FIVE IMPOSSIBLE", 84, (253, 224, 71)); txt((40, 270), "RULES.", 96, (255, 255, 255))
txt((40, 560), "NOBODY KNOWS WHY", 64, (196, 181, 253), 8)
d.text((1110, 40), "?", font=F(200), fill=(168, 85, 247), stroke_width=12, stroke_fill=(17, 17, 17))
img.convert('RGB').save(sys.argv[1], quality=92); print('ok')
