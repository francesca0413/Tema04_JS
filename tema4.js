// Ex. 1
function wordFrequency(text) {
  const words = text
    .replace(/[^\p{L}\p{N}\s]/gu, "")
    .toLowerCase()
    .split(/\s+/)
    .filter((w) => w.length > 0);
  const counts = {};
  for (const w of words) {
    counts[w] = (counts[w] || 0) + 1;
  }
  return counts;
}

// Ex. 2
function cartTotal(items, discountPercent) {
  let total = 0;
  for (const item of items) {
    total += item.price * item.quantity;
  }
  if (total > 100) {
    total = total * (1 - discountPercent / 100);
  }
  return Number(total.toFixed(2));
}

// Ex. 3
function titleCaseSort(str) {
  return str
    .split(",")
    .map((name) => name.trim())
    .map((name) =>
      name
        .split(/\s+/)
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
        .join(" ")
    )
    .sort((a, b) => a.localeCompare(b));
}

// Ex. 4.
function extractAverage(arr) {
  const nums = [];
  for (const el of arr) {
    if (typeof el === "number" && !Number.isNaN(el)) {
      nums.push(el);
    } else if (typeof el === "string" && el.trim() !== "" && !Number.isNaN(Number(el))) {
      nums.push(Number(el));
    }
  }
  if (nums.length === 0) return 0;
  return nums.reduce((s, n) => s + n, 0) / nums.length;
}

// Ex. 5
function groupByRole(users) {
  const result = {};
  for (const user of users) {
    if (!result[user.role]) {
      result[user.role] = [];
    }
    result[user.role].push(user.name);
  }
  return result;
}
