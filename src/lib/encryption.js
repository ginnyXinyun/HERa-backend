import CryptoJS from "crypto-js";

export function encryptMessage(msg, key) {
  return CryptoJS.AES.encrypt(msg, key).toString();
}

export function decryptMessage(cipher, key) {
  try {
    const bytes = CryptoJS.AES.decrypt(cipher, key);
    return bytes.toString(CryptoJS.enc.Utf8);
  } catch {
    return null;
  }
}
