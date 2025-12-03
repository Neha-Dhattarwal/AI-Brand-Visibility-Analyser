#!/bin/bash

# Script to push AI Brand Visibility Analyzer to GitHub

echo "🚀 Pushing to GitHub..."
echo ""

# Check if we're in a git repository
if [ ! -d ".git" ]; then
    echo "❌ Not a git repository. Initializing..."
    git init
fi

# Add remote if it doesn't exist
if ! git remote | grep -q origin; then
    echo "📡 Adding remote repository..."
    git remote add origin https://github.com/Neha-Dhattarwal/AI-Brand-Visibility-Analyser.git
else
    echo "✅ Remote already configured"
fi

# Check for uncommitted changes
if [ -n "$(git status --porcelain)" ]; then
    echo "📝 Staging changes..."
    git add .
    echo "💾 Committing changes..."
    git commit -m "Update: AI Brand Visibility Analyzer with GitHub-style UI and 3D animated background"
else
    echo "✅ No changes to commit"
fi

# Set branch to main
git branch -M main

echo ""
echo "🔐 Attempting to push to GitHub..."
echo "📌 If authentication is required, you can:"
echo "   1. Use GitHub Desktop (easiest)"
echo "   2. Create a Personal Access Token at: https://github.com/settings/tokens"
echo "   3. Use it as password when prompted"
echo ""

# Try to push
git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Successfully pushed to GitHub!"
    echo "🌐 View your repository at: https://github.com/Neha-Dhattarwal/AI-Brand-Visibility-Analyser"
else
    echo ""
    echo "⚠️  Push failed. Please authenticate using one of these methods:"
    echo ""
    echo "Method 1: GitHub Desktop"
    echo "   1. Open GitHub Desktop"
    echo "   2. File > Add Local Repository"
    echo "   3. Select this folder"
    echo "   4. Click 'Publish repository'"
    echo ""
    echo "Method 2: Personal Access Token"
    echo "   1. Go to: https://github.com/settings/tokens"
    echo "   2. Generate new token (classic)"
    echo "   3. Select 'repo' scope"
    echo "   4. Copy the token"
    echo "   5. Run: git push -u origin main"
    echo "   6. Username: your GitHub username"
    echo "   7. Password: paste the token"
    echo ""
    echo "Method 3: SSH Key"
    echo "   1. Generate SSH key: ssh-keygen -t ed25519 -C 'your_email@example.com'"
    echo "   2. Add to GitHub: https://github.com/settings/keys"
    echo "   3. Run: git remote set-url origin git@github.com:Neha-Dhattarwal/AI-Brand-Visibility-Analyser.git"
    echo "   4. Run: git push -u origin main"
fi

