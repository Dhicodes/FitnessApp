#!/bin/bash

# 🧪 Quick API Key Test Script
# This script tests if your Gemini API key is working

echo "🔍 Testing Gemini API Key..."
echo ""

API_KEY="AIzaSyCN36g1nZ_ymnj8YWcKb-ZRhFCiY6KzGlk"
API_URL="https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent"

echo "🔑 Using API Key: ${API_KEY:0:10}..."
echo "🌐 Testing endpoint: $API_URL"
echo ""

response=$(curl -s -w "\n%{http_code}" -X POST \
  "${API_URL}?key=${API_KEY}" \
  -H "Content-Type: application/json" \
  -d '{
    "contents": [{
      "parts": [{
        "text": "Say hello in one word"
      }]
    }]
  }')

http_code=$(echo "$response" | tail -n1)
body=$(echo "$response" | sed '$d')

echo "📊 HTTP Status Code: $http_code"
echo ""

if [ "$http_code" == "200" ]; then
  echo "✅ SUCCESS! Your API key is working!"
  echo ""
  echo "📝 Response:"
  echo "$body" | python3 -m json.tool 2>/dev/null || echo "$body"
  echo ""
  echo "🎉 You're all set! Your app should work now."
else
  echo "❌ FAILED! There's an issue with your API key."
  echo ""
  echo "📝 Error Response:"
  echo "$body" | python3 -m json.tool 2>/dev/null || echo "$body"
  echo ""
  echo "🔧 Troubleshooting:"
  
  case $http_code in
    404)
      echo "  → 404: API endpoint not found"
      echo "  → The model name or URL might be incorrect"
      ;;
    401|403)
      echo "  → $http_code: Authentication failed"
      echo "  → Your API key might be invalid or doesn't have permissions"
      echo "  → Get a new key at: https://makersuite.google.com/app/apikey"
      ;;
    429)
      echo "  → 429: Rate limit exceeded"
      echo "  → Wait a minute and try again"
      ;;
    *)
      echo "  → Unknown error code: $http_code"
      echo "  → Check the error response above"
      ;;
  esac
fi

echo ""
echo "📚 For more help, see: API_FIX_SUMMARY.md"

