# ניקוי נתוני בדיקה (QA / E2E / POC) מה-DB — 2026-11-26

בוצע באישור מפורש של המשתמש. תהליך: dry-run (קריאה בלבד) -> גיבוי JSON -> מחיקה בטרנזקציה אחת (`prisma.$transaction`, מחיקה לפי רשימות מזהים מפורשות, לא `deleteMany` רחב) -> אימות. לא הורצו `migrate reset` / `db push`. לא נגעו בקוד הריפו; לא בוצע commit.

## גיבוי
`/private/tmp/claude-501/-Users-danielbabo-Desktop---------------/c2cb5b98-9538-46c6-822d-3067ba2f1bbc/scratchpad/cleanup/backup-20261126T210940.json` (93KB, כולל שורות תלויות: הודעות, בקשות, תוכנית, תחנות, הזמנות, התראות פלאגין ועוד; `apiKeyEnc` של האתרים כמות שהוא).
ספירות לפני/אחרי: `counts-before.json`, `counts-after.json` באותה תיקייה. הסקריפט: `cleanup.mjs`.

## מה נמחק (ספירות ישירות מהטרנזקציה + ספירות כלליות לפני -> אחרי)

| טבלה | נמחק | לפני -> אחרי | זיהוי |
| --- | --- | --- | --- |
| Campaign | 17 | 44 -> 27 | כותרת עם `QA` / `שריון —` / `e2e` ו-createdAt >= 2026-11-25 (15 קמפייני QA מ-11-25, ו-2 קמפייני "e2e-poc קמפיין שותפות" `cmwxvfl3k…`, `cmwxvfz6i…`) |
| CampaignApplication (cascade) | 9 | 20 -> 11 | כולל בריף INVITED `cmwwkuicq…` ו-3 הצעות INVITED/REJECTED שריון, הצעות ACCEPTED של QA past / QA-ADSPACE / ניוזלטר, והצעת e2e-poc |
| CampaignPartnerTerms (cascade) | 2 | 3 -> 1 | |
| Contract | 4 | 30 -> 26 | `cmwwky135…` (QA-ADSPACE), `cmwwkzgwc…` (QA past), `cmwwmblqc…` (ניוזלטר), `cmwxvk4x4…` (e2e-poc) — שלושה AWAITING_ESCROW וה-ACTIVE של POC |
| PartnerProgram (cascade) | 1 | 2 -> 1 | `cmwxvk50s…` (BG4BMCPY / 5NTS90) |
| PayoutCheckpoint (cascade) | 2 | 4 -> 2 | של BG4BMCPY בלבד |
| AdSpaceBooking (cascade) | 2 | 11 -> 9 | שריונות RESERVED של `cmwwky135…` ו-`cmwwmblqc…` |
| AdSpaceAsset | 2 | 24 -> 22 | `QA-ADSPACE edited` (`cmwwkqufv…`), `QA-ADSPACE two` (`cmwwl42m8…`, מאורכב); + AdSpaceAssetCategory (cascade) 1 |
| TrackedSite | 6 | 7 -> 1 | `http://a.b`, `QA-Shop.co.il`, `qa-shop.co.il`, `e2e-wp-test`, `e2e-wp-test2` (עסק dev@), `e2e-poc-shop` |
| AttributedOrder (cascade מהאתרים) | 12 | 12 -> 0 | 7 על תוכנית ה-seed (externalOrderId 16,18,19,20,21,24,25 מאתר e2e-wp-test2) + 5 על BG4BMCPY (22-26) |
| PluginAlert (cascade) | 5 | 5 -> 0 | 4 DEACTIVATED + 1 WEBHOOK_MISMATCH, כולם של e2e-wp-test2 |
| AffiliateClick | 12 + 1 (cascade) | 27 -> 14 | 12 על `BGSEED10WI` עם createdAt >= 2026-11-26T14:50Z ו-`landingUrl` ב-`http://127.0.0.1:9400`; 1 על BG4BMCPY נמחק ב-cascade. 14 קליקי ה-seed מ-2026-09-03 נשארו |
| Transaction | 17 | 24 -> 7 | 7 על חוזה POC + 10 (7 ACCRUAL + 3 REVERSAL) על חוזה ה-seed `cmtlhlqky…` מ-2026-11-26 14:52–14:57Z (נוצרו מקליטת ההזמנות). לחוזה ה-seed לא היו עסקאות לפני הבדיקות. 7 העסקאות שנותרו הן על חוזים אחרים ולא נגעו |
| Conversation | 1 | 4 -> 3 | חדר חוזה POC; + Message 2 (cascade, "e2e-poc: ...") ו-ConversationParticipant 2 |
| Notification | 49 | 171 -> 122 | כל ההתראות מסוג COMMISSION_ACCRUED / TRACKING_OFFLINE מ-2026-11-26T14:50Z ואילך (ל-dev, יוצר ה-seed, brand1, creator.daniel) — כולן בחלונות ה-E2E |
| LegalConsent | 2 | 22 -> 20 | PARTNERSHIP_AGREEMENT של brand1 / creator.daniel מ-2026-11-26T18:17Z |
| AuditLog | 1 | 1 -> 0 | `partnerProgram.activatedForPoc` |

עדכון (לא מחיקה): `BusinessProfile.description` של brand1 (`cmtj47hky00546rk9mi512ib2`) הוחזר מ-"רשת אופנת נשים עכשווית — מותג" ל-"רשת אופנת נשים עכשווית" (הסיומת ` — מותג` נוספה בבדיקות, updatedAt 2026-11-25T20:36Z). הערך הקודם בגיבוי (`businessProfileBefore`).

## מה דולג ולמה
- קמפיין `cmtjzj85s…` "שריון — שלט גשר — כניסה צפונית לחיפה" — נוצר 2026-09-02, לפני חלון ה-QA (לא חד-משמעי) — לא נמחק.
- נכס `cmtk9gmqw…` "מסך QA — אחרי עריכה" — נוצר 2026-09-02, ישן — לא נמחק.
- `TrackedSite` `seed-shop.bridgead.co.il` (DEACTIVATED, 2026-09-03) — seed. לא נגעתי.
- תוכנית `BGSEED10WI` / קופון `NOA37`, חוזה וקמפיין ה-seed, 14 קליקי ה-seed, 2 תחנות ה-seed — נשארו.
- משתמשים: לא נמחק אף User. `dev-pending@bridgead.local` (PENDING_ONBOARDING, roles BRAND) ו-`dev@bridgead.local` נשארו בהוראה. `dev@`: roles = BRAND, CREATOR, AD_SPACE_OWNER, ADMIN, activeRole = BRAND (נראה תקין; לא שיניתי).
- לא נחסמה אף מחיקה ב-FK Restrict (הסדר: התראות/עסקאות/שיחות -> אתרים -> חוזים -> קמפיינים -> נכסים).
- נכסי מדיה (MediaAttachment): לא נוצרו בחלון, לא נמחקו. קבצי תמונה/העלאה שהנכסים מפנים אליהם (אם היו) לא נבדקו בדיסק.

## אימות
- תוכנית `BGSEED10WI`: status ACTIVE, `drainedILS = 0`, 14 קליקים (כולם seed), 0 הזמנות — סכומי העמלה חזרו למצב לפני הבדיקות. אין Transaction על חוזה ה-seed.
- נותרו ב-DB: TrackedSite אחד (seed), 0 PluginAlert/AttributedOrder, 0 AuditLog.
- דשבורדים אחרי הניקוי (שרת dev על https://localhost:3000, `/dev/login`, cookie jars זמניים שנמחקו): brand1 — `/dashboard`, `/dashboard/campaigns`, `/dashboard/plugin`, `/dashboard/messages`, `/dashboard/settings` = 200; creator.daniel — `/dashboard`, `/dashboard/campaigns`, `/dashboard/earnings` = 200; space-board — `/dashboard`, `/dashboard/assets`, `/dashboard/bookings` = 200. לא נוצרו שגיאות (חלק מהנתיבים מחזירים 200 אחרי redirect ל-/dashboard לפי תפקיד).
- חיפוש שאריות: אין קמפיינים/נכסים עם `QA`/`e2e`/`שריון —` מלבד שני הפריטים הישנים שדולגו.

## קבצים מחוץ ל-DB
- נמחק: `scratchpad/pw/pairing.txt` (קוד צימוד); קבצי העזר שיצרתי בניקוי (cookie jars, `verify.sh`, קבצי `_tmp_*.mjs` מהשורש — אומת שאין קבצי `_tmp_*` בריפו, `git status` נקי).
- נשאר (דיווח בלבד): `scratchpad/wp-e2e` 576MB (סביבת WordPress, Playground רץ על 9400), `scratchpad/poc-app` 1.7GB (עותק פרויקט), `scratchpad/pw` 20MB (סקריפטי Playwright + צילומי מסך). `tasks` לא נגעו. WordPress על 9400 לא שונה.
- הערה: ה-WP המקומי עדיין מצומד לאתר `e2e-poc-shop` שנמחק מה-DB — heartbeat/הזמנות ממנו ייכשלו (401) עד שיופסק, זה צפוי.
