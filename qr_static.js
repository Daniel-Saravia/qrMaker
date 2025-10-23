const QRCode = require('qrcode');

const url = 'https://www.protouchpaintinganddrywall.com/';

(async () => {
  await QRCode.toFile('protouch-qr.png', url, {
    errorCorrectionLevel: 'H', // use high error correction for better reliability
    margin: 4,
    width: 512
  });
  console.log('✅ QR code generated: protouch-qr.png');
})();
