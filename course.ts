// הגדרות הקורס: הקובץ היחיד שחובה לערוך בקורס חדש. כל השאר (עיצוב, רכיבים,
// פריסה) מגיע מריפו הבסיס, mta-notes/quartz-hebrew, שנמשך ל-.theme/ בכל בנייה.

import { createSite } from "./theme/site"

const repository = "mta-notes/computer-architecture"

const site = await createSite({
  name: "מבנה המחשב",
  repository,
  baseUrl: "mta-notes.github.io/computer-architecture",
  // מעבד, על ענבר.
  icon: "cpu",
  color: "#b45309",

  hero: {
    eyebrow: "סיכום הקורס, סמסטר א' 2026",
    title: "מבנה המחשב,",
    titleAccent: "מהשער ועד המטמון.",
    lead: "מאלגברה בוליאנית ושערים לוגיים, דרך ורילוג ואסמבלי, ועד המעבד והמטמון. כל הסיכום, מחולק לנושאים ולעמודים קצרים.",
    primary: { text: "להתחיל לקרוא" },
    secondary: { text: "הקוד ב-GitHub", href: `https://github.com/${repository}`, icon: "github" },
  },
})

export default site.config
export const layout = site.layout
