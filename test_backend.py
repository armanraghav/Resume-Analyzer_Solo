#!/usr/bin/env python3
"""
Test script to verify backend connectivity and CORS configuration
"""
import requests
import json
import sys

def test_backend_health():
    """Test if backend is running and accessible"""
    try:
        response = requests.get("http://localhost:8000/docs", timeout=5)
        if response.status_code == 200:
            print("✅ Backend is running and accessible")
            return True
        else:
            print(f"❌ Backend responded with status code: {response.status_code}")
            return False
    except requests.exceptions.ConnectionError:
        print("❌ Cannot connect to backend. Is it running on port 8000?")
        return False
    except Exception as e:
        print(f"❌ Error testing backend: {e}")
        return False

def test_cors_preflight():
    """Test CORS preflight request"""
    try:
        headers = {
            'Origin': 'http://localhost:8081',
            'Access-Control-Request-Method': 'POST',
            'Access-Control-Request-Headers': 'Content-Type'
        }
        
        response = requests.options(
            "http://localhost:8000/analyze",
            headers=headers,
            timeout=5
        )
        
        cors_headers = response.headers.get('Access-Control-Allow-Origin')
        if cors_headers:
            print(f"✅ CORS headers present: {cors_headers}")
            return True
        else:
            print("❌ No CORS headers found in response")
            return False
            
    except Exception as e:
        print(f"❌ Error testing CORS: {e}")
        return False

def test_analyze_endpoint():
    """Test the analyze endpoint with sample data"""
    try:
        test_data = {
            "resume_text": "John Doe\nSoftware Engineer\n5 years experience in Python and React",
            "job_description_text": "We are looking for a Software Engineer with Python and React experience",
            "skills_list": ["Python", "React", "JavaScript"]
        }
        
        response = requests.post(
            "http://localhost:8000/analyze",
            json=test_data,
            headers={'Content-Type': 'application/json'},
            timeout=30
        )
        
        if response.status_code == 200:
            print("✅ Analyze endpoint working correctly")
            result = response.json()
            print(f"   Response keys: {list(result.keys())}")
            return True
        else:
            print(f"❌ Analyze endpoint failed with status: {response.status_code}")
            print(f"   Response: {response.text}")
            return False
            
    except Exception as e:
        print(f"❌ Error testing analyze endpoint: {e}")
        return False

def main():
    print("🔍 Testing Resume Analyzer Backend...")
    print("=" * 50)
    
    # Test 1: Backend health
    if not test_backend_health():
        print("\n💡 To start the backend, run: python start_backend.py")
        sys.exit(1)
    
    # Test 2: CORS configuration
    test_cors_preflight()
    
    # Test 3: Analyze endpoint
    test_analyze_endpoint()
    
    print("\n" + "=" * 50)
    print("🎉 Backend tests completed!")
    print("\nIf all tests pass but browser still has issues:")
    print("1. Clear browser cache (Ctrl+Shift+Delete)")
    print("2. Try incognito/private mode")
    print("3. Disable browser extensions")
    print("4. Try a different browser")

if __name__ == "__main__":
    main()
