function sameValue(left, right) {
  // Twoja implementacja.
  if (left !== left && right !== right) {
    console.log(true)
    return true;
  }

  if (left === 0 && right === 0) {
    console.log(1 / left === 1 / right)
    return 1 / left === 1 / right;
  }

  if (left === right) {
    console.log(true)
    return true;
  }


  console.log(false)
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