---
title: Privacy Policy — Recibo
description: Privacy policy of the Recibo app for Android.
---

# Privacy Policy — Recibo

Last updated: 2026-11-12

This policy describes how the Android app **Recibo** (receipt-based expense tracking), developed by T.Dev, handles your data. *Une version française suit la version anglaise.*

In short: Recibo works fully offline without an account. An account (Sign in with Google) is optional and only needed to scan receipts automatically and to back up and sync your data to the cloud. When your monthly scans run out, you can choose to watch a video ad to get bonus scans: this optional feature uses Google AdMob, which collects data under Google's own terms (section 10). Apart from AdMob and the diagnostic data described in section 3, Recibo integrates no advertising or analytics SDK. We do not sell your data.

**Data controller:** Said Talbi (T.Dev). Contact: [talbidev@gmail.com](mailto:talbidev@gmail.com)

## 1. Data we collect

**Without an account**, everything you enter stays on your device: receipts (amount, currency, merchant, category, day, payment method, note, photo), budgets, categories, merchant classification rules and settings. Nothing is sent to us. Automatic scanning and video ads are not available without an account; manual entry remains fully available.

**With an account**, we process:

- **Account data, received from Google when you sign in** and stored by our authentication service (Supabase Auth): your email address, your full name, the URL of your profile photo and your Google account identifier, together with a unique Recibo account identifier.
- **Synced data:** your receipts (day, total amount, tax amount, currency, payment method, merchant, category, note, processing status, extraction confidence scores and suggested category), merchants, merchant classification rules, custom categories and budgets, together with creation, modification and deletion dates.
- **Receipt photos**, uploaded to private cloud storage as part of sync.
- **Scan usage:** a monthly counter of the number of automatic scans used by your account (a limited monthly allowance shown in the app).
- **Bonus scans from videos:** for each month, the number of bonus scans granted and used, and the number of videos watched on the current day; and, for each video, a record of the reward: a random one-time code issued by our service, the time it was issued and credited, the number of bonus scans credited and the transaction identifier sent by Google to confirm the reward.
- **Receipts sent for scanning:** when you scan or import a receipt, its image is sent to our extraction service to read the amount, merchant, date and so on (see section 3). Capturing and cropping the receipt happen on your device; only the receipt image is sent.
- **Technical logs of the extraction service:** time of the request, a truncated IP address (last part of an IPv4 address, last half of an IPv6 address masked), request size, response status, response time, a short irreversible fingerprint of your account identifier, the outcome of access checks (identity check, refusal reason, rate-limit decision), for bonus-scan requests the outcome and short irreversible fingerprints of the one-time code and of Google's transaction identifier, and technical error events of the scan counter or of the AI service (event name, error cause, status code). These logs never contain the image, the extracted data, your email address, your account identifier in clear, or the one-time code and transaction identifier in clear.

**Data collected by Google when you use video ads** is described in section 10.

**Data that stays on your device only, even with an account:** your preferences (display currency, language, scan reminder, onboarding state), the home-screen widget's state, budget alert history, and the state of financial advice cards.

## 2. Why we use it

- To provide the app: store, display and compute your expenses (all totals and statistics are calculated on your device).
- To read receipts automatically when you scan them.
- To back up your data and sync it between your devices when you are signed in.
- To enforce the monthly scan allowance and protect the service from abuse (rate limiting).
- To grant bonus scans after a video and make sure each video is credited only once.
- To diagnose errors in the extraction service.

**Legal bases:** performance of the service you request (account, sync, receipt reading, scan allowance, bonus scans); legitimate interest (abuse prevention, rate limiting, technical logs, diagnostics); your consent, where the law requires it, for video ads (section 10).

We do not use your data for advertising or profiling, or to train AI models, and we do not sell it. Google's use of the data its advertising SDK collects is described in section 10.

## 3. Storage and service providers

- **Supabase** (database, authentication, file storage) hosts your account, your synced data, your receipt photos, your scan counter and your bonus-scan records. The production project is hosted in the eu-central-1 region (Frankfurt, European Union). Data is encrypted in transit (TLS) and at rest (AES-256). Currently, our database has no managed backups: when your account is deleted, the deletion is final immediately. Privacy policy: <https://supabase.com/privacy>
- **Cloudflare** (Workers) runs the extraction service that receives a receipt image, forwards it for reading and returns the result. The image is not stored. The same service issues the one-time code for a video and receives Google's confirmation of the reward. Its technical logs (section 1) are kept for up to 7 days. Privacy policy: <https://www.cloudflare.com/privacypolicy/>
- **Anthropic** (Claude API) reads the receipt image and returns the extracted fields. Only the image and a fixed instruction are sent: no account identifier, email address or other data. Anthropic does not use this data to train its models and deletes it within 30 days, unless it must be kept to comply with the law or because it was flagged for abuse. Privacy policy: <https://www.anthropic.com/legal/privacy>
- **Google** provides Sign in with Google (through Android's Credential Manager) and the on-device document scanner (ML Kit, Google Play services) used to capture receipts. The scanner captures and crops the receipt on your device; the resulting image is then handled by Recibo as described above. During a scan, Google Play services (ML Kit Document Scanner) may collect diagnostic information and device identifiers (device model, operating system version, performance, error codes), under Google's privacy policy. Google also provides the video ads (AdMob) and the consent form (User Messaging Platform) described in section 10; for these, Google does not act on Recibo's behalf. Privacy policy: <https://policies.google.com/privacy>
- **Android backup** (Google): if you have Android backup turned on, Recibo's local database and settings may be included in your device backup (see section 6).

## 4. International transfers

Your account, synced data, receipt photos and bonus-scan records are hosted by Supabase in the European Union (Frankfurt). Cloudflare (global network), Anthropic (United States) and Google, including for video ads, may process data outside your country, under their respective data processing terms.

## 5. Retention

- **On your device:** until you delete it in the app, erase the app's data or uninstall the app.
- **In the cloud:** for as long as your account exists. A receipt you delete permanently has its photo removed from cloud storage; a minimal record of the deletion is kept so that your other devices also remove it, until your account is deleted.
- **Scan counter:** one row per month, kept until your account is deleted.
- **Bonus scans and video records:** kept for as long as your account exists and deleted with it. Bonus scans can only be used during the month they were credited.
- **Extraction service logs:** kept for up to 7 days.
- **Receipt images sent for scanning:** not stored by our extraction service; deleted by Anthropic within 30 days (see section 3).
- **Data collected by Google for video ads:** kept by Google under its own policies (section 10).
- **Backups:** currently, our database has no managed backups, so no copy of your cloud data remains in a backup after your account is deleted.

## 6. Security

- All traffic between the app and our services uses encrypted connections (HTTPS, TLS). The Supabase database and file storage are encrypted at rest (AES-256).
- Access rules in the database (row-level security) ensure that each account can only read and write its own data. Receipt photos are stored in a private bucket, never reachable by a public link. Bonus-scan records cannot be read or written by the app directly: only our extraction service handles them.
- A bonus scan is credited only after our service has verified Google's signed confirmation of the reward; what the app reports is never trusted on its own.
- On your device, receipt photos are stored in the app's private storage, never in your public gallery.
- Android cloud backup is limited to Recibo's database and settings, and only when the backup can be end-to-end encrypted (a screen lock is set); receipt photos and sign-in tokens are excluded. On Android 8.0 and 8.1, backup is turned off.
- The app contains no API key for the AI service: it is held only by our extraction service.

## 7. Your rights

Depending on where you live, you have the right to:

- **Access and portability:** all your data is visible in the app, and you can export your receipts as a CSV file (Receipts → Export → Export as CSV, which exports the current, filtered list; or select receipts → Export → Export as CSV). Photos are not included in the export.
- **Rectification:** edit any receipt, category, merchant or budget in the app.
- **Deletion:** delete individual items in the app. A deleted receipt (Delete on the receipt, or select receipts → Move to trash) goes to the trash (Settings → Trash), where you can restore it for 30 days; after that, it is permanently deleted, with its photo, the next time the app is opened. From the trash, Delete permanently erases it right away. You can also delete your account, in the app or on the web (section 8).
- **Objection and restriction:** you can stop all cloud processing at any time by signing out or deleting your account; the app keeps working locally.
- **Withdrawing consent to ads:** see section 10.

For any request, contact us (section 12). You may also lodge a complaint with your local data protection authority.

## 8. Deleting your account

- **In the app:** Settings → Delete my account (visible when signed in). You will be asked to sign in with Google again to confirm.
- **Without the app:** follow the instructions at <https://talbidev.github.io/recibo-delete-account/>.

Deleting your account permanently and immediately removes your account, all your synced data, your receipt photos stored in the cloud, your scan counter and your bonus-scan records (there is no backup from which they could be restored). The extraction service's technical logs (kept for up to 7 days) and the receipt images sent to Anthropic (kept for 30 days at most) expire on their own after the deletion, as described in section 5. Data collected by Google for video ads is not held by us and is not affected: see section 10. The data on your device is not touched: to remove it too, uninstall the app or clear its data in Android's system settings (Settings → Apps → Recibo → Storage → Clear data; the in-app entry Settings → Erase this device's data opens this screen).

## 9. Children

Recibo is not directed at children under 13, and we do not knowingly collect personal data from them.

## 10. Advertising: rewarded videos

**When videos are offered.** Only to signed-in users, and only when the monthly scans and the bonus scans are used up: in the message shown when a scan is refused for that reason, and in the menu used to add a receipt. Watching a video is optional and gives bonus scans. Videos are never shown during sync or exports, and never required to use the app: manual entry always remains available.

**Who processes the data.** Videos are provided by Google AdMob. Google and the advertising partners listed in Google's consent form are independent third parties that may process the data collected by the SDK for their own purposes (advertising, analytics, fraud prevention), under their own policies, and not on Recibo's behalf. In the European Economic Area, the United Kingdom and Switzerland, this processing follows the choices you make in that form. When the app loads or shows a video, the Google Mobile Ads SDK collects, according to Google: your device's IP address (which may be used to estimate its approximate location), your interactions with the ad (such as app launch, taps and video views), diagnostic and performance information about the app and the SDK, and device identifiers (the Android advertising ID, the app set ID and, where applicable, other identifiers related to signed-in accounts on the device). Recibo does not request access to your device's location, so no precise location is available to Google or its partners through Recibo. Limited ads, shown if you decline in Google's consent form, do not use your device's advertising ID (see Consent below). A video may be loaded in advance, as soon as it can be offered, before you choose to watch it.

**What Recibo does not send to Google.** No account identifier, no email address and no receipt data. To credit the reward, Google sends our service a signed confirmation containing the random one-time code issued for that video and a transaction identifier (section 1).

**Consent.** In the European Economic Area, the United Kingdom and Switzerland, ads are shown only after you make a choice in Google's consent form, which opens when you first tap the video button. If you decline, Google may still show limited ads. They are not personalized and do not use your device's advertising ID or other identifiers stored on your device, except for cookies or local storage that Google uses only to detect invalid traffic and fraud, under its own rules. Watching a video remains optional and can still give bonus scans, and manual entry remains available. You can review or withdraw your choice at any time in Settings → Ad privacy options (shown when this choice applies to you). Depending on your choices and your device's ad settings, Google may show personalized, non-personalized or limited ads.

**Your controls.** You can reset or delete your advertising ID in Android's settings (Ads section, under Google or Privacy depending on the device). Google's own data, including how long it keeps it, is managed by Google: see how Google uses information from apps that use its services, <https://policies.google.com/technologies/partner-sites>, and Google's privacy policy, <https://policies.google.com/privacy>.

**Bonus scans.** Bonus scans can be used only during the month they were credited and are lost at the monthly reset. The number of bonus scans per video, the number of videos per day and the availability of videos may change at any time without notice. Bonus scans already credited remain usable until the monthly reset.

## 11. Changes to this policy and to the service

We may update this policy. Changes will be posted on this page with a new "Last updated" date.

There is no limit on cloud storage today. If a limit is ever introduced, it will be announced at least 30 days in advance, and data you already have will never be deleted because of it.

## 12. Contact

Questions or requests: [talbidev@gmail.com](mailto:talbidev@gmail.com)

---

