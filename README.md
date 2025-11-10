# Nextcloud RTL Styler

A browser extension that automatically detects Persian (Farsi) text in paragraph elements on Nextcloud instances and applies Right-to-Left (RTL) text direction for improved readability. Perfect for mixed Persian and English content.

## 🎯 Project Concept

When working with Nextcloud instances that contain mixed Persian and English text, paragraphs with Persian content need RTL direction for proper reading. This extension:

- **Automatically detects** Persian characters in paragraph elements
- **Applies RTL styling** only to paragraphs containing Persian text
- **Works in real-time** with dynamic content using MutationObserver
- **Supports all frames** including nested iframes and Nextcloud apps
- **Lightweight and fast** - only processes elements that need RTL

## 📥 Download & Installation

### Quick Install (Recommended)

**No building required!** Just download and install the pre-built extension.

#### Step 1: Download the Extension

Download the latest release:

- **Download**: `nextcloud-rtl-styler-v1.0.0.zip` (or latest version from releases)

#### Step 2: Extract the ZIP File

1. Locate the downloaded `nextcloud-rtl-styler-v1.0.0.zip` file
2. Right-click and select **Extract All** (Windows) or double-click to extract (Mac/Linux)
3. You should see a `dist` folder after extraction

#### Step 3: Install in Your Browser

##### For Chrome/Edge/Brave:

1. Open your browser and navigate to:

   - **Chrome**: `chrome://extensions/`
   - **Edge**: `edge://extensions/`
   - **Brave**: `brave://extensions/`

2. Enable **Developer mode** (toggle switch in the top-right corner)

3. Click **Load unpacked** button

4. Navigate to and select the **`dist` folder** (the one you extracted from the ZIP)

5. The extension should now appear in your extensions list! ✅

##### For Firefox:

1. Navigate to `about:debugging#/runtime/this-firefox`

2. Click **Load Temporary Add-on**

3. Navigate to the `dist` folder and select the `manifest.json` file

## 🚀 Usage

1. Navigate to your Nextcloud instance

2. Click the **Nextcloud RTL Styler** extension icon in your browser toolbar

3. Toggle the switch to **Enable** RTL styling

4. The extension will automatically:
   - Detect paragraphs containing Persian text
   - Apply RTL direction and right alignment
   - Continue monitoring for new content dynamically

### Example

Before:

```html
<p>سلام extension کار میکنه آیا</p>
```

After (automatically):

```html
<p style="direction: rtl; text-align: right;">سلام extension کار میکنه آیا</p>
```

## ⚙️ Configuration

The extension works on Nextcloud instances. To configure a specific domain, edit `manifest.json` before building (see Development section).

## 🛠️ Development

If you want to modify or build the extension yourself:

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Build Steps

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Build the extension:**

   ```bash
   npm run build
   ```

   This creates a `dist` folder with all necessary files.

3. **Package for distribution:**

   ```bash
   ./package.sh
   ```

   Or manually:

   ```bash
   cd dist && zip -r ../nextcloud-rtl-styler-v1.0.0.zip .
   ```

### Development Mode

To test changes during development:

```bash
npm run dev
```

## 📁 Project Structure

```
nextcloud-rtl-styler/
├── dist/              # Built extension (ready to install)
├── components/        # React components
├── App.tsx           # Main application component
├── index.tsx         # Entry point
├── manifest.json     # Extension manifest
├── vite.config.ts    # Build configuration
└── package.json      # Dependencies
```

## 🔧 Technical Details

- **Manifest Version**: 3
- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Detection**: Persian Unicode ranges (U+0600-U+06FF, U+0750-U+077F, U+08A0-U+08FF)
- **Observer**: MutationObserver for dynamic content

## 📝 License

Private project

## 🤝 Support

For issues or questions, please check the project repository or contact the maintainer.
