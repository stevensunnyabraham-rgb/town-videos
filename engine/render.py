import sys, os, base64, json, subprocess, threading, http.server, functools, time
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.abspath(__file__))
H = functools.partial(http.server.SimpleHTTPRequestHandler, directory=ROOT)
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
import random
PORT=random.randint(20000,40000)
srv = http.server.ThreadingHTTPServer(('127.0.0.1', PORT), functools.partial(Q, directory=ROOT))
threading.Thread(target=srv.serve_forever, daemon=True).start()

mode = sys.argv[1]  # stills f1,f2,... | shots
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
    pg = b.new_page(viewport={'width': 1080, 'height': 1920})
    pg.on('console', lambda m: print('console:', m.text))
    pg.on('pageerror', lambda e: print('pageerror:', e))
    pg.goto(f'http://127.0.0.1:{PORT}/index.html')
    pg.wait_for_function('window.READY === true', timeout=60000)
    shots = pg.evaluate('window.SHOTS_INFO')
    if mode == 'stills':
        os.makedirs('stills', exist_ok=True)
        for f in [int(x) for x in sys.argv[2].split(',')]:
            d = pg.evaluate(f'window.renderFrame({f})')
            open(f'stills/f{f:04d}.jpg', 'wb').write(base64.b64decode(d.split(',')[1]))
        print(json.dumps(shots))
    else:
        os.makedirs('scenes', exist_ok=True)
        only = set(int(x) for x in sys.argv[2].split(',')) if len(sys.argv) > 2 else None
        for i, s in enumerate(shots):
            if only is not None and i not in only: continue
            tmp, out = f'scenes/tmp_{i:02d}.mp4', f'scenes/s{i:02d}.mp4'
            ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-',
                                   '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', '30', tmp], stdin=subprocess.PIPE)
            t0 = time.time()
            for f in range(s['f0'], s['f1']):
                d = pg.evaluate(f'window.renderFrame({f})')
                ff.stdin.write(base64.b64decode(d.split(',')[1]))
            ff.stdin.close()
            if ff.wait() == 0: os.replace(tmp, out)
            print(i, s['name'], s['f1'] - s['f0'], 'frames', round(time.time() - t0, 1), 's', flush=True)
    b.close()
