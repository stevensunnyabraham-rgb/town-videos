import json, sys, os
from reportlab.lib.pagesizes import letter
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Image
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib import colors
from reportlab.lib.units import inch
out = sys.argv[1]; folder = os.path.dirname(out)
ch = json.load(open('chapters.json'))
ss = getSampleStyleSheet()
H = ParagraphStyle('h', parent=ss['Title'], fontSize=20, textColor=colors.HexColor('#4c1d95'))
L = ParagraphStyle('l', parent=ss['Normal'], fontName='Helvetica-Bold', fontSize=10, textColor=colors.HexColor('#6b21a8'), spaceBefore=8)
B = ParagraphStyle('b', parent=ss['Normal'], fontSize=10, leading=13.5)
title = "The Week Everything Broke | Nobody Knows Why (Full Episode)"
desc = ("One week in the weirdest town on Earth. Monday the floor is lava. Tuesday every door teleports. Wednesday the clouds turn into sheep. "
        "Thursday the street signs go viral. Friday the whole town shares one brain. On Saturday our reporter finally investigates, and finds a janitor, a basement and a prize wheel.\n\n"
        "Chapters:\n" + "\n".join(f"{t} {n}" for t, n in ch) +
        "\n\nNew Shorts from this town every day.\n\n#NobodyKnowsWhy #InThisTown #Comedy #Animation #Funny")
tags = "nobody knows why, in this town, full episode, comedy, animation, funny, blocky animation, floor is lava, doors, sheep clouds, street signs, shared brain, reporter, cartoon, 10 minutes"
st = [Paragraph('Nobody Knows Why: long-form upload sheet', H), Spacer(1, 6)]
th = os.path.join(folder, 'Thumbnail.jpg')
if os.path.exists(th): st += [Image(th, width=6.4*inch, height=3.6*inch), Spacer(1, 6)]
for k, v in [('VIDEO FILE', '01 - The Week Everything Broke (Full Episode).mp4'), ('THUMBNAIL', 'Thumbnail.jpg (upload as the custom thumbnail)'), ('YOUTUBE TITLE', title), ('DESCRIPTION (chapters included, keep the times as they are)', desc), ('TAGS', tags),
             ('SETTINGS', 'YouTube: Public, Not made for kids, Category: Comedy, 16:9 (1920x1080), length 10:00. Paste the chapters exactly; YouTube turns them into chapter markers. Add to a playlist called "Nobody Knows Why".')]:
    st += [Paragraph(k, L), Paragraph(v.replace('&', '&amp;').replace('\n', '<br/>'), B)]
SimpleDocTemplate(out, pagesize=letter, leftMargin=0.8*inch, rightMargin=0.8*inch, topMargin=0.6*inch, bottomMargin=0.6*inch, title='Long-form upload sheet').build(st); print('ok')
