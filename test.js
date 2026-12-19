
// test.js
const assert = require("assert");
const {
  calculateTotalPrice,
  authenticateUser,
  applyDiscount,
} = require("./app");

// Test calculateTotalPrice
assert.strictEqual(calculateTotalPrice(5, 10000), 50000);
assert.strictEqual(calculateTotalPrice(-1, 10000), 0);

// Test authenticateUser
process.env.ADMIN_PASSWORD = "test-password";
assert.strictEqual(authenticateUser("admin", "test-password"), true);
assert.strictEqual(authenticateUser("admin", "wrong-password"), false);

// Test applyDiscount
assert.strictEqual(applyDiscount(200000), 180000);
assert.strictEqual(applyDiscount(50000), 50000);

console.log("All tests passed!");
