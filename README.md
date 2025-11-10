# Nextcloud RTL Styler

A browser extension that applies RTL (Right-to-Left) text direction to paragraph elements on Nextcloud instances, improving readability for mixed Persian and English content.

## Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Build the Extension

1. Install dependencies:
   ```bash
   npm install
   ```

2. Build the extension:
   ```bash
   npm run build
   ```

   This will create a `dist` folder with all the necessary files for the browser extension.

### Install in Browser

#### Chrome/Edge/Brave

1. Open your browser and navigate to:
   - **Chrome**: `chrome://extensions/`
   - **Edge**: `edge://extensions/`
   - **Brave**: `brave://extensions/`

2. Enable **Developer mode** (toggle in the top-right corner)

3. Click **Load unpacked**

4. Select the `dist` folder from this project:
   ```
   /home/ali/Projects/apg-co/nextcloud-rtl/dist
   ```

5. The extension should now appear in your extensions list and be ready to use!

#### Firefox

1. Navigate to `about:debugging#/runtime/this-firefox`

2. Click **Load Temporary Add-on**

3. Navigate to the `dist` folder and select the `manifest.json` file

## Usage

1. Navigate to your Nextcloud instance at `https://nextcloud.apg-co.ir`

2. Click the extension icon in your browser toolbar

3. Toggle the RTL styling on/off using the switch

The extension will automatically apply RTL text direction to all paragraph elements on the page when enabled.

## Development

To run the extension in development mode:

```bash
npm run dev
```

## Project Structure

- `dist/` - Built extension files (created after running `npm run build`)
- `src/` - Source files
- `manifest.json` - Browser extension manifest
- `vite.config.ts` - Vite build configuration

## License

Private project
