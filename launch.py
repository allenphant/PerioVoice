"""Serve this extracted build on loopback only. No pip packages required."""
import functools
import http.server
import pathlib
import webbrowser

root = pathlib.Path(__file__).resolve().parent / "dist"
if not (root / "index.html").exists():
    raise SystemExit("Extract the entire archive before running launch.py")
class Local(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        if self.headers.get("Host") not in {"127.0.0.1:37641", "localhost:37641"}:
            self.send_error(403)
            return
        super().do_GET()

    def list_directory(self, path):
        self.send_error(404)

with http.server.ThreadingHTTPServer(("127.0.0.1", 37641), functools.partial(Local, directory=str(root))) as app:
    url = "http://127.0.0.1:37641/"
    print("PerioVoice  " + url + "   Ctrl+C to stop", flush=True)
    if __name__ == "__main__":
        import sys
        if "--no-browser" not in sys.argv:
            webbrowser.open(url)
        try:
            app.serve_forever()
        except KeyboardInterrupt:
            pass
