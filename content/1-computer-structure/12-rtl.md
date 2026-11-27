---
title: "Register Transfer Level (RTL)"
group: "מבנה מחשבים"
description: "נתיב הנתונים (Data Path), יחידת הבקרה (Control Unit), ועכשיו כולם ביחד, ובחזרה למצגת 10"
---

עד עכשיו, בנינו את המחשב שלנו "מלמטה למעלה". [[1-computer-structure/05-logic-gates#5.1 שערים בסיסיים|במצגת 5]] התחלנו ללמוד על השערים הלוגיים הבסיסיים (כמו AND ו־OR), [[1-computer-structure/08-standard-components#8.1 מפענח (Decoder)|במצגת 8]] עברנו לדבר על רכיבים קצת יותר מורכבים (כמו מקודד ומוקס), עד שהגענו לשיא [[1-computer-structure/11-registers#11.3 נוסיף קצת שיפצורים|במצגת הקודמת]] שבה בנינו את **הרגיסטר**, משתנה שיודע לשמור מידע לאורך זמן.

במצגת הנוכחית אנחנו עושים "זום־אאוט". במקום להמשיך להתעסק בשערים לוגיים בודדים, אנחנו עולים רמת הפשטה ועוברים לחשוב במונחים של זרימת נתונים בין רגיסטרים. מעכשיו, נתאר את המערכת שלנו כאוסף של רגיסטרים ואת הפעולות שמתבצעות ביניהם בכל פעימת שעון. לרמת ההפשטה הזו קוראים Register Transfer Level, או בקיצור **RTL**.

כדי להמחיש את התועלת של גישת RTL, נבחן בעיה פשוטה ונפתור אותה **בשתי דרכים**, פעם אחת בלעדיה, ופעם אחת איתה. 

הבעיה: אנחנו רוצים לבנות חומרה שמקבלת מספר $n$, ומחשבת את הסכום של כל המספרים מ־0 ועד $n$. למשל, אם קיבלנו $n=5$, הרכיב שלנו צריך לחשב:

$$\sum_{i=0}^{5}i = 0 + 1 + 2 + 3 + 4 + 5 = 15$$

**הדרך הראשונה** היא בעזרת רכיבים קומבינטוריים בלבד, בלי שעון ובלי רגיסטרים. פשוט ניקח רצף של [[1-computer-structure/03-adders#3.1 סוגי מחברים (Adders)|binaryAdder־ים]], ונשרשר אותם אחד אחרי השני. הראשון יחבר 0+1, השני ייקח את התוצאה ויוסיף לה 2, השלישי ייקח את התוצאה ויוסיף לה 3, וכן הלאה.

![[SCR-20260227-ohju.png]]

הגישה הזאת גרועה משתי סיבות:
1. בזבוז חומרה: אם נרצה לחשב סכום עד 1,000, נצטרך להשתמש ב־1,000 רכיבי חיבור (Adders)!    
2. חוסר גמישות: ברגע שייצרנו את הרכיב הזה במפעל, נתקענו עם $n=5$. מה קורה אם פתאום נרצה $n=6$? הרכיב הזה כבר לא יעזור לנו, ונצטרך לייצר רכיב חדש במפעל.

**הדרך השניה** לפתור את הבעיה היא באמצעות RTL. מה שנעשה הוא לחלק את המעגל לשני חלקים נפרדים:

1. **נתיב הנתונים (Data Path):** זה הרכיב שעושה את כל העבודה השחורה. הוא מחשב חיבורים, מבצע הזזות, שומר תוצאות ועוד. אבל הוא טיפש. הוא לא יודע מתי לעשות כל דבר, הוא רק מחכה לפקודות.
2. **יחידת הבקרה (Control Unit):** זוהי מכונת מצבים. היא לא מחשבת כלום. התפקיד היחיד שלה הוא להסתכל באיזה שלב של האלגוריתם אנחנו נמצאים, ולשלוח אותות בקרה לתוך ה־Data Path. היא זו שאומרת "עכשיו תוסיף 1", "עכשיו תעשה שיפט ימינה", "עכשיו תשמור את הערך".

## 12.1 נתיב הנתונים (Data Path)

בואו נכתוב לעצמנו את הפתרון לבעיה שהצגתי קודם בשפת תכנות:

```C
sum = 0;
for (i = 0; i <= n; i++) {
    sum = sum + i;
}
```

מתוך הקוד הזה, אנחנו מבינים איזה חומרה פיזית נצטרך לשים ב־Data Path שלנו:

- **רגיסטר `sum`:** כדי לשמור את הסכום המצטבר.
- **רגיסטר `i`:** כדי לשמש כמונה של הלולאה שלנו.    
- **רכיב חיבור (Binary Adder):** כדי לבצע את הפעולה `sum = sum + i`. 
- **רכיב השוואה (Comparator):** כדי לבדוק את תנאי העצירה שלנו: האם `i <= n`.

איזה כניסות נצטרך להגדיר לרכיב הזה?

- **`sumClear` (איפוס הסכום):** פעולה שמאפסת את הערך בתוך רגיסטר הסכום. נצטרך אותה בתחילת התוכנית, לפני הכניסה ללולאה, כדי לאתחל את המשתנה שלנו (`sum = 0`).
  
- **`sumAdd` (הוספה לסכום):** פעולה שנותנת הוראה לרגיסטר הסכום לשמור את התוצאה החדשה שמגיעה מהמחבר. נצטרך אותה בכל איטרציה של הלולאה, כדי לעדכן את הסכום המצטבר (`sum = sum + i`).
  
- **`iClear` (איפוס המונה):** פעולה שטוענת את הערך 0 לתוך רגיסטר המונה (`i`). נצטרך אותה בתחילת התוכנית, רגע לפני תחילת הלולאה, כדי לאתחל את המונה (`i = 0`).
  
- **`iInc` (קידום המונה):** פעולה שמקדמת ב־1 את הערך ששמור ברגיסטר המונה. נצטרך אותה בסוף כל איטרציה של הלולאה, כדי לעבור למספר הבא (`i++`).
  
- **`n` (חסם עליון):** כניסה שמקבלת את ערך המקסימום שאליו המונה צריך להגיע. נצטרך אותה בכל שלב של הלולאה, כדי שהקומפרטור יוכל לבדוק את תנאי העצירה שלנו (`i <= n`).
  
- **`clk` (שעון):** כניסה שמסנכרנת את כל הרכיבים בנתיב הנתונים, כדי שיעבדו יחד לפי פעימות קבועות.

לפי מה שכתבתי עד עכשיו, נבצע את החיבורים הבאים:

עבור **רגיסטר הסכום (`sum`)**: נחבר את קו ה־`reset` שלו לסיגנל `sumClear` (לאיפוס הסכום), ואת קו ה־`load` שלו נחבר לסיגנל `sumAdd` (כדי שיקלוט את תוצאת החיבור החדשה מהמחבר).

עבור **רגיסטר המונה (`i`)**: נחבר את קו ה־`up` שלו לסיגנל `iInc` (לקידום המונה). כדי לאפס את המונה, נעשה טריק קטן: במקום להשתמש בכניסת ה־`reset`, נחבר קבוע '0' לכניסת הנתונים (`in`) של הרגיסטר, ואת קו ה־`load` שלו נחבר לסיגנל `iClear`. כך, פקודת האיפוס בעצם תגרום לטעינה של הערך 0 לתוך המונה.

זה נראה ככה בתרשים:

![[SCR-20260227-oahg.png]]

כמה נקודות לגבי התרשים:

- **הרכיבים המרכזיים במערכת:** בתרשים מופיעים ארבעה רכיבי חומרה. שני המלבנים שכתוב עליהם `i` ו־`sum` הם רגיסטרים (אוגרים). הרכיב המסומן באותיות `CO` הוא קומפרטור (Comparator - משווה), והרכיב המסומן באותיות `BA` הוא מחבר בינארי (Binary Adder).
    
- **טיפול בכניסות לא רלוונטיות:** שימו לב לחיבורים ברגיסטרים – לכל כניסות הבקרה שלא רלוונטיות לפעולה שלנו (כמו `down`, `shiftIn`, `left`, `right`) דחפנו פשוט קבוע '0' כדי לנטרל אותן. הכניסות היחידות שפעילות הן אלו בעלות השמות המפורשים שדיברנו עליהם קודם (כמו `iInc`, `sumClear` וכו').
    
- **הפלט המרכזי של המערכת:** נקודה חדשה שעוד לא דיברנו עליה היא הפלט הסופי של הרכיב. המטרה של כל המערכת הזו היא לחשב את הסכום מ־0 עד n, ולכן הפלט המרכזי שלנו הוא הערך שיוצא מתוך יציאת ה־`out` של רגיסטר ה־`sum` (מסומן ביציאה עם הקו והאות $w$, שמייצגת את רוחב האפיק).
    
- **פלט הבקרה (`iLEn`):** חוץ מהסכום עצמו, הרכיב פולט החוצה סיגנל נוסף שנקרא `iLEn` (מגיע משער ה־OR שמחובר לקומפרטור). הסיגנל הזה בעצם אומר האם המונה שלנו קטן או שווה ל־n. אנחנו נדבר לעומק על למה הפלט הזה כל־כך חשוב כשנעבור לדבר על יחידת הבקרה (CTL).

ועכשיו בואו נראה איך זה כתוב בשפת ורילוג:

```Verilog
`timescale 1ns/1ns

module sumDP #(parameter W=1) (
    output [W-1:0] out,  // Final sum 0+1+...+n
    output iLEn, // Signal to CTL: is i still <= n?
    input  iClear, // Command from CTL: reset i to 0
    input  iInc, // Command from CTL: increment i by 1
    input  sumClear, // Command from CTL: reset sum to 0
    input  sumAdd, // Command from CTL: add i into sum
    input  [W-1:0] n, // The upper limit
    input  clk
    );

    // --- Sum register ---
    wire [W-1:0] sumOut; // Current value of the accumulator
    wire [W-1:0] sumPi; // Next value: sumOut + i (computed by adder below)

    // The sum register only knows load (sumAdd) and reset (sumClear)
    register #(W) stam1(sumOut, sumPi, 1'b0, 1'b0, 1'b0, 1'b0, 1'b0, sumAdd, sumClear, clk);
    assign out = sumOut;

    // --- Counter register (i) ---
    wire [W-1:0] iOut; // Current value of i

    // i starts at 0 and only ever increments (up=iInc) or clears (iClear)
    register #(W) stam2(iOut, W'(0), 1'b0, 1'b0, 1'b0,  1'b0, iInc, iClear, 1'b0, clk);

    // --- Adder: compute sum + i ---
    binaryAdder #(W) stam3(, , sumPi, sumOut, iOut, 1'b0);

    // --- Comparator: is i <= n? ---
    comparator #(W) stam4(lt, eq, , iOut, n);
    orGate stam5(iLEn, eq, lt);  // iLEn = (i == n) OR (i < n)
endmodule
```

יכול להיות שאתם מסתכלים על הקוד ותוהים: "רגע, איך הרכיב הזה בעצם סופר אם הוא לא יוזם שום פעולה?" ואתם צודקים! נתיב הנתונים (DP) הוא רכיב "טיפש". יש בו את כל היכולות החישוביות שאנחנו צריכים, אבל אין לו מושג מתי לעשות מה. לכן הכנו לו הרבה כניסות, כמו "תעלה ב־1", "תאפס", או "תוסיף לסכום". רק בשלב הבא נכניס לתמונה את יחידת הבקרה (CTL) שתתפקד כמו המוח. היא תהיה זו שתמשוך בחוטים ותפעיל את ה־DP בתזמון המדויק. מה שכתבנו עד עכשיו זו פשוט התשתית שמוודאת שה־DP שלנו מוכן לפקודות שיגיעו.

## 12.2 יחידת הבקרה (Control Unit)

אחרי שבנינו את ה־DP, שהוא הרכיב ה"טיפש" שרק יודע לעשות דברים אבל לא יודע מתי לעשות אותם, הגיע הזמן שנבנה את יחידת הבקרה (CTL) שהיא תהיה "הבוס" ותגיד ל־DP מה לעשות בכל רגע.

כזכור, אנחנו מנסים לבנות רכיב שסוכם את כל המספרים מ־0 עד n כלשהו. בואו נכתוב את הקוד שוב פעם ב־C, אבל הפעם בצורה קצת שונה:

```C
// 1. init
int sum = 0;
int i = 0;

// 2. loop
for ( ; i <= n; i++) {
    sum = sum + i;
}

// 3. done
```

מתוך הקוד הזה, אנחנו מבינים מאיזה שלושה שלבים מורכב ה־CTL שלנו:

1. **מצב `init` (התחלה):** נלחץ על הכפתורים `sumClear` ו־`iClear` (נשלח להם `1`) כדי לאפס את שני הרגיסטרים.
2. **מצב `loop` (הלולאה):** נלחץ על `sumAdd` כדי להוסיף את `i` ל־`sum`, ומיד גם על `iInc` כדי לקדם את המונה. כל עוד ההשוואה אומרת ש־$i \le n$, נישאר במצב הזה — השעון ידפוק, והלולאה תרוץ.
3. **מצב `done` (סיום):** ברגע שהקומפרטור מאותת ש־$i > n$, נעבור למצב `done`. כאן נפסיק ללחוץ על כל הכפתורים. הכל יקפא, והתוצאה הסופית תחכה בתוך רגיסטר `sum`.

בוא נציג את שלושת המצבים האלו בתור דיאגרמה:


![[SCR-20260416-rhkx.png]]


נוכל להציג את שלושת המצבים האלו, גם בתור טבלה. נשתמש בשיטת הקידוד **One-Hot** שראינו [[1-computer-structure/10-counters-and-state-machines#10.2 קידוד One-Hot|במצגת 10]]: 

![[SCR-20260416-qbfu.png|697]]

כזכור, אנחנו צריכים לבנות שתי מערכות משוואות, שתיהן מקבלות כקלט את המצב הנוכחי  ($Q_0, Q_1, Q_2$) ואז
- **מערכת ראשונה** מחשבת את **המצב הבא** ($D_0, D_1, D_2$).
- **מערכת שניה** מחשבת את **הפלט הרצוי** (`sumAdd`, `sumClear`, `iInc`, `iClear`).

לא אטרח לפרט יותר מדי כיצד הגעתי למשוואות האלה, כי כבר עשיתי את זה באריכות במצגת 10. אם אתם צריכים רענון, רצו לקרוא את מה שכתבתי [[1-computer-structure/10-counters-and-state-machines#10.2 קידוד One-Hot|שם]]. 

כן שווה לשים לב שלמצב `010` יש **פיצול התלוי בקלט `iLEn`**, ולכן כשאנחנו בוחרים את המצב הנוכחי הזה, אנחנו צריכים לשלב אותו (AND) עם הערך `iLEn`. אם הוא `1` ניקח את הערך כמו שהוא, ואם `0` ניקח את המשלים ($\overline{\text{iLEn}}$).

**קבוצה ראשונה: משוואות הפליפ־פלופים (Next State)**

$$\begin{cases} D_0 = 0 \\ D_1 = Q_0 + Q_1 \cdot \text{iLEn} \\ D_2 = Q_2 + Q_1 \cdot \overline{\text{iLEn}} \end{cases}$$

**קבוצה שניה: משוואות הפלט (Outputs)**

$$\begin{cases} \text{iClear} = Q_0 \\ \text{iInc} = Q_1 \cdot \text{iLTn} \\ \text{sumClear} = Q_0 \\ \text{sumAdd} = Q_1 \cdot \text{iLTn} \end{cases}$$

ואם נצייר את זה בתור רכיב, נקבל:
![[SCR-20260413-lnjk.png]]

שלושת המלבנים משמאל הם הפליפ־פלופים המייצגים את שלושת המצבים. שימו לב לכניסה `iLEn` משמאל, ולארבעת יציאות הבקרה המסומנות בצהוב.

ועכשיו נממש את זה בורילוג:

```Verilog
`timescale 1ns/1ns

module sumCTL (
    output iClear,    // Command DP: Reset loop counter 'i' to 0
    output iInc,      // Command DP: Increment loop counter 'i' (i++)
    output sumClear,  // Command DP: Reset accumulator 'sum' to 0
    output sumAdd,    // Command DP: Add current 'i' to 'sum'
    input  iLEn,      // Feedback from DP: Is i <= n?
    input  reset,     // External: High-active reset to start the process
    input  clk
);

    // --- State Flip-Flops (One-Hot Encoding) ---
    // q0: Initialization, q1: Summation Loop, q2: Done/Idle
    wire q0, q1, q2, d0, d1, d2;

    // FF0: Preset to 1 on reset (Start state)
    dffi stam1(q0, , d0, reset, 1'b0, clk); 
    
    // FF1 & FF2: Cleared to 0 on reset
    dffi stam2(q1, , d1, 1'b0, reset, clk); 
    dffi stam3(q2, , d2, 1'b0, reset, clk); 

    // --- Next-State Logic (Based on D-equations) ---
    // D0 = 0: System leaves q0 after one clock cycle and never returns unless reset
    assign d0 = 0;

    // Transition Helper Signals
    wire iLEnn, q1_and_iLEn, q1_and_not_iLEn;
    notGate stam4(iLEnn, iLEn);                     // Logic for i > n
    andGate stam5 (q1_and_iLEn, q1, iLEn);           // Loop Condition: In q1 AND i <= n
    andGate stam6(q1_and_not_iLEn, q1, iLEnn);      // Exit Condition: In q1 AND i > n

    // D1 = Q0 + (Q1 * iLEn)
    // Enter q1 from initialization or stay in q1 if condition is met
    orGate stam7(d1, q0, q1_and_iLEn);   

    // D2 = Q2 + (Q1 * !iLEn)
    // Enter q2 when loop finishes and stay there until reset
    orGate stam8(d2, q2, q1_and_not_iLEn);  

    // --- Output Logic (Control Signals to Datapath) ---
    // In state q0: Prepare the registers
    assign iClear = q0;       // i = 0
    assign sumClear = q0;       // sum = 0

    // In state q1 (while i <= n): Perform the addition and increment
    assign iInc = q1_and_iLEn;       
    assign sumAdd = q1_and_iLEn;       

endmodule
```

## 12.3 ועכשיו כולם ביחד

התרשים הבא מראה בצורה יפה את ה"לחיצת יד" שמתרחשת בין שני חלקי המערכת. הוא מציג את החלוקה הברורה בין יחידת הבקרה (CTL) ליחידת הנתונים (DP), ומראה איך האותות שכתבנו הופכים לקווי תקשורת פיזיים שמחברים ביניהן.

![[SCR-20260413-lqtk.png]]

כפי שניתן לראות, **iLEn** הוא הלב של המנגנון הזה. זהו למעשה הדיווח היחיד שה־DP צריך להחזיר ל־CTL: "האם סיימתי את המשימה או לא?". במקום שהבקר יצטרך "לראות" את כל המספרים והחישובים, הוא רק מקשיב לעדכון הקטן הזה: כל עוד $i \leq n$, הוא ממשיך לתת הוראות עבודה. ברגע שה־DP מעדכן ש־$i$ עבר את $n$, המעגל נסגר והמערכת כולה עוצרת.

עכשיו בואו נכתוב את הרכיב שישתמש ב־DP וב־CTL יחד:

```Verilog
`timescale 1ns/1ns

module sum #(parameter W=1) (
    output [W-1:0] out,   // The final result: 0+1+...+n
    input  [W-1:0] n,     // Upper bound of the sum
    input  reset,         // Start a new computation
    input  clk
    );

    // Internal control wires connecting CTL and DP
    wire sumClear, sumAdd, iClear, iInc;
    wire iLEn; // "i is Less than or Equal to n" — status signal from DP to CTL

    // Instantiate the control unit and the datapath
    sumCTL stam1(iClear, iInc, sumClear, sumAdd, iLEn, reset, clk);
    sumDP #(W) stam2(out, iLEn, iClear, iInc, sumClear, sumAdd, n, clk);
endmodule
```

בזכות החיבור הזה, המערכת מסוגלת לבצע לולאת `for` שלמה (מ־0 עד $n$) בחומרה, בצורה אוטונומית לגמרי מרגע הלחיצה על ה־`reset`. בסוף התהליך, התוצאה ביציאה `out` תהיה בדיוק $\sum_{i=0}^{n} i$.


> [!note] לא קריטי
> 
> יש שתי סוגי מכונות מצבים: מילי ומור.
> 
> **במכונת מור**, הפלט תלוי רק במצב שבו המכונה נמצאת כרגע. לא משנה מה נכנס – כל מצב "מדפיס" ערך קבוע משלו, ולא משתנה עד שהמכונה עוברת למצב אחר. זה הופך אותה לצפויה ויציבה, כי הפלט לא יכול להשתנות באמצע פעימת שעון בגלל שינוי רגעי בקלט.
> 
> **במכונת מילי**, לעומת זאת, הפלט נקבע על ידי שני דברים יחד: המצב הנוכחי וגם הקלט שנכנס באותו הרגע. זה אומר שאותו מצב יכול לייצר פלטים שונים בהתאם למה שמוזן אליו, והמכונה יכולה להגיב מהר יותר לשינויים. כתוצאה מכך, לעיתים ניתן לממש את אותה לוגיקה עם פחות מצבים, אבל המכונה רגישה יותר לרעשים ושינויים רגעיים בקלט.
> 
> בדיאגרמת המצבים ניתן לראות את ההבדל הזה בצורה ברורה מאוד. במור, הפלט כתוב בתוך העיגול של המצב, כי הוא שייך למצב עצמו. על החיצים בין המצבים מופיע רק הקלט שגורם למעבר. במילי, העיגולים מכילים רק את שם המצב, ואילו הפלט כתוב על גבי החיצים לצד הקלט – כי הפלט נוצר "על המעבר", כתוצאה מהשילוב בין המצב שבו היינו לבין מה שנכנס.

---

רוצה שאוסיף דוגמה מספרית קצרה כדי להמחיש?

## 12.4 ובחזרה למצגת 10

[[1-computer-structure/10-counters-and-state-machines#10.1 הקידוד הנאיבי|במצגת 10]] דיברנו על המונה המחזורי: רכיב שמתחיל מ־1, סופר עד 5, ובמקום לעצור פשוט חוזר ל־1 ומתחיל מחדש, עד קבלת אות `stop` חיצוני. ראינו שם שלוש דרכים שונות לממש אותו. 

עכשיו אני רוצה לבנות את אותו הרכיב פעם נוספת, אבל הפעם באמצעות **RTL**, כלומר לבנות את הרכיב עם שתי יחידות נפרדות: נתיב נתונים (DP) ויחידת בקרה (CTL). המונה החדש שאבנה כבר לא יהיה מקובע לספירה עד 5, אלא מסוגל לקבל חסם עליון $n$ כלשהו, ולספור עד אליו.

נתחיל עם ה־DP. איזה רכיבים המונה דורש מאיתנו? קל לראות את זה דרך המימוש של המונה בקוד:

```C
// 1. init
int i = 1;

// 2. count
while (!stop) {    
    if (i == n) {
        i = 1;  
    } else {
        i++;  
    }
}

// 3. done
```

נראה שנתיב הנתונים שלנו (PD) זקוק לשני רכיבים בלבד:

- **רגיסטר `i`:** לשמור את ערך המונה הנוכחי.
- **קומפרטור:** לבדוק האם `i == n`, ולהחליט אם צריך לגלגל את המונה חזרה.

ואלו אותות הבקרה שנצטרך לקבל מיחידת הבקרה (CTL):

- **`iLoad1` (טעינת 1):** פקודה שטוענת את הקבוע 1 לתוך הרגיסטר. נצטרך אותה בשתי סיבות: פעם אחת בתחילת הריצה כדי לאתחל את המונה ($i = 1$), ופעם נוספת בכל סיבוב שבו $i$ הגיע ל־$n$ כדי לאפס אותו חזרה.
- **`iInc` (קידום):** פקודה שמקדמת את $i$ ב־1. תישלח בכל פעימה רגילה שבה $i < n$. 
- **`n` (חסם עליון):** ערך המקסימום שאליו המונה מגיע (אחריו חוזרים ל־0).
- **`clk` (שעון):** לסנכרן את הרכיב.

ככה נחבר אותם:

- **חיבורי הרגיסטר:** נחבר את כניסת הנתונים (`in`) לקבוע 1, ואת קו ה־`load` לסיגנל `iLoad1`. כך, כשמגיעה פקודת טעינה, הרגיסטר תמיד יטען את הערך 1, בין אם זה אתחול ובין אם זה סיום של מחזור אחד. את קו ה־`up` נחבר לסיגנל `iInc` לצורך ספירה רגילה.
- **חיבורי הקומפרטור:** נחבר אותו להשוות בין $i$ ל־$n$. הפלט שנוציא ממנו הוא אות ה־`eq` בלבד, לו נקרא **`iEQn`** (קיצור של "i Equals n"). זהו הדיווח **היחיד** שה־DP מחזיר ל־CTL. 

```Verilog
`timescale 1ns/1ns

module counterDP #(parameter W=1) (
    output [W-1:0] out,  // Current counter value (1..n)
    output iEQn,         // Signal to CTL: is i == n?
    input  iLoad1,       // Command from CTL: load 1 into i
    input  iInc,         // Command from CTL: increment i by 1
    input  [W-1:0] n,    // Upper bound
    input  clk
);

    wire [W-1:0] iOut;
    assign out = iOut;

    // Counter: load 1 when iLoad1=1, increment when iInc=1
    register #(W) stam1(iOut, W'(1), 1'b0, 1'b0, 1'b0, 1'b0, iInc, iLoad1, 1'b0, clk);

    // Comparator: detect i == n (only eq output needed)
    comparator #(W) stam2( , iEQn, , iOut, n);

endmodule
```

ועכשיו נעבור ליחידת הבקרה (CTL).  מהקוד שכתבתי בתחילת הפרק, נראה שהמערכת עוברת בין **שלושה מצבים**:

1. **מצב `init` ($Q_0$ — אתחול):** שולח `iLoad1=1` כדי לכתוב 1 לרגיסטר המונה. עובר ישירות ל־`count` בפעימה הבאה, ללא תלות בשום קלט.
    
2. **מצב `count` ($Q_1$ — ספירה):** בכל פעימה, מבצע שתי בדיקות במקביל:
    - **בדיקת `iEQn` (פלט):** אם הגענו ל־$n$ נשלח `iLoad1=1` (Wrap), אחרת נשלח `iInc=1` (קידום).
    - **בדיקת `stop` (מצב הבא):** אם הוא 1 - עובר ל־`done`, אחרת נשאר במצב הנוכחי.
      
3. **מצב `done` ($Q_2$ — עצירה):** לא שולח אף פקודה ל־DP. כל הדגלים חוזרים ל־0 והמונה קופא. נשאר במצב זה עד שיגיע `reset` מחדש.

ככה זה נראה בדיאגרמה:

![[SCR-20260416-rhqx.png|697]]

וככה זה נראה בטבלה. קידדתי את זה באמצעות [[1-computer-structure/10-counters-and-state-machines#10.2 קידוד One-Hot|One-Hot]].

![[SCR-20260416-qblq.png]]

שימו לב שהמצב האמצעי (`count`, שהוא `010`) מתפצל לארבע שורות בטבלה, מפני שיש לנו שני קלטים עצמאיים: `stop` שקובע את **המצב הבא**, ו־`iEQn`שקובע את **הפלט**. כל שילוב של שניהם מקבל שורה משלו.

נחלץ מהטבלה את שתי מערכות המשוואות.

**קבוצה ראשונה: משוואות המצב הבא (Next State)**

$$\begin{cases} D_0 = 0 \\ D_1 = Q_0 + Q_1 \cdot \overline{\text{stop}} \\ D_2 = Q_2 + Q_1 \cdot \text{stop} \end{cases}$$

**קבוצה שניה: משוואות הפלט (Outputs)**

$$\begin{cases} \text{iLoad1} = Q_0 + Q_1 \cdot \text{iEQn} \\ \text{iInc} = Q_1 \cdot \overline{\text{iEQn}} \end{cases}$$

והנה המימוש של ה־CTL בורילוג:

```Verilog
`timescale 1ns/1ns

module counterCTL (
    output iLoad1,  // Command DP: Load 1 into counter (init or wrap-around)
    output iInc,    // Command DP: Increment counter
    input  iEQn,    // Feedback from DP: Is i == n?
    input  stop,    // External: Request to stop counting
    input  reset,   // External: High-active reset to start the process
    input  clk
);

    wire q0, q1, q2, d0, d1, d2;

    // FF0: Preset to 1 on reset (init state)
    dffi stam1(q0, , d0, reset, 1'b0, clk);
    
    // FF1, FF2: Cleared to 0 on reset
    dffi stam2(q1, , d1, 1'b0, reset, clk);
    dffi stam3(q2, , d2, 1'b0, reset, clk);

    // --- Next-State Logic ---
    assign d0 = 0;  // Never return to init except via reset
    
    wire stopn, q1_and_notstop, q1_and_stop;
    notGate stam4(stopn, stop);
    andGate stam5(q1_and_notstop, q1, stopn);
    andGate stam6(q1_and_stop,    q1, stop);
    
    orGate stam7(d1, q0, q1_and_notstop);  // D1 = Q0 + Q1·!stop
    orGate stam8(d2, q2, q1_and_stop);     // D2 = Q2 + Q1·stop

    // --- Output Logic ---
    wire iEQnn, q1_and_iEQn, q1_and_iEQnn;
    notGate stam9 (iEQnn, iEQn);
    andGate stam10(q1_and_iEQn,  q1, iEQn);
    andGate stam11(q1_and_iEQnn, q1, iEQnn);
    
    orGate stam12(iLoad1, q0, q1_and_iEQn);   // iLoad1 = Q0 + Q1·iEQn
    assign iInc = q1_and_iEQnn;               // iInc   = Q1·!iEQn

endmodule
```

ועכשיו, אחרי שכתבנו את ה־DP ואת ה־CTL, נחבר את שניהם יחד:

```Verilog
`timescale 1ns/1ns

module counter #(parameter W=1) (
    output [W-1:0] out,  // Current counter value (cycles 1 → n → 1 → ...)
    input  [W-1:0] n,    // Upper bound of the cycle
    input  stop,         // Request to halt
    input  reset,        // Start / restart counting
    input  clk
);

    wire iLoad1, iInc, iEQn;

    counterCTL     stam1(iLoad1, iInc, iEQn, stop, reset, clk);
    counterDP #(W) stam2(out, iEQn, iLoad1, iInc, n, clk);

endmodule
```

מרגע הלחיצה על `reset`, הרכיב יספור אוטונומית: $1, 2, 3, \ldots, n, 1, 2, 3, \ldots$ בקצב השעון, עד שיגיע אות ה־`stop`. בסוף התהליך, היציאה `out` תקפא על הערך שבו עצרה, והמערכת פשוט תחכה ל־`reset` הבא.
