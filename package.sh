#!/bin/bash
# Package the extension for distribution

set -e

echo "Building extension..."
npm run build

echo "Creating distribution package..."
cd dist
zip -r ../nextcloud-rtl-styler-v$(node -p "require('../package.json').version").zip . -x "*.map"
cd ..

echo "✅ Package created: nextcloud-rtl-styler-v$(node -p "require('./package.json').version").zip"
echo "📦 You can now share this zip file with others!"

