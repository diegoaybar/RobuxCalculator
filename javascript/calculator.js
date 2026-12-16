// Roblox keeps 30% of every sale; the seller gets the rest, rounded down.
// Integer math is used on purpose: `n * 0.7` and `n / 0.7` suffer from
// floating-point error (e.g. 90 * 0.7 = 62.999…), which gave wrong results.
var KEEP_NUM = 7;
var KEEP_DEN = 10;
var MAX_AMOUNT = 1e12; // well inside Number.MAX_SAFE_INTEGER after * 10

/** Robux the seller receives when `given` Robux are paid. */
function received(given) {
  return Math.floor((given * KEEP_NUM) / KEEP_DEN);
}

/** Smallest price that leaves the seller at least `target` Robux. */
function toGive(target) {
  return Math.ceil((target * KEEP_DEN) / KEEP_NUM);
}

/** Parses an input value into a whole, non-negative amount, or null. */
function parseAmount(value) {
  var n = Number(String(value).trim());
  if (!isFinite(n) || n < 0) return null;
  return Math.min(Math.floor(n), MAX_AMOUNT);
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { received: received, toGive: toGive, parseAmount: parseAmount };
}

if (typeof document !== "undefined") {
  var fmt = new Intl.NumberFormat();

  // `compute(amount)` returns { shown, price, net } for one calculator box.
  var bind = function (inputId, resultId, feeId, compute) {
    var input = document.getElementById(inputId);
    var result = document.querySelector("#" + resultId + " .result-number");
    var fee = document.getElementById(feeId);

    var update = function () {
      var amount = parseAmount(input.value);
      var r = compute(amount === null ? 0 : amount);
      result.textContent = fmt.format(r.shown);
      fee.textContent = fmt.format(r.price - r.net);
    };

    input.addEventListener("input", update);
    update();
  };

  bind("give-input", "received-result", "received-fee", function (price) {
    var net = received(price);
    return { shown: net, price: price, net: net };
  });
  bind("receive-input", "to-give-result", "to-give-fee", function (target) {
    var price = toGive(target);
    return { shown: price, price: price, net: received(price) };
  });
}
