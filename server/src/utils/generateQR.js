import QRCode from 'qrcode';
import crypto from 'crypto';

export const generateTicketQR = async (registrationId, eventId, userId) => {
  // Generate a secure cryptographic verification token
  const token = crypto
    .createHmac('sha256', process.env.JWT_SECRET || 'bmsce_campusnexa_secret')
    .update(`${registrationId}:${eventId}:${userId}:${Date.now()}`)
    .digest('hex');

  // Payload encoded in the QR for scanning
  const qrPayload = JSON.stringify({
    regId: registrationId,
    eventId: eventId,
    token: token.substring(0, 32),
  });

  const qrDataUrl = await QRCode.toDataURL(qrPayload, {
    errorCorrectionLevel: 'H',
    width: 320,
    margin: 2,
    color: {
      dark: '#1e1b4b',
      light: '#ffffff',
    },
  });

  return { token: token.substring(0, 32), qrDataUrl };
};
