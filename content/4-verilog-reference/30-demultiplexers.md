---
title: "מפצלים"
group: "נספח — פקודות ורילוג"
topic: 4
description: "demux, demuxMulti"
aliases: ["4-verilog-reference/06-demultiplexers"]
---

## demux

```Verilog
module demux #(parameter SEL=1) (
	output [2**SEL-1:0] out,
	input  in,
	input  [SEL-1:0] sel
);
```

**פרמטר:**
- `SEL`: מספר קווי הברירה, הקובע את כמות היציאות ברכיב ($2^{SEL}$).

**קלטים:**
- `in`: כניסת המידע (ביט אחד) המיועדת להפצה.
- `sel`: וקטור הברירה הקובע לאיזו יציאה מתוך הווקטור תועבר הכניסה.

**פלט:**
- `out`: וקטור יציאות ברוחב $2^{SEL}$, שבו רק היציאה שנבחרה מקבלת את ערך הכניסה ושאר היציאות מקבלות '0'.

## demuxMulti

```Verilog
module demuxMulti #(parameter SEL=1, WIDTH=1) (
	output [WIDTH-1:0] out [2**SEL-1:0],
	input  [WIDTH-1:0] in,
	input  [SEL-1:0] sel
);
```

**פרמטרים:**
- `SEL`: מספר קווי הברירה (Selector bits).
- `WIDTH`: רוחב הפס (מספר הביטים) של הכניסה ושל כל אחת מהיציאות.

**קלטים:**
- `in`: וקטור כניסת מידע (Bus) ברוחב `WIDTH` ביטים.
- `sel`: וקטור הברירה הקובע לאיזה וקטור במוצא תועבר הכניסה.

**פלט:**
- `out`: מערך של וקטורי יציאה, שבו רק הווקטור שנבחר מקבל את ערך הכניסה.
