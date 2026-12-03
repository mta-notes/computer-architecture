---
title: "מעבר בין הרכיבים"
group: "ארכיטקטורת מחשבים"
topic: 3
description: "המעבר בין הזיכרון החיצוני לבין ה־RAM, המעבר בין ה־RAM לרגיסטרים"
aliases: ["3-architecture/02-moving-between-components"]
---

כמו שראינו בפרק [[3-architecture/18-basic-components#1.1 רגיסטרים|הקודם]], כל המידע נשמר בזיכרון החיצוני. כשרוצים לעבוד על התוכנית אז היא עוברת ל־RAM ומה־RAM היא עוברת לגריסטרים.

מקסים, רק שיש בעיה אחת קטנה: **הזיכרון החיצוני איטי מאוד ביחס לRAM וה־RAM איטי מאוד ביחס לרגיסטרים.** 

וזאת בעיה, אפילו בעיה רצינית.

תחשבו על המחשב שלכם בתור מסעדת מישלן יוקרתית (המשל של מסעדה הולך להישאר איתנו למשך הרבה פרקים, סליחה מראש אם זה יעשה אתכם רעבים). המעבד הוא השף, שמסוגל לחתוך, לקצוץ ולבשל במהירות מטורפת. קרש החיתוך הוא הרגיסטרים - כל מה שנמצא עליו מוכן לעבודה מיידית ברגע זה. המקרר הגדול שבקצה המטבח הוא ה־RAM, והסופרמרקט שנמצא בעיר אחרת הוא הזיכרון החיצוני.

לא משנה כמה אתם מהירים ועוצמתיים כשפים, אם בכל פעם שחסרה לכם עגבנייה אתם צריכים לחכות שמישהו ייסע לסופרמרקט, יפרוק את הסחורה למקרר, ורק אז יגיש לכם אותה לקרש החיתוך - אתם הולכים לבלות את רוב המשמרת שלכם בהמתנה מתסכלת.

בדיוק אותו הדבר קורה במחשב. זה נכון שהמעבד עובד במהירות מסחררת ויכול לבצע מיליארדי חישובים בשנייה, אבל אם הוא נאלץ להמתין "נצח" (במונחי זמן מחשב) עד שהנתונים יטפסו למעלה מהזיכרון החיצוני ל־RAM ומה־RAM לרגיסטרים, רוב הפוטנציאל שלו מתבזבז. המעבד פשוט יישב, בלי לעשות כלום, ויחכה למידע.

טוב, אז הבנו את הבעיה. 

מה הפתרון? איך ניצור תחושה שהכל נגיש ומהיר, למרות כל המידע נמצא רחוק? איך נצמצם את זמן ההמתנה של השף, בלי לבנות סופרמרקט שלם בתוך המטבח?

## 2.1 המעבר בין הזיכרון החיצוני לבין ה־RAM

<div style="display:flex;align-items:center;justify-content:center;gap:12px;padding:20px;font-family:Arial,sans-serif;background:#f8fafc;border-radius:12px;border:1px solid #e2e8f0;">
  <div style="box-sizing:border-box;width:120px;background:#f8fafc;border:2px solid #e2e8f0;border-radius:8px;padding:10px 8px;font-size:14px;font-weight:bold;color:#cbd5e1;text-align:center;">רגיסטרים</div>
  <span style="font-size:22px;color:#e2e8f0;">↔</span>
  <div style="box-sizing:border-box;width:190px;background:#dcfce7;border:2px solid #22c55e;border-radius:8px;padding:10px 8px;font-size:14px;font-weight:bold;color:#166534;text-align:center;">זיכרון ראם</div>
  <div style="display:flex;flex-direction:column;align-items:center;">
    <span style="font-size:24px;color:#23273D;line-height:1.2;">↔</span>
  </div>
  <div style="box-sizing:border-box;width:260px;background:#dbeafe;border:2px solid #3b82f6;border-radius:8px;padding:10px 8px;font-size:14px;font-weight:bold;color:#1e40af;text-align:center;">זיכרון חיצוני</div>
</div>

תחשבו על מלצר שעובד במסעדה עם 1,000 לקוחות, והוא צריך לחלק לכולם צלחות. 

הוא יכול להביא מהמטבח צלחת אחת, למסור אותה ללקוח הראשון, ואז לחזור חזרה למטבח בשביל להביא צלחת נוספת, ולמסור אותה ללקוח השני, וכך הלאה. כל פעם, הוא ילך למטבח, יחזיק צלחת אחת, וימסור אותה ללקוח אחד.

אם הוא יהיה חכם, הוא יוכל לקחת מהמטבח מגש, על המגש לשים 50 צלחות, וככה להסתובב בין הלקוחות ולמסור להם צלחות. בשיטה הזאת, הוא יצטרך לחזור למטבח כל 50 צלחות, שזה הרבה יותר מהיר מאשר ללכת את כל הדרך למטבח עבור כל צלחת.

ואם המלצר יהיה עוד יותר חכם, הוא יכול לְסַנְגֵ'ר את אחד מעובדי המטבח, שבזמן שהוא יחלק צלחות בחוץ, עובד המטבח יכין לו מגשים מסודרים עם צלחות עליהם. ככה, המלצר יחסוך את הזמן של הכנת המגשים. הוא יוכל להיכנס למטבח לרגע אחד, לקחת את המגש המוכן, וישר לצאת החוצה להמשיך לחלק צלחות.

וזה בדיוק הרעיון שאנחנו הולכים לעשות כאן: כשאני ניגש לזיכרון החיצוני, אני לא מביא ממנו פקודה אחת, ואז עוד אחת, ואז עוד אחת. חבל על הזמן. הזיכרון החיצוני נותן לנו "דף" או כמה "דפים" (נלמד בקורס מערכות הפעלה שכל תוכנית מחולקת לכמה דפים). כך, במקום לפנות לדיסק האיטי עבור כל פריט מידע בנפרד, מובאת כמות גדולה של נתונים ופקודות יחד אל ה־RAM. 

בזמן שהמעבד רץ ומתעסק בדפים שכבר זמינים עבורו ב־RAM, מערכת ההפעלה עובדת ברקע ומביאה את הדפים הבאים בתור מהזיכרון החיצוני. המנגנון שאחראי להבאת הדפים החדשים נקרא "מנגנון הדפדוף", הוא מאוד מתוחכם, ואנחנו נלמד עליו בקורס מערכת ההפעלה.

למקרה שהמשל לא היה מובן, בואו נעשה סדר:

- **המטבח:** הוא הזיכרון החיצוני.
- **הלקוחות:** הם זיכרון ה־RAM.
- **הצלחות:** הן הפקודות והנתונים (Data) שהתוכנה צריכה כדי לעבוד.
- **המגש:** הוא ה"דף" (Page), שמכיל הרבה פקודות ונתונים, שעוברים יחד מהזיכרון החיצוני ל־RAM.  
- **עובד המטבח:** זו מערכת ההפעלה (OS), שעובדת קשה ברקע כדי להכין למעבד את "דף" המידע הבא שהוא יצטרך.

עכשיו כשאנחנו מבינים קצת איך המידע מועבר, נוכל להבין שני דברים בסיסיים לגבי המחשב שלנו:

1. בזמן פתיחת תוכנה כבדה, בשניות הראשונות המחשב עלול קצת להיתקע. זה קורה כי המעבד נתקל במצב שנקרא Page Fault, או בעברית: חוסר דף. הוא מחפש מידע ב־RAM ולא מוצא אותו, אז הוא שולח את מערכת ההפעלה לרוץ לזיכרון החיצוני ולהביא את הדף המתאים. אבל ברגע שהדפים הראשונים כבר בפנים, מנגנון הדפדוף מספיק חכם כדי לנחש את הדפים הבאים שתצטרכו, והוא דואג להביא אותם ברקע. לכן, ברגע שהתוכנה שעובדים איתה כבר נפתחה - היא רצה כמעט בלי להיתקע.

2. בזכות מנגנון הדפדוף אפשר להריץ תוכנות שגדולות בהרבה מנפח ה־RAM הפיזי שיש  במחשב. תחשבו על זה, היום יש תוכנות ומשחקים ענקיים שיכולים לתפוס 40GB, ואפילו יותר. מצד שני, ברוב המחשבים הממוצעים יש "רק" 8GB או 16GB של זיכרון RAM. בזכות מנגנון הדפדוף, מערכת ההפעלה לא מנסה לדחוף את כל ה־40 גיגה לתוך ה־RAM בבת אחת. היא טוענת רק את ה"דפים" הספציפיים שהתוכנה צריכה ממש עכשיו.

> [!example] לסיכום
> -  הזמן שלוקח לזיכרון החיצוני לשלוח מידע הוא ארוך. לכן, עדיף להביא "דף" שמכיל הרבה פקודות, מאשר ללכת מיליון פעם בשביל כל פקודה בנפרד.
> - כאשר התוכנית זקוקה למידע שאינו נמצא ב־RAM, מערכת ההפעלה מביאה את הדף החסר מהזיכרון החיצוני.
> - בזמן שהמעבד עובד על הדף שנמצא ב־RAM, מערכת ההפעלה מכינה באמצעות מנגנון הדפדוף את הדפים הבאים שכנראה נצטרך, כדי לזרז עוד יותר את התהליך.

## 2.2 המעבר בין ה־RAM לרגיסטרים

<div style="display:flex;align-items:center;justify-content:center;gap:12px;padding:20px;font-family:Arial,sans-serif;background:#f8fafc;border-radius:12px;border:1px solid #e2e8f0;">
  <div style="box-sizing:border-box;width:120px;background:#fee2e2;border:2px solid #ef4444;border-radius:8px;padding:10px 8px;font-size:14px;font-weight:bold;color:#991b1b;text-align:center;">רגיסטרים</div>
  <div style="display:flex;flex-direction:column;align-items:center;">
    <span style="font-size:24px;color:#293D23;line-height:1.2;">↔</span>
  </div>
  <div style="box-sizing:border-box;width:190px;background:#dcfce7;border:2px solid #22c55e;border-radius:8px;padding:10px 8px;font-size:14px;font-weight:bold;color:#166534;text-align:center;">זיכרון ראם</div>
  <span style="font-size:22px;color:#e2e8f0;">↔</span>
  <div style="box-sizing:border-box;width:260px;background:#f8fafc;border:2px solid #e2e8f0;border-radius:8px;padding:10px 8px;font-size:14px;font-weight:bold;color:#cbd5e1;text-align:center;">זיכרון חיצוני</div>
</div>

בתת־הפרק [[#2.1 המעבר בין הזיכרון החיצוני לבין ה־RAM|הקודם]] שיבחנו את ה־RAM ואמרנו שהוא מאוד מהיר ביחס לזיכרון החיצוני. אבל צריך לזכור שמהירות היא דבר יחסי, ואם מסתכלים על ה־RAM ביחס לרגיסטרים - מגלים שה־RAM ממש, אבל ממש איטי. 

הרגיסטרים יגידו ל־RAM: "תביא, תביא, תביא, תביא", ה־RAM לא יעמוד בקצב, ולכן הרגיסטרים יחכו, יחכו, יחכו ויחכו. כל המערכת תהיה במצב של "המתנה" עד שה־RAM יזיז ת'עצמו ויביא את הפקודות הבאות בתור. אם, נניח, הרגיסטרים מסוגלים לעשות 100 פעולות בשנייה וה־RAM מסוגל לעשות פעולה אחת בשנייה, מה שיקרה זה שהמעבד יבזבז 99 מחזורי שעון רק בהמתנה.

אז איך נגשר על הפער הזה? 

כזכור, על הפער בין הזיכרון החיצוני ל־RAM גישרנו באמצעות חלוקה לדפים ומנגנון דפדוף מתוחכם. בצורה מאוד לא מפתיעה, על הפער בין ה־RAM לבין הרגיסטרים נגשר באופן דומה, אבל רגע לפני שנבין איך המנגנון עובד, נצטרך להכיר שני מושגים חדשים: DRAM ו־SRAM.

ה־**DRAM** (D עבור Dynamic) מורכב רק מטריניסטור אחד ו"קַבָּל" שזה כוס שמתמלאת בחשמל ודולפת לאט לאט עד שנגמר לה החשמל. היתרונות: ה־DRAM זול וקטן ולכן דורש פחות חשמל ופחות מקום. החסרונות: הקַבָּל מסוגל לשמור מידע למשך 60 מילי־שניות, לכן חייבים כל הזמן לעשות ריפרש, כלומר לכתוב מחדש את המידע שנמצא שם, בזמן שהוא פחות מ־60 מילי־שניות, אחרת המידע שהיה שם ימחק. חוץ מזה, בגלל שיש ל־DRAM ממש מעט חשמל, בכל פעם שקוראים את הערך מתוכו - נגמר לו החשמל, ולכן חייבים לעשות מיד לאחר מכן כתיבה, בשביל לא לאבד את המידע.

ה־**SRAM** (S עבור Static) מורכב משישה טרנזיסטורים והוא יודע להכיל מידע על ביט בודד. יתרון: ה־SRAM יותר מהיר מה־DRAM פי 100! אבל לא הכל וורד, ויש ל־SRAM גם חסרונות: דבר ראשון, הוא צורך 6 טרנזיסטורים לכל ביט (במקום טרנזיסטר אחד כמו ב־DRAM), ולכן הוא יקר מאוד לייצור. דבר שני, הוא תופס הרבה יותר שטח פיזי.

תכל'ס, לא באמת צריך לדעת את כל הפרטים הטכניים על איך DRAM ו־SRAM עובדים, אלא רק צריך לדעת באופן כללי שה־DRAM זול ואיטי וה־SRAM מהיר ויקר.

היינו מאוד שמחים שה־RAM במחשב שלנו יהיה מסוג SRAM, כי הוא מהיר פי 100 מה־DRAM. אבל זה לא פרקטי. אנחנו לא יכולים להרשות לעצמנו לבנות זיכרון RAM שלם של 8GB או 16GB מ־SRAM, כי הוא מאוד יקר...

לכן, בפועל, ה־RAM במחשב שלנו הוא מסוג **DRAM**, כי הוא זול יחסית ומאפשר לדחוס המון נפח בשטח קטן.

אז מה? נוותר על ה־SRAM לגמרי? לא חבל? 

הפתרון שמצאו הוא לשים כמות קטנה מאוד של SRAM (כמה מגה־בייטים בודדים) במעבר בין הRAM לבין הרגיסטרים. שכבת הביניים הזאת נקראת Cache, ובעברית: **מטמון**.

אנחנו הולכים להקדיש עוד פרק שלם [[3-architecture/22-cache-structure#מה צריך לשמור בתוך המטמון?|בהמשך]] על מבנה המטמון, ושם נבין לעומק איך הוא עובד. אבל כבר עכשיו אפשר להבין את הרעיון הכללי: ה־RAM איטי, המטמון מהיר. רוב הזמן המידע שהרגיסטר צריך יהיה במטמון, שהוא מהיר יותר מה־RAM, וככה חסכנו זמן. אם אתם לא מבינים את זה עד הסוף, אל תדאגו, אני הולך לחפור לכם על זה בהמשך, ואז זה יהיה ברור יותר.

<div style="display:flex;align-items:center;justify-content:center;gap:12px;padding:20px;font-family:Arial,sans-serif;background:#f8fafc;border-radius:12px;border:1px solid #e2e8f0;">
  <div style="box-sizing:border-box;width:120px;background:#fee2e2;border:2px solid #ef4444;border-radius:8px;padding:10px 8px;font-size:14px;font-weight:bold;color:#991b1b;text-align:center;">רגיסטרים</div>
  <span style="font-size:22px;color:#94a3b8;">↔</span>
  <div style="box-sizing:border-box;width:138px;background:#ffedd5;border:2px solid #f97316;border-radius:8px;padding:10px 8px;font-size:14px;font-weight:bold;color:#c2410c;text-align:center;">L1</div>
  <span style="font-size:22px;color:#94a3b8;">↔</span>
  <div style="box-sizing:border-box;width:190px;background:#dcfce7;border:2px solid #22c55e;border-radius:8px;padding:10px 8px;font-size:14px;font-weight:bold;color:#166534;text-align:center;">זיכרון ראם</div>
  <span style="font-size:22px;color:#e2e8f0;">↔</span>
  <div style="box-sizing:border-box;width:260px;background:#f8fafc;border:2px solid #e2e8f0;border-radius:8px;padding:10px 8px;font-size:14px;font-weight:bold;color:#cbd5e1;text-align:center;">זיכרון חיצוני</div>
</div>

כאמור, המטמון הראשון יותר מהיר מה־RAM, אבל האמת שזה עדיין לא מספיק מהיר. יש עוד מקום לשיפור. אז מה נעשה? נוסיף עוד מטמון, יותר קטן ויותר מהיר מהמטמון הקודם. לעבור דרך שני מטמונים משפר עוד יותר את המהירות, אבל... זה עדיין לא מספיק. אז נעשה את אותו הדבר פעם שלישית! נוסיף מטמון עוד יותר קטן ועוד יותר מהיר, והוא כבר מגיע למהירות של הרגיסטרים.

אנחנו נקרא לשלושת המטמונים בקיצור L1 L2 L3.

<div style="display:flex;align-items:center;justify-content:center;gap:12px;padding:20px;font-family:Arial,sans-serif;background:#f8fafc;border-radius:12px;border:1px solid #e2e8f0;">
  <div style="box-sizing:border-box;width:120px;background:#fee2e2;border:2px solid #ef4444;border-radius:8px;padding:10px 8px;font-size:14px;font-weight:bold;color:#991b1b;text-align:center;">רגיסטרים</div>
  <span style="font-size:22px;color:#94a3b8;">↔</span>
  <div style="box-sizing:border-box;width:138px;background:#ffedd5;border:2px solid #f97316;border-radius:8px;padding:10px 8px;font-size:14px;font-weight:bold;color:#c2410c;text-align:center;">L1</div>
  <span style="font-size:22px;color:#94a3b8;">↔</span>
  <div style="box-sizing:border-box;width:155px;background:#fef9c3;border:2px solid #eab308;border-radius:8px;padding:10px 8px;font-size:14px;font-weight:bold;color:#854d0e;text-align:center;">L2</div>
  <span style="font-size:22px;color:#94a3b8;">↔</span>
  <div style="box-sizing:border-box;width:172px;background:#ecfccb;border:2px solid #84cc16;border-radius:8px;padding:10px 8px;font-size:14px;font-weight:bold;color:#3f6212;text-align:center;">L3</div>
  <span style="font-size:22px;color:#94a3b8;">↔</span>
  <div style="box-sizing:border-box;width:190px;background:#dcfce7;border:2px solid #22c55e;border-radius:8px;padding:10px 8px;font-size:14px;font-weight:bold;color:#166534;text-align:center;">זיכרון ראם</div>
  <span style="font-size:22px;color:#e2e8f0;">↔</span>
  <div style="box-sizing:border-box;width:260px;background:#f8fafc;border:2px solid #e2e8f0;border-radius:8px;padding:10px 8px;font-size:14px;font-weight:bold;color:#cbd5e1;text-align:center;">זיכרון חיצוני</div>
</div>

הגענו למסקנה [[#2.1 המעבר בין הזיכרון החיצוני לבין ה־RAM|בתת־נושא הקודם]] שכדאי מאוד להעביר בלוקים גדולים של מידע. לכן בין הזיכרון החיצוני ל־RAM, לא העברנו פקודה אחת, אלא "דפים" שלמים. 

ומה לגבי המעבר בין ה־RAM למטמון? ובין מטמון אחד לשני?

אז בגלל שהמטמון הרבה יותר קטן מה־RAM (כי כזכור, SRAM הוא יקר לייצור ותופס יותר שטח), אנחנו לא יכולים להעביר אליו "דף" שלם ועצום, ולכן אנחנו מביאים יחידות קטנות יותר שנקראות Blocks, ובעברית: בלוקים. 

> [!example] לסיכום
> - הזיכרון RAM מסוג DRAM והזיכרון מטמון מסוג SRAM.
> - ישנם שלושה מטמונים, אחד אחרי השני, בין הזיכרון RAM לבין הרגיסטרים. 
> - כמו שאנחנו טוענים דפים מהזיכרון החיצוני ל־RAM, כך אנחנו מעתיקים בלוקים של פקודות ונתונים מה־RAM אל זיכרון המטמון.
