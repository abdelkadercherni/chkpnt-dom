document.addEventListener("DOMContentLoaded", () => {
  const cartItems = document.querySelectorAll(".cart-item");
  const totalPriceEl = document.getElementById("total-price");

  // ========================
  // UPDATE TOTAL PRICE
  // ========================
  function updateTotal() {
    let total = 0;

    document.querySelectorAll(".cart-item").forEach((item) => {
      const qty = parseInt(item.querySelector(".item-qty").textContent);
      const price = parseFloat(item.querySelector(".item-price").dataset.price);
      total += qty * price;
    });

    totalPriceEl.textContent = total.toFixed(2) + " $";
  }

  // ========================
  // CART ITEM EVENTS
  // ========================
  cartItems.forEach((item) => {
    const plusBtn = item.querySelector(".btn-plus");
    const minusBtn = item.querySelector(".btn-minus");
    const deleteBtn = item.querySelector(".btn-delete");
    const likeBtn = item.querySelector(".btn-like");
    const qtyEl = item.querySelector(".item-qty");

    // Increase quantity
    plusBtn.addEventListener("click", () => {
      qtyEl.textContent = parseInt(qtyEl.textContent) + 1;
      updateTotal();
    });

    // ➖ Decrease quantity (minimum 1)
    minusBtn.addEventListener("click", () => {
      if (parseInt(qtyEl.textContent) > 1) {
        qtyEl.textContent = parseInt(qtyEl.textContent) - 1;
        updateTotal();
      }
    });

    // ❌ Delete item
    deleteBtn.addEventListener("click", () => {
      item.classList.add("remove");
      setTimeout(() => {
        item.remove();
        updateTotal();
      }, 300); // smooth UX
    });

    
    likeBtn.addEventListener("click", () => {
      likeBtn.classList.toggle("liked");
    });
  });

  // Initial calculation
  updateTotal();
});
