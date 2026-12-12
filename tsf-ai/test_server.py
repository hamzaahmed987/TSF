#!/usr/bin/env python3
import os
import urllib.request
import json

# API key must be set via environment variable or .env file
OPENROUTER_API_KEY = os.getenv("OPENROUTER_API_KEY", "")

BASE = "http://127.0.0.1:8000"

def post(message):
    data = json.dumps({"message": message}).encode()
    req = urllib.request.Request(f"{BASE}/api/chat/simple", data=data, headers={"Content-Type": "application/json"}, method="POST")
    resp = urllib.request.urlopen(req, timeout=10)
    return json.loads(resp.read().decode())

# Test 1: Hello
print("=" * 60)
print("TEST 1: Hello")
print("=" * 60)
result = post("hello")
print(result["response"])

# Test 2: What is TSF
print("\n" + "=" * 60)
print("TEST 2: What is TSF")
print("=" * 60)
result = post("what is this trust")
print(result["response"])

# Test 3: Programmes
print("\n" + "=" * 60)
print("TEST 3: Programmes")
print("=" * 60)
result = post("what programmes do you offer")
print(result["response"])

# Test 4: Off-topic - Sahara (should be blocked)
print("\n" + "=" * 60)
print("TEST 4: Off-topic Sahara")
print("=" * 60)
result = post("tell me about Sahara Foundation")
print(result["response"])

# Test 5: Zakat
print("\n" + "=" * 60)
print("TEST 5: Zakat")
print("=" * 60)
result = post("how do i calculate zakat")
print(result["response"])