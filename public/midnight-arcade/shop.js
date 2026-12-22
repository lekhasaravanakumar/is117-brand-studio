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

  const historySummary = document.querySelector("#history-summary");

  const renderHistory = () => {
    const history = getHistory();
    const newestFirst = history
      .map((order, index) => ({ ...order, originalIndex: index }))
      .sort((a, b) => {
        const dateA = Date.parse(a.date || "") || 0;
        const dateB = Date.parse(b.date || "") || 0;
        return dateB - dateA || b.originalIndex - a.originalIndex;
      });

    historyList.replaceChildren();
    historyEmpty.hidden = history.length > 0;

    const totalShirts = history.reduce(
      (sum, order) => sum + (Number(order.quantity) || 0),
      0,
    );
    const totalSpent = history.reduce(
      (sum, order) => sum + (Number(order.total) || 0),
      0,
    );
    historySummary.textContent = history.length
      ? `${history.length} demo order${history.length === 1 ? "" : "s"} · ${totalShirts} shirt${totalShirts === 1 ? "" : "s"} · ${money(totalSpent)} total`
      : "";

    newestFirst.forEach((order) => {
      const item = document.createElement("li");
      item.className = "order-history-item";

      const details = document.createElement("details");
      details.className = "order-entry";

      const summary = document.createElement("summary");
      summary.className = "order-entry-summary";

      const reference = document.createElement("span");
      reference.className = "order-reference";
      reference.textContent = order.reference || "Demo order";

      const date = document.createElement("span");
      date.className = "order-date";
      const parsedDate = order.date ? new Date(order.date) : null;
      date.textContent =
        parsedDate && !Number.isNaN(parsedDate.getTime())
          ? parsedDate.toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })
          : "Date unavailable";

      const total = document.createElement("strong");
      total.className = "order-total";
      total.textContent = money(Number(order.total) || 0);

      summary.append(reference, date, total);

      const orderDetails = document.createElement("div");
      orderDetails.className = "order-entry-details";

      const status = document.createElement("span");
      status.className = "demo-order-status";
      status.textContent = "DEMO ORDER";

      const items = document.createElement("p");
      items.textContent =
        Array.isArray(order.items) && order.items.length
          ? order.items
              .map((entry) => `White T-shirt · Size ${entry.size} · Qty ${entry.quantity}`)
              .join(" | ")
          : `${Number(order.quantity) || 0} white T-shirt(s)`;

      orderDetails.append(status, items);
      details.append(summary, orderDetails);
      item.append(details);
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
