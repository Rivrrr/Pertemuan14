
// app.js (Versi AFTER - sudah di-refactor sesuai standarisasi coding)

const MIN_DISCOUNT_AMOUNT = 100000;
const DISCOUNT_RATE = 0.1;

/**
 * Menghitung total harga berdasarkan jumlah item dan harga satuan.
 * @param {number} quantity - Jumlah item (> 0)
 * @param {number} unitPrice - Harga satuan item
 * @returns {number} Total harga, atau 0 jika quantity tidak valid
 */
function calculateTotalPrice(quantity, unitPrice) {
  if (quantity <= 0) {
    return 0;
  }
  return quantity * unitPrice;
}

/**
 * Memvalidasi kredensial login pengguna.
 * @param {string} username - Nama pengguna
 * @param {string} password - Kata sandi pengguna
 * @returns {boolean} True jika kredensial valid, false jika tidak
 */
function authenticateUser(username, password) {
  if (!username || !password) {
    return false;
  }
  const adminPassword = process.env.ADMIN_PASSWORD;
  if (!adminPassword) {
    return false;
  }
  return username === "admin" && password === adminPassword;
}

/**
 * Menerapkan diskon jika total belanja melebihi batas minimum.
 * @param {number} amount - Total harga sebelum diskon
 * @returns {number} Total harga setelah diskon (jika memenuhi syarat)
 */
function applyDiscount(amount) {
  if (amount > MIN_DISCOUNT_AMOUNT) {
    const discountAmount = amount * DISCOUNT_RATE;
    return amount - discountAmount;
  }
  return amount;
}

module.exports = {
  calculateTotalPrice,
  authenticateUser,
  applyDiscount,
};
