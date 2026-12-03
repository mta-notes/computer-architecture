---
title: "בוררים"
group: "נספח — פקודות ורילוג"
topic: 4
description: "mux, muxMulti"
aliases: ["4-verilog-reference/05-multiplexers"]
---

## mux

```Verilog
module mux #(parameter SEL=1) (
	output out,
	input [2**SEL-1:0] in,
	input [SEL-1:0] s
);
```

**פרמטר:**
- `SEL`: מספר קווי הברירה, הקובע את כמות הכניסות לרכיב ($2^{SEL}$).

**קלטים:**
- `in`: וקטור המכיל את כניסות המידע של הרכיב, בגודל של $2^{SEL}$.
- `s`: וקטור שבוחר (Selector) איזו כניסה מתוך הווקטור `in` תצא כפלט.

**פלט:**
- `out`: היציאה של הרכיב (ביט אחד), המכילה את הערך שנבחר מהכניסה.

## muxMulti

```Verilog
module muxMulti #(parameter SEL=1, WIDTH=1) (
	output [WIDTH-1:0] out,
	input [WIDTH-1:0] in [2**SEL-1:0],
	input [SEL-1:0] sel
);
```

**פרמטרים:**
- `SEL`: מספר קווי הברירה (Selector bits).
- `WIDTH`: רוחב הפס (מספר הביטים) של כל כניסה.

**קלטים:**
- `in`: מערך של כניסות, כאשר כל כניסה היא וקטור (Bus) ברוחב `WIDTH`.
- `sel`: וקטור הברירה הבוחר איזה וקטור מתוך המערך `in` יצא כפלט.

**פלט:**
- `out`: וקטור ברוחב `WIDTH`, המכיל את המידע מהכניסה שנבחרה.
