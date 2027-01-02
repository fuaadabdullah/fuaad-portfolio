#!/bin/bash

# Redis setup helper for chat cache and shared rate limits.
# The app reads REDIS_URL. Vercel KV REST variables are unused.

echo "Redis setup helper for portfolio cache and rate limits"
echo "====================================================="

if ! command -v vercel &> /dev/null; then
    echo "Vercel CLI not found. Install it, then set REDIS_URL in the project environment."
    echo "pnpm add -g vercel"
    exit 1
fi

if ! vercel whoami &> /dev/null; then
    echo "Not logged in to Vercel. Run: vercel login"
    exit 1
fi

echo "Checking REDIS_URL..."
if vercel env ls | grep -q "REDIS_URL"; then
    echo "REDIS_URL is set"
else
    echo "REDIS_URL not found. Add a Redis URL for Production and Preview, then redeploy."
    echo "If REDIS_URL is unset, the app uses in-memory cache and rate limits."
    exit 1
fi

echo "Done. Redeploy after changing REDIS_URL."
