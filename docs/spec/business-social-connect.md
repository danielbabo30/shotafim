# חיבור רשתות חברתיות לעסק (מפרסם)

## מטרה
מפרסם יכול לחבר את הרשתות החברתיות של העסק (OAuth אמיתי, כמו יוצר) ולבחור אם להציג כל ערוץ מחובר לאחרים. ברירת המחדל: **מוסתר**.

## שינויי סכמה (מיגרציה `20261129100058_business_social_channels`)
- `BusinessSocialConsent` (`businessId+platform` unique, `consentedAt`, `ipAddress`) — הסכמה לפני חיבור; נשמרת גם אחרי ניתוק.
- `BusinessChannel` (`businessId+platform` unique; `handle`, `channelUrl`, `followersCount`, `isChannelVerified`, `lastSyncedAt`, שדות OAuth: `externalAccountId`, `oauthRefreshTokenEnc` (AES-256-GCM), `oauthScope`, `oauthTokenUpdatedAt`) + `isPublic Boolean @default(false)`. onDelete Cascade מ-`BusinessProfile`.
- `BusinessProfile.socialLinks` (3 קישורים ידניים) ללא שינוי.

## זרימה
1. מסך `/dashboard/settings`, סקציית "פרופיל מפרסם" -> כרטיס "רשתות חברתיות" (`brand-channels.tsx` על `SocialConnectGrid mode="brand"`).
2. תיבת הסכמה לכל פלטפורמה -> `recordBusinessSocialConsent` (פייסבוק+אינסטגרם נרשמים יחד).
3. כפתור חיבור -> `/api/connect/<youtube|facebook>?as=brand`. ללא `as`: לפי התפקיד הפעיל. משתמש בלי התפקיד המבוקש -> הפניה ל-`/dashboard`.
4. ה-start בודק הסכמה בטבלה התואמת, ושומר עוגיית state בפורמט `<state>.<mode>.<HMAC(state.mode.userId)>` (חתימה עם `OAUTH_TOKEN_SECRET`). ה-callback קורא את היעד (creator/brand) **רק** מהעוגייה החתומה, מאמת שה-userId תואם, בודק הסכמה שוב, ועושה upsert לטבלה הנכונה (`src/lib/connect-target.ts`). ביצירה `isPublic=false`; בחיבור מחדש `isPublic` נשמר.
5. ניתוק: `deleteBusinessChannel` (בדיקת בעלות; ביטול טוקן מול גוגל ליוטיוב). מתג נראות: `setBusinessChannelVisibility` (`updateMany` עם `businessId` של המשתמש ב-where, כלומר ללא IDOR; rate limit 60/10 דק').
6. התנהגות היוצר לא השתנתה (ללא `?as` מתקבל `creator` לפי התפקיד הפעיל/היחיד).

## מה מוצג לאחרים
עמוד `/dashboard/businesses/[businessId]` (נגיש ליוצרים/בעלי שטחים) מציג ערוצים עם `isPublic=true` בלבד: פלטפורמה, שם הערוץ (קישור), מספר עוקבים. ה-fetcher `getBusinessDetail` משתמש ב-`select` מפורש (לעולם לא `oauthRefreshTokenEnc`/`externalAccountId`). אין fetcher אחר שקורא `BusinessChannel` מלבד `getSettingsData` (בעל העסק בלבד).

## דרישות פרודקשן
- YouTube (Google Cloud): redirect URI `https://bridgead.co.il/api/connect/youtube/callback`.
- Meta: redirect URI `https://bridgead.co.il/api/connect/facebook/callback`. כל עוד האפליקציה במצב פיתוח, רק testers/developers רשומים יכולים להתחבר.
- משתנים: `YOUTUBE_OAUTH_CLIENT_ID/SECRET`, `FACEBOOK_OAUTH_CLIENT_ID/SECRET`, `FACEBOOK_LOGIN_CONFIG_ID` (אופציונלי), `OAUTH_TOKEN_SECRET`.
- הרצת `prisma migrate deploy` בפרודקשן.

## מגבלות
- TikTok/LinkedIn "בקרוב". אינסטגרם מחובר דרך עמוד פייסבוק עסקי.
- פייסבוק: אין ביטול הרשאה אוטומטי בניתוק. מספרי עוקבים נמשכים בעת החיבור בלבד (אין סנכרון תקופתי).
- Rate limit בזיכרון (instance יחיד).
