import CryptoJS from "crypto-js";

// Secure Card Encryption (AES-256)
export const encryptCardNumber = (cardNumber) => {
  return CryptoJS.AES.encrypt(cardNumber, process.env.ENCRYPTION_KEY).toString();
};

export const decryptCardNumber = (ciphertext) => {
  const bytes = CryptoJS.AES.decrypt(ciphertext, process.env.ENCRYPTION_KEY);
  return bytes.toString(CryptoJS.enc.Utf8);
};