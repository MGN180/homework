"use strict";
let cartCount = 0;
const status = document.querySelector("#cart-status");
document.querySelectorAll(".btn-cart").forEach((button) => button.addEventListener("click", () => {
  cartCount += 1;
  status.textContent = `Cart: ${cartCount} item${cartCount === 1 ? "" : "s"}`;
}));
