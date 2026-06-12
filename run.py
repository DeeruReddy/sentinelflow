from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer


PORT = 4173


class NoCacheHandler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()


if __name__ == "__main__":
    server = ThreadingHTTPServer(("127.0.0.1", PORT), NoCacheHandler)
    print(f"SentinelFlow is running at http://127.0.0.1:{PORT}/#dashboard")
    print("Press Ctrl+C to stop the site.")
    server.serve_forever()
