import json, glob, os, sys, re
from reportlab.lib.pagesizes import letter
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Image, Table, TableStyle, PageBreak
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib import colors
from reportlab.lib.units import inch
day = sys.argv[1]  # e.g. "Nobody Knows Why/Day 1"
metas = sorted(glob.glob(os.path.join(day, '.meta', '*.json')))
ss = getSampleStyleSheet()
H = ParagraphStyle('h', parent=ss['Title'], fontSize=20, textColor=colors.HexColor('#4c1d95'))
L = ParagraphStyle('l', parent=ss['Normal'], fontName='Helvetica-Bold', fontSize=10, textColor=colors.HexColor('#6b21a8'), spaceBefore=6)
B = ParagraphStyle('b', parent=ss['Normal'], fontSize=10, leading=13.5)
clean = lambda s: re.sub(r'[^\u0000-\uFFFF]|[\u2600-\u27BF\uFE0F]', '', s).replace('&', '&amp;').replace('<', '&lt;').replace('\n', '<br/>')
doc = SimpleDocTemplate(os.path.join(day, 'Upload sheet.pdf'), pagesize=letter, leftMargin=0.7*inch, rightMargin=0.7*inch, topMargin=0.6*inch, bottomMargin=0.6*inch, title='Nobody Knows Why - upload sheet')
st = [Paragraph('Nobody Knows Why: ' + os.path.basename(day) + ' upload sheet', H), Spacer(1, 6),
      Paragraph('One page per short. Files are in the Shorts folder with the same number. Post one per day (or as often as you like) in this order. Copy each box straight into YouTube or Instagram.', B), Spacer(1, 8)]
rows = [['#', 'File', 'Queue ep']] + [[str(m['n']), m['file'], str(m['ep'])] for m in map(lambda p: json.load(open(p)), metas)]
t = Table(rows, colWidths=[0.4*inch, 4.8*inch, 0.9*inch]); t.setStyle(TableStyle([('BACKGROUND', (0, 0), (-1, 0), colors.HexColor('#ede9fe')), ('GRID', (0, 0), (-1, -1), 0.5, colors.HexColor('#c4b5fd')), ('FONTSIZE', (0, 0), (-1, -1), 10)])); st.append(t)
for p in metas:
    m = json.load(open(p)); st.append(PageBreak())
    st.append(Paragraph(f"{m['n']:02d}. {clean(m['title'].split(' | ')[0])}", H))
    img = p.replace('.json', '.jpg')
    left = [Paragraph('VIDEO FILE', L), Paragraph(clean(m['file']), B), Paragraph('YOUTUBE TITLE', L), Paragraph(clean(m['title']), B), Paragraph('YOUTUBE DESCRIPTION', L), Paragraph(clean(m['description']), B), Paragraph('TAGS', L), Paragraph(clean(m['tags']), B), Paragraph('INSTAGRAM CAPTION', L), Paragraph(clean(m['caption']), B), Paragraph('SETTINGS', L), Paragraph(clean(m['settings']), B)]
    right = Image(img, width=2.0*inch, height=3.56*inch) if os.path.exists(img) else ''
    tb = Table([[left, right]], colWidths=[4.75*inch, 2.25*inch]); tb.setStyle(TableStyle([('VALIGN', (0, 0), (-1, -1), 'TOP')])); st.append(tb)
doc.build(st); print('pdf pages', len(metas) + 1)
