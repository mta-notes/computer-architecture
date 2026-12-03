---
title: "מפענחים"
group: "נספח — פקודות ורילוג"
topic: 4
description: "decoder"
aliases: ["4-verilog-reference/04-decoders"]
---

## decoder

```Verilog
module decoder #(parameter SEL=1) (
	output [2**SEL-1:0] d,
	input [SEL-1:0] sel
);
```

**פרמטר:**
- `SEL`: מספר ביטי הכניסה, שממנו נגזר גם מספר היציאות ($2^{SEL}$).

**קלט:**
- `sel`: המספר הבינארי של היציאה שתידלק.

**פלט:**
- `d`: וקטור של $2^{SEL}$ ביטים, רק הביט שאינדקסו תואם ל־`sel` מקבל 1.
