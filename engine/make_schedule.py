import json, glob, datetime as dt
from reportlab.lib.pagesizes import letter
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak, KeepTogether
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib import colors
from reportlab.lib.units import inch
D = '/home/claude/town-videos/Nobody Knows Why'
metas = {json.load(open(p))['n']: json.load(open(p)) for p in glob.glob(D + '/Day 1/.meta/*.json')}
ss = getSampleStyleSheet(); P = colors.HexColor('#4c1d95')
H = ParagraphStyle('h', parent=ss['Title'], fontSize=20, textColor=P, spaceAfter=4)
H2 = ParagraphStyle('h2', parent=ss['Heading2'], textColor=P, spaceBefore=10, spaceAfter=4)
B = ParagraphStyle('b', parent=ss['Normal'], fontSize=10.5, leading=14)
S = ParagraphStyle('s', parent=B, fontSize=9.5, leading=12)
def bl(items): return [Paragraph('&bull; ' + t, B) for t in items]
st = [Paragraph('Nobody Knows Why: posting schedule', H),
      Paragraph('All times are your time, the clock on your Mac. Tick the box when a video is posted. "Sheet p." is the page in <b>Upload sheet.pdf</b> with that video\'s title, description, tags and caption.', B)]
st.append(Paragraph('Every mistake from Day 1 (all fixed now)', H2))
st += bl(['<b>17 videos uploaded in about 5 hours.</b> The second burst got almost no views because they all competed with each other. Rule: at most 3 a day per platform, at least 3 hours apart.',
          '<b>The full episode went up in the middle of the Shorts.</b> It got buried. Rule: post long videos on a day with nothing else uploading near them.',
          '<b>Street Signs:</b> the word "TAGS" was copied into the tags. Fixed.',
          '<b>Shopping Carts:</b> the description started "n this town" (missing I). Fixed.',
          '<b>Background Character:</b> title said "Nobody Knows Why#Shorts" (no space). Fixed.',
          '<b>Clouds Are Sheep:</b> title had an extra "#animation" and a double space. Fixed. <b>Narrator Gets Fired:</b> "#shorts" changed to "#Shorts" to match the others.',
          '<b>7 videos had broken tags</b> (a line break inside a tag, like "laugh / track"). Fixed: Laugh Track, Floor Is Lava, Shared Brain, Street Signs, Loading Screen, Upside Down, Background Character.',
          '<b>All 17 Shorts and the full episode had line breaks in the middle of sentences</b> and the blank line before the hashtags was missing. Fixed on every video.',
          '<b>Why it happened:</b> copying from a PDF breaks long lines. Paste into Notes first, join any split lines (especially tags), then paste into YouTube.',
          '<b>Instagram is disconnected</b> in Windsor.ai (the session expired after a password or security change). Until you reconnect it at windsor.ai, the daily task can only post to YouTube, and every Instagram Reel below is posted by you.'])
st.append(Paragraph('Rules that keep views high', H2))
st += bl(['<b>8:41 AM every day is taken</b> by the automatic daily episode (YouTube, and Instagram once it is reconnected). Don\'t upload anything between 8:00 and 9:30 AM.',
          '<b>YouTube:</b> on the Visibility step, click "Got it" and wait for the check to finish (about 5 minutes) before you click Publish. Settings: Public, Not made for kids, Category Comedy.',
          '<b>Instagram:</b> post as a Reel, keep "Also share to feed" on, and turn on the "AI info" label. Pick a trending sound in the app at low volume under the video if you like; it helps reach.',
          '<b>There is no limit that stops you posting by hand.</b> The limit is on how fast YouTube will push new videos from one channel, which is why the schedule spaces them out.',
          'Reply to the first comments on each video within an hour of posting. It tells both apps people are interested.'])
st.append(PageBreak())
# schedule
rows = []
start = dt.date(2026, 12, 20)
rows.append((start, '12:00 PM', 'YouTube', 18, 'Last Short not yet on YouTube'))
slots = ['11:30 AM', '4:30 PM', '8:30 PM']
for i in range(18):
    rows.append((start + dt.timedelta(days=i // 3), slots[i % 3], 'Instagram Reel', i + 1, ''))
rows.append((start + dt.timedelta(days=6), '7:00 PM', 'Instagram video', 0, 'Optional: the full episode as a normal video (not a Reel). Caption: first paragraph of the long-form description + hashtags'))
order = {'11:30 AM': 0, '12:00 PM': 1, '4:30 PM': 2, '7:00 PM': 3, '8:30 PM': 4}
rows.sort(key=lambda r: (r[0], order[r[1]]))
st.append(Paragraph('Day-by-day schedule', H))
cur = None; tab = []
def flush():
    if not tab: return
    t = Table([['', 'Time', 'Where', 'Video', 'Sheet p.']] + tab, colWidths=[0.35*inch, 0.85*inch, 1.15*inch, 3.85*inch, 0.6*inch])
    t.setStyle(TableStyle([('BACKGROUND', (0, 0), (-1, 0), colors.HexColor('#ede9fe')), ('GRID', (0, 0), (-1, -1), 0.5, colors.HexColor('#c4b5fd')), ('FONTSIZE', (0, 0), (-1, -1), 9.5), ('VALIGN', (0, 0), (-1, -1), 'MIDDLE')]))
    st.append(KeepTogether([Paragraph(cur.strftime('%A %B %-d'), H2), Paragraph('8:41 AM: automatic daily episode (nothing for you to do)', S), Spacer(1, 3), t]))
for d, tm, where, n, note in rows:
    if d != cur: flush(); tab.clear(); cur = d
    if n: name = metas[n]['file'].replace('.mp4', ''); vid = Paragraph(name + (f'<br/><font size=8 color="#6b7280">{note}</font>' if note else ''), S); pg = str(n + 1)
    else: vid = Paragraph('01 - The Week Everything Broke (Full Episode)<br/><font size=8 color="#6b7280">' + note + '</font>', S); pg = 'long'
    tab.append(['[   ]', tm, where, vid, pg])
flush()
st.append(Paragraph('After December 26', H2))
st += bl(['The daily task keeps posting one new episode at 8:41 AM.', 'When you want a Day 2 batch, ask for it and I\'ll make the videos plus a new schedule like this one.'])
SimpleDocTemplate(D + '/Posting schedule.pdf', pagesize=letter, leftMargin=0.7*inch, rightMargin=0.7*inch, topMargin=0.6*inch, bottomMargin=0.6*inch, title='Nobody Knows Why posting schedule').build(st)
print('ok')
