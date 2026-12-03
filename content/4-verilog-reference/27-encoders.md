---
title: "מקודדים"
group: "נספח — פקודות ורילוג"
topic: 4
description: "encoder"
aliases: ["4-verilog-reference/03-encoders"]
---

## encoder 

```Verilog
module encoder #(parameter SEL=1) (
	output [SEL-1:0] sel,
	input [2**SEL-1:0] d
);
```

**פרמטר:**
- `SEL`: מספר ביטי הפלט, שממנו נגזר גם מספר הכניסות ($2^{SEL}$).

**קלט:**
- `d`: וקטור של $2^{SEL}$ ביטים.

**פלט:**
- `sel`: המספר הבינארי של הכניסה הדלוקה.
