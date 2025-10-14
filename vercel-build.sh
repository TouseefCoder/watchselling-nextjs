#!/bin/bash

# Detect Linux and install correct SWC
echo "🛠️ Running custom build setup for Vercel Linux..."
npm install @next/swc-linux-x64-gnu --force || npm install @next/swc-linux-x64-musl --force
npm run build
