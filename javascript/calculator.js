/*
 * Robux Tax Calculator
 *
 * Roblox keeps 30% of a sale and the seller gets the rest, rounded down.
 * All math is done on whole numbers: `n * 0.7` and `n / 0.7` are not exact in
 * floating point (90 * 0.7 = 62.999…), which produces off-by-one answers.
 */
(function () {
  "use strict";

  var MAX_DIGITS = 12; // 999,999,999,999 * 10 is still a safe integer

  /** Robux the seller receives for a sale at `price`. */
  function netFor(price) {
    return Math.floor((price * 7) / 10);
  }

  /** Lowest price at which the seller receives exactly `net`. */
  function priceFor(net) {
    return Math.ceil((net * 10) / 7);
  }

  var api = { netFor: netFor, priceFor: priceFor, MAX_DIGITS: MAX_DIGITS };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
  if (typeof document === "undefined") return;

  // ---------------------------------------------------------------- UI ----

  var fmt = new Intl.NumberFormat("en-US");
  var priceInput = document.getElementById("price");
  var netInput = document.getElementById("net");
  var out = {
    price: document.getElementById("out-price"),
    fee: document.getElementById("out-fee"),
    net: document.getElementById("out-net"),
  };

  /**
   * Keeps only digits, re-inserts thousands separators and puts the caret
   * back after the same digit it was after. Returns the number, or null.
   */
  function cleanInput(input) {
    var raw = input.value;
    var caret = input.selectionStart == null ? raw.length : input.selectionStart;
    var digitsBeforeCaret = raw.slice(0, caret).replace(/\D/g, "").length;

    var digits = raw.replace(/\D/g, "").slice(0, MAX_DIGITS);
    var stripped = digits.replace(/^0+(?=\d)/, "");
    digitsBeforeCaret = Math.max(0, digitsBeforeCaret - (digits.length - stripped.length));

    var text = stripped ? fmt.format(Number(stripped)) : "";
    input.value = text;

    if (document.activeElement === input) {
      var pos = 0;
      for (var seen = 0; pos < text.length && seen < digitsBeforeCaret; pos++) {
        if (text[pos] >= "0" && text[pos] <= "9") seen++;
      }
      input.setSelectionRange(pos, pos);
    }
    return stripped ? Number(stripped) : null;
  }

  function show(price) {
    var empty = price === null;
    var net = empty ? 0 : netFor(price);
    out.price.textContent = empty ? "0" : fmt.format(price);
    out.fee.textContent = empty ? "0" : "−" + fmt.format(price - net);
    out.net.textContent = fmt.format(net);
  }

  function fromPrice() {
    var price = cleanInput(priceInput);
    netInput.value = price === null ? "" : fmt.format(netFor(price));
    show(price);
  }

  function fromNet() {
    var net = cleanInput(netInput);
    var price = net === null ? null : priceFor(net);
    priceInput.value = price === null ? "" : fmt.format(price);
    show(price);
  }

  priceInput.addEventListener("input", fromPrice);
  netInput.addEventListener("input", fromNet);

  Array.prototype.forEach.call(document.querySelectorAll("[data-price]"), function (btn) {
    btn.addEventListener("click", function () {
      priceInput.value = btn.getAttribute("data-price");
      fromPrice();
      priceInput.focus();
    });
  });

  // Restore state if the browser kept field values (e.g. back/forward).
  if (priceInput.value) fromPrice();
  else show(null);
})();
