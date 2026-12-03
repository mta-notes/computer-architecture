---
title: "בסיס"
group: "נספח — פקודות ורילוג"
topic: 4
description: "notGate, andGate, nandGate, orGate…"
aliases: ["4-verilog-reference/01-basic-gates"]
---

## notGate
```Verilog
module notGate(
    output xn,
    input x
);
```

**קלט:**
- `x`: הביט שרוצים להפוך.

**פלט:**
- `xn`: תוצאת פעולת ה־NOT.

___
## andGate
```verilog
module andGate(
    output xy,
    input x, y
);
```

**קלטים:**
- `x` כניסה ראשונה.
- `y` כניסה שניה.

**פלט:**
- `xy` תוצאת ה־AND בין שני הקלטים.

> אפשר להשתמש גם ברכיבים:`and3Gate`, `and4Gate` ו־`and5Gate`. אם זה לא מספיק, אפשר להשתמש גם ב־`andMulti #(n)` כאשר `n` הוא מספר טבעי כלשהו. 
## nandGate

```Verilog
module nandGate(
    output xy,
    input x, y
);
```

**קלטים:**
- `x`: כניסה ראשונה.   
- `y`: כניסה שנייה.

**פלט:**
- `xy`: תוצאת פעולת ה־NAND בין שני הקלטים.

> אפשר להשתמש גם ברכיבים: `nand3Gate`, `nand4Gate` ו־`nand5Gate`. אם זה לא מספיק, אפשר להשתמש גם ב־`nandMulti #(n)` כאשר `n` הוא מספר טבעי כלשהו.

___
## orGate

```Verilog
module orGate(
    output xy,
    input x, y
);
```

**קלטים:**

- `x`: כניסה ראשונה.
- `y`: כניסה שנייה.

**פלט:**
- `xy`: תוצאת פעולת ה־OR בין שני הקלטים.

> אפשר להשתמש גם ברכיבים: `or3Gate`, `or4Gate` ו־`or5Gate`. אם זה לא מספיק, אפשר להשתמש גם ב־`orMulti #(n)` כאשר `n` הוא מספר טבעי כלשהו.
## xorGate

```verilog
module xorGate(
    output xy,
    input x, y
);
````

**קלטים:**

- `x`: כניסה ראשונה.
- `y`: כניסה שנייה.

**פלט:**
- `xy`: תוצאת פעולת ה־XOR בין שני הקלטים.

> אפשר להשתמש גם ברכיבים: `xor3Gate`, `xor4Gate` ו־`xor5Gate`. אם זה לא מספיק, אפשר להשתמש גם ב־`xorMulti #(n)` כאשר `n` הוא מספר טבעי כלשהו.

___

## xnorGate

```verilog
module xnorGate(
    output xy,
    input x, y
)
```

**קלטים:**
* `x`: כניסה ראשונה.
* `y`: כניסה שנייה.

**פלט:**
* `xy`: תוצאת פעולת ה־XNOR בין שני הקלטים.

> אפשר להשתמש גם ברכיבים: `xnor3Gate`, `xnor4Gate` ו־`xnor5Gate`. אם זה לא מספיק, אפשר להשתמש גם ב־`xnorMulti #(n)` כאשר `n` הוא מספר טבעי כלשהו.
## norGate

```Verilog
module norGate(
    output xy,
    input x, y
);
```

**קלטים:**
- `x`: כניסה ראשונה. 
- `y`: כניסה שנייה. 

**פלט:**
- `xy`: תוצאת פעולת ה־NOR בין שני הקלטים.

> אפשר להשתמש גם ברכיבים: `nor3Gate`, `nor4Gate`, `nor5Gate`. אם זה לא מספיק, אפשר להשתמש גם ב־`norMulti #(n)` כאשר `n` הוא מספר טבעי כלשהו.
