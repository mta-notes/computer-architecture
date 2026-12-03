---
title: "חשבון אריתמטי"
group: "נספח — פקודות ורילוג"
topic: 4
description: "fullAdder, binaryAdder, sum, comparator"
aliases: ["4-verilog-reference/02-arithmetic"]
---

## fullAdder

```Verilog
module fullAdder(
	output f1, f0,
	input  x,
	input  y,
	input  z
);
```

**קלטים:**
- `x`: ביט ראשון.
- `y`: ביט שני.
- `z`: ביט שלישי (נתייחס אליו בתור נשא שנכנס).

**פלטים:**
- `f0`: ביט שמייצג את הסכום (Sum) של שלושת הביטים שבקלט. 
- `f1`: ביט שמייצג את הנשא היוצא (Carry Out) מהחיבור של שלושתם.

## binaryAdder

```Verilog
module binaryAdder #(parameter WIDTH=1) (
	output cOut,
	output v,
	output [WIDTH-1:0] sum,
	input  [WIDTH-1:0] x,
	input  [WIDTH-1:0] y,
	input cIn
);
```

**פרמטר:**
- `WIDTH`: קובע את רוחב הכניסות והיציאה בביטים (ברירת מחדל היא ביט אחד).

**קלטים:**
- `x`: המחובר הראשון, וקטור בגודל המוגדר בפרמטר `WIDTH`.
- `y`: המחובר השני, וקטור בגודל המוגדר בפרמטר `WIDTH`.  
- `cIn`: נשא נכנס (Carry in) לתחילת פעולת החיבור.

**פלטים:**
- `sum`: תוצאת החיבור של שני המספרים.
- `cOut`: נשא יוצא (Carry out) מחיבור הביט האחרון של שני המספרים.
- `v`: דגל גלישה (Overflow), המציין אם התרחשה חריגה בחיבור מספרים עם סימן.

## sum

```Verilog
module sum #(parameter W=5,parameter N=5) (
    output [W-1:0] out
);
```

**פרמטרים:**
- `W`: מגדיר את רוחב הפס (מספר ביטים) של התוצאה. ברירת המחדל היא 5.
- `N`: קובע כמה מספרים יחוברו (מ־0 ועד $N-1$). ברירת המחדל היא 5.

**קלט:**
- לרכיב זה אין כניסות (Inputs) חיצוניות.

**פלט:**
- `out`: וקטור ברוחב `W` המציג את סכום המספרים מ־1 ועד $N-1$.

## comparator

```Verilog
module comparator #(parameter N=1) (
	output lt, 
	output eq, 
	output gt,
	input  [N-1:0] x,
	input  [N-1:0] y
);
```

**פרמטר:**
- `N`: קובע את מספר הביטים של המספרים המושווים (ערך ברירת המחדל הוא ביט אחד).

**קלטים:**
- `x`: המספר הראשון להשוואה, וקטור בגודל `N` ביטים.
- `y`: המספר השני להשוואה, וקטור בגודל `N` ביטים.

**פלטים:**
- `lt`: שווה ל־'1' אם $x$ קטן מ־$y$ (Less Than).
- `eq`: שווה ל־'1' אם $x$ שווה ל־$y$ (Equal).
- `gt`: שווה ל־'1' אם $x$ גדול מ־$y$ (Greater Than).
