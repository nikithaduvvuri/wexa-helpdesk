#!/usr/bin/env bash
set -euo pipefail

if [[ $# -lt 2 ]]; then
  echo "Usage: $0 <github-username> <repo-name>"
  echo "Example: $0 nikithaduvvuri wexa-helpdesk"
  exit 1
fi

USER="$1"
REPO="$2"

if [ ! -d .git ]; then
  git init
fi

git branch -M main || true
git add .
git commit -m "Smart Helpdesk initial commit" || true
git remote remove origin 2>/dev/null || true
git remote add origin "https://github.com/${USER}/${REPO}.git"
git push -u origin main
echo "✅ Pushed to https://github.com/${USER}/${REPO}"
