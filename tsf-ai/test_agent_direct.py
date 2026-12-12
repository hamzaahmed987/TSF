#!/usr/bin/env python3
"""Test agent directly without server."""
import sys
import asyncio
sys.path.insert(0, 'C:/Users/Supreme_Traders/Desktop/sir najam project/TSF/tsf-ai')

async def test_agent():
    from src.agents import TSFSupportAgent

    agent = TSFSupportAgent()
    
    print("=" * 60)
    print("DIRECT AGENT TEST")
    print("=" * 60)
    
    # Test 1: Hello
    print("\n1. Hello:")
    result = await agent.run("Hello", user_id="test-user")
    print(result["response"][:150])
    
    # Test 2: Programmes
    print("\n2. Programmes:")
    result = await agent.run("What programmes do you offer?", user_id="test-user")
    resp = result["response"]
    print(resp[:300])
    print("Has dastarkhwan:", "dastarkhwan" in resp.lower())
    print("Has ration:", "ration" in resp.lower())
    print("Has taleem:", "taleem" in resp.lower())
    print("Has hunar:", "hunar" in resp.lower())
    
    # Test 3: Shahid Afridi (should be blocked)
    print("\n3. Shahid Afridi (should be blocked):")
    result = await agent.run("Tell me about Shahid Afridi", user_id="test-user")
    resp = result["response"]
    print(resp[:200])
    print("Refusal:", result.get("metadata", {}).get("refusal", "none"))
    
    # Test 4: Zakat
    print("\n4. Zakat:")
    result = await agent.run("How do I calculate Zakat?", user_id="test-user")
    resp = result["response"]
    print(resp[:200])
    
    # Test 5: Donation
    print("\n5. Donation:")
    result = await agent.run("How do I donate?", user_id="test-user")
    resp = result["response"]
    print(resp[:200])
    
    print("\n" + "=" * 60)
    print("TEST COMPLETE")
    print("=" * 60)

asyncio.run(test_agent())
