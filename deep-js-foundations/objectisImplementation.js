function sameValue(left, right) {
  // Twoja implementacja.
  if (left !== left && right !== right) {
    return true;
  }

  if (left === 0 && right === 0) {
    return 1 / left === 1 / right;
  }

  if (left === right) {
    return true;
  }

  return false;
}

const record = { id: 1 };
const token = Symbol("id");

sameValue(NaN, NaN);           // true
sameValue(0, -0);              // false
sameValue(-0, -0);             // true
sameValue(5, 5);               // true
sameValue("5", 5);             // false
sameValue(0n, 0);              // false
sameValue(null, undefined);    // false
sameValue(record, record);     // true
sameValue({}, {});            // false
sameValue(token, token);       // true
sameValue(Symbol("id"), Symbol("id")); // false



function findAll(match, values) {
  const output = [];

  for (const value of values) {
    if (sameValue(match, value)) {
      output.push(value);
    } else if ((match == undefined || value == undefined) && value == match) {
      output.push(value);
    }
    else if (typeof match == "string" && typeof value == "number" && match.trim().length > 0 && Number.isFinite(value) && match == value) {
      output.push(value);
    } else if (typeof value == "string" && typeof match == "number" && value.trim().length > 0 && Number.isFinite(match) && match == value) {
      output.push(value);
    }
  }

  return output;
}
console.log(findAll(1, [1, "1", " 1 ", true, [1], "", " "]))
console.log(findAll(null, [undefined, null, 0, false, ""]))
console.log(findAll(false, [false, 0, "0", "false"]))
console.log(findAll(NaN, [NaN, "NaN", null]))
console.log(findAll(Infinity, [Infinity, "Infinity"]))
console.log(findAll(0, [0, -0, "0", "", false]))
console.log(findAll(record, [{ id: 1 }, record]))


// [1, "1", " 1 "]


// [undefined, null]


// [false]


// [NaN]


// [Infinity]


// [0, "0"]


// [record]