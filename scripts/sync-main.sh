#!/bin/bash

# Save current branch
current_branch=$(git branch --show-current)

# Checkout main branch
echo "Checking out main..."
git checkout main || { echo "Failed to checkout main"; exit 1; }

# Pull latest changes from origin/main
echo "Pulling latest changes from origin/main..."
git pull origin main || { echo "Failed to pull from main"; exit 1; }

# Checkout back to previous branch
echo "Switching back to $current_branch..."
git checkout "$current_branch" || { echo "Failed to checkout $current_branch"; exit 1; }

echo "Git update on main completed successfully!"
