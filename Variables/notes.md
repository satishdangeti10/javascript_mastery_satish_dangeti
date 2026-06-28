# Day 1 - Variables, Scope & Introduction to Hoisting

## Objective

Understand why JavaScript introduced different variable declaration keywords and know when to use each one.

---

# Why did JavaScript introduce let and const?

Initially, JavaScript only had `var` for declaring variables.

Developers faced problems such as:
- Variables leaking outside blocks
- Accidental redeclaration
- Confusing hoisting behavior
- Bugs caused by function scope

To solve these issues, ES6 (ECMAScript 2015) introduced:

- let
- const

These make code safer, more predictable, and easier to maintain.

---

# Variable Declaration Keywords

## var

### Characteristics

- Function Scoped
- Can be redeclared
- Can be reassigned
- Declaration is hoisted and initialized with `undefined`

### Example

```javascript
var name = "Satish";
var name = "Messi";

console.log(name); // Messi
```

### Problem

```javascript
if (true) {
    var city = "Hyderabad";
}

console.log(city); // Hyderabad
```

The variable is accessible outside the block because `var` is function scoped.

---

## let

### Characteristics

- Introduced in ES6
- Block Scoped
- Cannot be redeclared in the same scope
- Can be reassigned
- Hoisted but cannot be accessed before initialization (Temporal Dead Zone)

### Example

```javascript
let age = 25;

age = 26; // Allowed
```

---

## const

### Characteristics

- Introduced in ES6
- Block Scoped
- Cannot be redeclared
- Cannot be reassigned
- Must be initialized during declaration
- Hoisted but cannot be accessed before initialization (Temporal Dead Zone)

### Example

```javascript
const country = "India";
```

---

# Scope

## Global Scope

Variables declared outside any function or block.

```javascript
let company = "LTIMindtree";
```

Accessible everywhere (within the same module/script).

---

## Function Scope

Variables declared using `var` inside a function are accessible anywhere within that function.

```javascript
function demo() {
    var message = "Hello";
}

console.log(message); // Error
```

---

## Block Scope

Variables declared using `let` or `const` exist only inside the block.

```javascript
if (true) {
    let city = "Hyderabad";
}

console.log(city); // Error
```

---

# Hoisting (Introduction)

Hoisting does NOT literally move code.

Before execution starts, the JavaScript engine registers declarations.

For `var`:

- Memory is allocated
- Initialized with `undefined`

Example:

```javascript
console.log(product);

var product = "Laptop";
```

Internally behaves like:

```javascript
var product;

console.log(product);

product = "Laptop";
```

Output:

```text
undefined
```

---

# Important Note

`let` and `const` are also hoisted.

However, they remain inside the **Temporal Dead Zone (TDZ)** until initialization.

We'll study TDZ in Day 2.

---

# Objects and Arrays with const

`const` does NOT make objects immutable.

It only prevents reassignment of the variable reference.

Allowed:

```javascript
const user = {
    name: "Satish"
};

user.name = "Messi";
```

Allowed:

```javascript
const numbers = [1, 2, 3];

numbers.push(4);
```

Not Allowed:

```javascript
const user = {};

user = {};
```

Reason:

- Object mutation is allowed.
- Variable reassignment is not.

---

# Mutation vs Reassignment

Mutation

- Changes the contents of an existing object or array.

Example:

```javascript
user.name = "Messi";
numbers.push(4);
```

Reassignment

- Changes the variable to reference a completely new object or array.

Example:

```javascript
user = {};
numbers = [];
```

This is not allowed for `const`.

---

# When should I use each?

Use `const`

- Default choice.
- Whenever the variable reference should not change.

Use `let`

- When the variable value needs to change.

Use `var`

- Avoid in modern JavaScript unless maintaining legacy code.

---

# Real World Example (SFCC)

Instead of:

```javascript
var productId = "123";
```

Prefer:

```javascript
const productId = "123";
```

For changing values:

```javascript
let quantity = 1;

quantity++;
```

For objects:

```javascript
const basket = {
    total: 100
};

basket.total = 150;
```

---

# Interview Points

Q. Why was `let` introduced?

Answer:

To solve issues caused by `var` such as function scope, variable leakage, accidental redeclaration, and safer variable handling.

---

Q. Why can a `const` object be modified?

Answer:

Because `const` protects the variable reference, not the contents of the object.

---

Q. Difference between mutation and reassignment?

Mutation changes the contents of an existing object or array.

Reassignment changes the variable to reference a new object or array.

---

Q. Difference between var and let?

| var | let |
|------|------|
| Function Scoped | Block Scoped |
| Redeclaration Allowed | Redeclaration Not Allowed |
| Reassignment Allowed | Reassignment Allowed |
| Hoisted with undefined | Hoisted but in TDZ |

---

# Key Takeaways

- Prefer `const` by default.
- Use `let` when reassignment is required.
- Avoid `var` in modern JavaScript.
- Understand the difference between mutation and reassignment.
- `var`, `let`, and `const` are all hoisted, but behave differently.