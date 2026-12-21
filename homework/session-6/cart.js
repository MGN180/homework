"use strict";
const MASTER_CATALOG = Object.freeze([
  Object.freeze({ id: 101, title: "Studio Headphones", price: 250, inStock: true }),
  Object.freeze({ id: 102, title: "Mechanical Keyboard", price: 140, inStock: true }),
  Object.freeze({ id: 103, title: "USB-C Charging Hub", price: 50, inStock: true }),
  Object.freeze({ id: 104, title: "Wireless Gaming Mouse", price: 80, inStock: false }),
]);
const cart = [];
for (const product of MASTER_CATALOG) {
  if (product.id === 101) cart.push({ ...product, quantity: 2 });
  else if (product.id === 103) cart.push({ ...product, quantity: 1 });
}
let subtotal = 0;
for (const item of cart) subtotal += item.price * item.quantity;
const couponCode = "SAVE10";
const isVipMember = true;
const discountAmount = couponCode === "SAVE10" ? subtotal * 0.1 : couponCode === "VIP20" && isVipMember ? subtotal * 0.2 : 0;
const shippingFee = isVipMember ? 0 : 15;
const finalTotal = subtotal - discountAmount + shippingFee;
console.log("=== CHECKOUT RECEIPT ===", `\nSubtotal: $${subtotal.toFixed(2)}`, `\nDiscount: -$${discountAmount.toFixed(2)}`, `\nShipping: $${shippingFee.toFixed(2)}`, `\nFinal total: $${finalTotal.toFixed(2)}`);
const checks = [MASTER_CATALOG[0].price === 250, subtotal === 550, discountAmount === 55 && shippingFee === 0 && finalTotal === 495];
checks.forEach((passed, index) => console.log(passed ? `✅ Test ${index + 1} passed` : `❌ Test ${index + 1} failed`));
if (checks.some((passed) => !passed)) process.exitCode = 1;
