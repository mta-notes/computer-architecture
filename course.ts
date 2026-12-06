// הגדרות הקורס: הקובץ היחיד שחובה לערוך בקורס חדש. כל השאר (עיצוב, רכיבים,
// פריסה) מגיע מריפו הבסיס, mta-notes/course-kit, שנמשך ל-.theme/ בכל בנייה.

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
    lead: "מאלגברה בוליאנית ושערים לוגיים, דרך ורילוג ואסמבלי, ועד המעבד והמטמון. כל הסיכום, מחולק לנושאים ולעמודים קצרים.",
  },
})

export default site.config
export const layout = site.layout
