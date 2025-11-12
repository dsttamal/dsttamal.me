#!/usr/bin/env python3
"""
Simple HTTP Server for Portfolio Development
Run this script to start a local development server
"""

import http.server
import socketserver
import webbrowser
import os
import sys
from pathlib import Path

# Configuration
PORT = 3000
HOST = '0.0.0.0'

class PortfolioHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    """Custom handler for serving the portfolio with proper MIME types"""
    
    def end_headers(self):
        # Add CORS headers for development
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        
        # Add security headers
        self.send_header('X-Content-Type-Options', 'nosniff')
        self.send_header('X-Frame-Options', 'DENY')
        self.send_header('X-XSS-Protection', '1; mode=block')
        
        super().end_headers()
    
    def do_GET(self):
        # Handle service worker requests
        if self.path == '/sw.js':
            self.send_response(200)
            self.send_header('Content-type', 'application/javascript')
            self.send_header('Service-Worker-Allowed', '/')
            self.end_headers()
            with open('sw.js', 'rb') as f:
                self.wfile.write(f.read())
            return
        
        # Handle manifest requests
        if self.path == '/manifest.json':
            self.send_response(200)
            self.send_header('Content-type', 'application/manifest+json')
            self.end_headers()
            with open('manifest.json', 'rb') as f:
                self.wfile.write(f.read())
            return
        
        # Default handling
        super().do_GET()
    
    def log_message(self, format, *args):
        """Custom log format"""
        print(f"[{self.log_date_time_string()}] {format % args}")

def main():
    # Change to the directory containing this script
    script_dir = Path(__file__).parent
    os.chdir(script_dir)
    
    print("🚀 Starting Portfolio Development Server...")
    print(f"📂 Serving directory: {os.getcwd()}")
    print(f"🌐 Server URL: http://{HOST}:{PORT}")
    print("🔧 Features enabled:")
    print("   ✅ CORS headers for development")
    print("   ✅ Service Worker support")
    print("   ✅ PWA manifest serving")
    print("   ✅ Security headers")
    print("\n📋 Available pages:")
    print(f"   🏠 Homepage: http://{HOST}:{PORT}/")
    print(f"   📱 Offline page: http://{HOST}:{PORT}/offline.html")
    print(f"   📄 Manifest: http://{HOST}:{PORT}/manifest.json")
    print("\n⚠️  Note: For production deployment, use a proper web server like Nginx or Apache")
    print("\n🛑 Press Ctrl+C to stop the server\n")
    
    try:
        with socketserver.TCPServer((HOST, PORT), PortfolioHTTPRequestHandler) as httpd:
            print(f"✅ Server started successfully on port {PORT}")
            
            # Auto-open browser
            try:
                webbrowser.open(f'http://{HOST}:{PORT}')
                print("🌐 Opened browser automatically")
            except Exception as e:
                print(f"⚠️  Could not auto-open browser: {e}")
                print(f"   Please manually visit: http://{HOST}:{PORT}")
            
            print("🔄 Watching for requests...\n")
            httpd.serve_forever()
            
    except PermissionError:
        print(f"❌ Error: Permission denied to bind to port {PORT}")
        print(f"   Try using a different port (above 1024) or run as administrator")
        sys.exit(1)
    except OSError as e:
        if "Address already in use" in str(e):
            print(f"❌ Error: Port {PORT} is already in use")
            print(f"   Try using a different port or stop the process using port {PORT}")
            sys.exit(1)
        else:
            print(f"❌ Error: {e}")
            sys.exit(1)
    except KeyboardInterrupt:
        print("\n\n🛑 Server stopped by user")
        print("👋 Thanks for using the Portfolio Development Server!")
        sys.exit(0)

if __name__ == "__main__":
    main()
