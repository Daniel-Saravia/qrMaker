# Static QR Code Generator (Node.js Version)

This simple Node.js script creates a **static (non-dynamic)** QR code for your website:  
**https://www.protouchpaintinganddrywall.com/**

---

## 🧰 Requirements

- [Node.js 18+](https://nodejs.org/)
- [VS Code](https://code.visualstudio.com/)

---

## ⚙️ Setup Instructions

### 1. Create a new folder
Open your terminal and create a new project folder:

```bash
mkdir qr-protouch-node
cd qr-protouch-node
```

Then open it in **VS Code**:

```bash
code .
```

### 2. Initialize Node.js project

Inside the VS Code terminal:

```bash
npm init -y
```

This creates a `package.json` file.

### 3. Install the QR library

```bash
npm i qrcode
```

### 4. Create the script file

In VS Code, create a new file named **`qr_static.js`** and paste this code:

```js
const QRCode = require('qrcode');

const url = 'https://www.protouchpaintinganddrywall.com/';

(async () => {
  await QRCode.toFile('protouch-qr.png', url, {
    errorCorrectionLevel: 'H', // better scanning reliability
    margin: 4,
    width: 512                // ~512x512 px image
  });
  console.log('✅ QR code generated: protouch-qr.png');
})();
```

### 5. Run the program

```bash
node qr_static.js
```

You should see:

```
✅ QR code generated: protouch-qr.png
```

A file named `protouch-qr.png` will appear in your folder.

---

## 🖨️ Print / Branding Tips

- **Use PNG** for digital sharing (email, web, etc.).  
- **Convert to SVG** if you want infinite sharpness for printing (use `QRCode.toString()` with `'svg'` option).  
- **Keep a quiet border** around the code — don’t crop to the edge.  
- **Use dark-on-light contrast** for easy scanning.

---

## ✅ Example Output

After running, your folder should look like this:

```
qr-protouch-node/
├── node_modules/
├── package.json
├── package-lock.json
├── qr_static.js
└── protouch-qr.png
```

---

**Author:** Daniel Saravia  
**Project:** Pro Touch Painting & Drywall QR Generator  
**Created:** 2025-10-23
