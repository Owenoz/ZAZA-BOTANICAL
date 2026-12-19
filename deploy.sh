#!/bin/bash

# ZAZA Botanical - Easy Deployment Script

echo "🌿 ZAZA Botanical - Deployment Helper"
echo "======================================"
echo ""

# Check if vercel CLI is installed
if ! command -v vercel &> /dev/null
then
    echo "📦 Vercel CLI not found. Installing..."
    npm install -g vercel
    echo "✅ Vercel CLI installed!"
    echo ""
fi

# Navigate to project directory
cd "/home/owenoz123/Desktop/ZAZA BOTANICAL"

echo "🚀 Starting deployment to Vercel..."
echo ""
echo "Follow these steps:"
echo "1. Login to Vercel (opens in browser)"
echo "2. Set up and deploy? → YES"
echo "3. Which scope? → Select your account"
echo "4. Link to existing project? → NO"
echo "5. Project name? → zazabotanical (or your choice)"
echo "6. Directory? → Press ENTER"
echo "7. Override settings? → NO"
echo ""
echo "Press ENTER to continue..."
read

# Run vercel deployment
vercel

echo ""
echo "✅ Deployment complete!"
echo ""
echo "To deploy to production, run:"
echo "  vercel --prod"
echo ""
echo "🎉 Your website is now live!"
