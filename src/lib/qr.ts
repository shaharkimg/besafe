import QRCode from 'qrcode';
/** Inline SVG QR code for a printed sheet, pointing back to its page. */
export const qrSvg = (url: string) =>
  QRCode.toString(url, { type: 'svg', margin: 0, errorCorrectionLevel: 'M', color: { dark: '#071422', light: '#ffffff' } });
