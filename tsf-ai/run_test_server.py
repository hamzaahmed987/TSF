#!/usr/bin/env python3
"""Run server and test in single process."""
import asyncio
import json
import urllib.request
import threading
import time
from uvicorn import Config, Server

# Start server in background thread
async def start_server():
    from src.main import app
    config = Config(app, host="127.0.0.1", port=8080, log_level="info")
    server = Server(config)
    await server.serve()

server_thread = threading.Thread(target=lambda: asyncio.run(start_server()), daemon=True)
server_thread.start()
time.sleep(3)

# Test the server
BASE = "http://127.0.0.1:8080"

def post(message):
    data = json.dumps({"message": message}).encode()
    req = urllib.request.Request(f"{BASE}/api/chat/simple", data=data, headers={"Content-Type": "application/json"}, method="POST")
    resp = urllib.request.urlopen(req, timeout=10)
    return json.loads(resp.read().decode())

print("=" * 60)
print("FRESH SERVER TEST")
print("=" * 60)

print("\n1. Hello:")
result = post("Hello")
print(result["response"][:150])

print("\n2. Programmes:")
result = post("What programmes do you offer?")
resp = result["response"]
print(resp[:300])
print("Has dastarkhwan:", "dastarkhwan" in resp.lower())
print("Has ration:", "ration" in resp.lower())
print("Has taleem:", "taleem" in resp.lower())
print("Has hunar:", "hunar" in resp.lower())

print("\n3. Shahid Afridi (should be blocked):")
result = post("Tell me about Shahid Afridi")
resp = result["response"]
print(resp[:200])

print("\n4. Zakat:")
result = post("How do I calculate Zakat?")
resp = result["response"]
print(resp[:200])

print("\n5. Donation:")
result = post("How do I donate?")
resp = result["response"]
print(resp[:200])

print("\n" + "=" * 60)
print("TEST COMPLETE")
print("=" * 60)
