// app.js (Versi BEFORE - sengaja dibuat bermasalah untuk direfactor)

// Fungsi 1: nama buruk, tanpa JSDoc, struktur bertele-tele
function p(a, b) {
  if (a > 0) {
    return a * b;
  } else {
    return 0;
  }
}

// Fungsi 2: hardcoded credential, nama variabel 1 huruf, tanpa validasi
function login(u, pw) {
  const SECRET = "admin123";
  if (u == "admin" && pw == SECRET) {
    return true;
  } else {
    return false;
  }
}

// Fungsi 3: duplikasi logika, magic number, tanpa dokumentasi
function d(x) {
  if (x > 100000) {
    var r = x * 0.1;
    return x - r;
  } else {
    return x;
  }
}

module.exports = { p, login, d };