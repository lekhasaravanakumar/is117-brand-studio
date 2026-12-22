"use strict";

(() => {
  const form = document.querySelector("#product-form");
  if (!form) return;

  const sizeError = document.querySelector("#size-error");
  const bagCount = document.querySelector("#bag-count");
  const bagStatus = document.querySelector("#bag-status");
  const bagItems = document.querySelector("#bag-items");
  const clearBag = document.querySelector("#clear-bag");
  const quantityInput = document.querySelector("#quantity");
  const checkoutItems = document.querySelector("#checkout-items");
  const checkoutTotal = document.querySelector("#checkout-total");
  const placeOrder = document.querySelector("#place-order");
  const orderStatus = document.querySelector("#order-status");
  const historyList = document.querySelector("#order-history-list");
  const historyEmpty = document.querySelector("#history-empty");
  const sizes = ["S", "M", "L", "XL"];
  const price = 28;
  const bag = [];

  const money = (amount) => `$${amount.toFixed(2)}`;

  const getHistory = () => {
    try {
      const saved = JSON.parse(
        localStorage.getItem("midnight-arcade-demo-orders") || "[]",
      );
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  };

  const renderHistory = () => {
    const history = getHistory();
    historyList.replaceChildren();
    historyEmpty.hidden = history.length > 0;
    history.forEach((order) => {
      const item = document.createElement("li");
      item.textContent = `${order.reference} - ${order.quantity} shirt(s) - ${money(order.total)}`;
      historyList.append(item);
    });
  };

  const renderBag = () => {
    const quantity = bag.reduce((sum, item) => sum + item.quantity, 0);
    const total = quantity * price;
    bagCount.textContent = String(quantity);
    clearBag.disabled = bag.length === 0;
    placeOrder.disabled = bag.length === 0;
    bagItems.replaceChildren();
    bag.forEach((entry) => {
      const item = document.createElement("li");
      item.textContent = `White T-shirt · Size ${entry.size} · Quantity ${entry.quantity}`;
      bagItems.append(item);
    });
    checkoutItems.textContent = quantity
      ? `${quantity} white T-shirt(s) · $${price.toFixed(2)} each`
      : "Your bag is empty.";
    checkoutTotal.textContent = money(total);
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const selected = form.querySelector('input[name="size"]:checked');
    const quantity = Number(quantityInput.value);
    if (!selected || !sizes.includes(selected.value)) {
      sizeError.hidden = false;
      form
        .querySelectorAll('input[name="size"]')
        .forEach((input) => input.setAttribute("aria-invalid", "true"));
      form.querySelector('input[name="size"]').focus();
      return;
    }
    const currentBagQuantity = bag.reduce((sum, item) => sum + item.quantity, 0);
    const remainingCapacity = 20 - currentBagQuantity;
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > remainingCapacity) {
      quantityInput.setCustomValidity(
        remainingCapacity > 0
          ? `You can add up to ${remainingCapacity} more shirt(s). The demo bag limit is 20.`
          : "Your demo bag has reached the 20-shirt limit. Clear the bag to start again.",
      );
      quantityInput.reportValidity();
      return;
    }
    quantityInput.setCustomValidity("");
    sizeError.hidden = true;
    const existing = bag.find((item) => item.size === selected.value);
    if (existing) existing.quantity += quantity;
    else bag.push({ size: selected.value, quantity });
    renderBag();
    const count = bag.reduce((sum, item) => sum + item.quantity, 0);
    bagStatus.textContent = `Added ${quantity} white T-shirt(s) in size ${selected.value}. Your demo bag has ${count} items.`;
  });

  form.addEventListener("change", () => {
    sizeError.hidden = true;
    form
      .querySelectorAll('input[name="size"]')
      .forEach((input) => input.removeAttribute("aria-invalid"));
    quantityInput.setCustomValidity("");
  });

  clearBag.addEventListener("click", () => {
    bag.length = 0;
    renderBag();
    bagStatus.textContent =
      "Your demo bag is empty. Choose a size to try it again.";
    form.querySelector('input[name="size"]:checked')?.focus();
  });

  placeOrder.addEventListener("click", () => {
    const quantity = bag.reduce((sum, item) => sum + item.quantity, 0);
    if (!quantity) return;
    const total = quantity * price;
    const reference = `MA-${Date.now().toString(36).toUpperCase()}`;
    const order = {
      reference,
      quantity,
      total,
      items: bag.map((item) => ({ ...item })),
      date: new Date().toISOString(),
    };
    const history = getHistory();
    history.push(order);
    try {
      localStorage.setItem("midnight-arcade-demo-orders", JSON.stringify(history));
    } catch {
      orderStatus.textContent = "This browser could not save the demo order.";
      return;
    }
    orderStatus.textContent = `Demo order placed. Your reference is ${reference}. No payment was taken.`;
    bag.length = 0;
    renderBag();
    renderHistory();
  });

  renderBag();
  renderHistory();
})();
