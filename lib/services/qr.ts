import QRCode from "qrcode";

export async function createVendorPassQr(payload: {
  vendorId: string;
  licenseNumber: string;
  expiryDate?: Date | null;
}) {
  const value = JSON.stringify({
    type: "street-vendor-pass",
    vendorId: payload.vendorId,
    licenseNumber: payload.licenseNumber,
    expiryDate: payload.expiryDate?.toISOString() ?? null
  });

  return QRCode.toDataURL(value, {
    errorCorrectionLevel: "M",
    margin: 1,
    width: 320
  });
}
