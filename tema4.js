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

// Ex. 6
function longestWordStats(sentence) {
  const words = sentence
    .replace(/[^\p{L}\p{N}\s]/gu, "")
    .split(/\s+/)
    .filter((w) => w.length > 0);
  let longest = "";
  for (const w of words) {
    if (w.length > longest.length) longest = w;
  }
  const vowels = longest.toLowerCase().match(/[aeiou]/g);
  return {
    longestWord: longest,
    length: longest.length,
    vowelCount: vowels ? vowels.length : 0,
  };
}

// Ex. 7
function sumLongStrings(arr, n) {
  return arr
    .filter((s) => s.length >= n)
    .map((s) => s.length)
    .reduce((sum, len) => sum + len, 0);
}

// Ex. 8
function highestScores(gradebook) {
  const result = {};
  for (const subject of Object.keys(gradebook)) {
    result[subject] = Math.max(...gradebook[subject]);
  }
  return result;
}

// Ex. 9
function mergeEmployees(employees, departments) {
  const merged = [];
  for (const emp of employees) {
    const dept = departments.find((d) => d.empId === emp.empId);
    if (dept) {
      merged.push({ empId: emp.empId, name: emp.name, deptName: dept.deptName });
    }
  }
  return merged;
}

// Ex. 10
function getByPath(obj, path) {
  const keys = path.split(".");
  let current = obj;
  for (const key of keys) {
    if (current === null || current === undefined || typeof current !== "object") {
      return undefined;
    }
    current = current[key];
  }
  return current;
}

// Ex. 11
function reformatDates(dates) {
  return dates
    .map((d) => {
      const [year, month, day] = d.split("-");
      return day + "/" + month + "/" + year;
    })
    .join(",");
}

// Ex. 12
function primesInRange(min, max) {
  const numbers = [];
  for (let i = min; i <= max; i++) {
    numbers.push(i);
  }
  return numbers.filter((n) => {
    if (n < 2) return false;
    for (let i = 2; i * i <= n; i++) {
      if (n % i === 0) return false;
    }
    return true;
  });
}

// Ex. 13
  const items = [];
  for (const store of stores) {
    for (const item of store.inventory) {
      items.push(item);
    }
  }
  return items.filter((item) => item.price >= 10).sort((a, b) => b.price - a.price);


// Ex. 14
function collectProperties(cars) {
  const result = { make: [], model: [], color: [] };
  for (const car of cars) {
    for (const key of Object.keys(result)) {
      if (!result[key].includes(car[key])) {
        result[key].push(car[key]);
      }
    }
  }
  return result;
}

// Ex. 15
function evaluateExpressions(str) {
  return str.split(",").map((expr) => {
    const match = expr.match(/^\s*(-?\d+(?:\.\d+)?)\s*([+\-*/])\s*(-?\d+(?:\.\d+)?)\s*$/);
    if (!match) return NaN;
    const a = parseFloat(match[1]);
    const b = parseFloat(match[3]);
    switch (match[2]) {
      case "+":
        return a + b;
      case "-":
        return a - b;
      case "*":
        return a * b;
      case "/":
        return a / b;
    }
  });
}

// Ex. 16
function memoize(fn) {
  const cache = {};
  return function (...args) {
    const key = JSON.stringify(args);
    if (key in cache) {
      return cache[key];
    }
    const result = fn(...args);
    cache[key] = result;
    return result;
  };
}

// Ex. 17
function buildTree(paths) {
  const tree = {};
  for (const path of paths) {
    const parts = path.split("/");
    let current = tree;
    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      if (i === parts.length - 1) {
        current[part] = true;
      } else {
        if (typeof current[part] !== "object") {
          current[part] = {};
        }
        current = current[part];
      }
    }
  }
  return tree;
}

// Ex. 18
function groupAnagrams(words) {
  const groups = {};
  for (const word of words) {
    const key = word.split("").sort().join("");
    if (!groups[key]) {
      groups[key] = [];
    }
    groups[key].push(word);
  }
  return groups;
}

// Ex. 19
function runLengthEncode(str) {
  if (str.length === 0) return str;
  let encoded = "";
  let count = 1;
  for (let i = 1; i <= str.length; i++) {
    if (str[i] === str[i - 1]) {
      count++;
    } else {
      encoded += str[i - 1] + count;
      count = 1;
    }
  }
  return encoded.length < str.length ? encoded : str;
}

console.log(wordFrequency("Hello, world! Hello JS."));
console.log(cartTotal([{ name: "a", price: 60, quantity: 2 }, { name: "b", price: 5.5, quantity: 1 }], 10));
console.log(titleCaseSort("  zoe  , aNA maria,bob "));
console.log(extractAverage(["12.5", "42", 8, true, "abc", false]));
console.log(
  groupByRole([
    { id: "1", name: "Ana", role: "admin" },
    { id: "2", name: "Bob", role: "user" },
    { id: "3", name: "Cid", role: "admin" },
  ])
);
console.log(longestWordStats("The quick brown fox jumped over, lazy dogs!"));
console.log(sumLongStrings(["a", "abc", "abcd", "ab"], 3));
console.log(highestScores({ math: [7, 9, 8], science: [6, 10] }));
console.log(
  mergeEmployees(
    [{ empId: 1, name: "Ana" }, { empId: 2, name: "Bob" }],
    [{ empId: 2, deptName: "IT" }, { empId: 1, deptName: "HR" }]
  )
);
console.log(getByPath({ user: { profile: { address: { city: "Iasi" } } } }, "user.profile.address.city"));
console.log(getByPath({ user: {} }, "user.profile.address.city"));
console.log(reformatDates(["2026-11-26", "2025-01-05"]));
console.log(primesInRange(0, 30));
console.log(
  flattenInventory([
    { storeName: "A", inventory: [{ price: 5 }, { price: 50 }] },
    { storeName: "B", inventory: [{ price: 20 }, { price: 10 }] },
  ])
);
console.log(
  collectProperties([
    { make: "Audi", model: "A4", color: "red" },
    { make: "Audi", model: "A6", color: "blue" },
    { make: "BMW", model: "A4", color: "red" },
  ])
);
console.log(evaluateExpressions("10+5, 20-3, 4*2, 10/2"));
const slowSquare = memoize((n) => {
  console.log("computing", n);
  return n * n;
});
console.log(slowSquare(4), slowSquare(4));
console.log(JSON.stringify(buildTree(["src/components/button.js", "src/index.js", "README.md"])));
console.log(groupAnagrams(["eat", "tea", "ate", "tan", "nat", "bat"]));
console.log(runLengthEncode("aaaabbcdddd"), runLengthEncode("abc"));