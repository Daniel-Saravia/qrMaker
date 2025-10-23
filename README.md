# Pro Touch Painting & Drywall — Static QR Code Generator

This simple Node.js script generates a **static (non-dynamic)** QR code for the official website:  
👉 **https://www.protouchpaintinganddrywall.com/**

The generated QR code (`protouch-qr.png`) can be printed on business cards, flyers, or vehicles — and it will always point directly to the website (no tracking or redirects).

---

## 🚀 How to Run

### 1. Install Node.js
Download and install from [nodejs.org](https://nodejs.org/).

### 2. Clone or download this project
```bash
git clone https://github.com/yourusername/qr-protouch-node.git
cd qr-protouch-node
```

### 3. Install dependencies
```bash
npm install
```

### 4. Generate the QR code
```bash
node qr_static.js
```

After running, you’ll see:
```
✅ QR code generated: protouch-qr.png
```

---

## 📁 Project Structure
```
qr-protouch-node/
├── node_modules/
├── package.json
├── qr_static.js
└── protouch-qr.png
```

---

## 🖨️ Notes
- **Static QR** means it never expires or changes — it directly encodes the full URL.
- Use **high contrast** (dark code on light background) for best scanning.
- For print, use `width: 512` or larger in the script for crisp detail.

---

**Created by:** Daniel Saravia  
**Date:** October 23, 2025  
**License:** MIT
