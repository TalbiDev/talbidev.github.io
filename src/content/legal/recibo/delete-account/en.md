---
title: Delete your Recibo account
description: How to delete your Recibo account, from the app or by email, and what is deleted.
---

# Delete your Recibo account

Last updated: 2026-10-26

This page explains how to delete your account in **Recibo**, the Android receipt-based expense tracking app developed by T.Dev. *Une version française suit la version anglaise.*

## 1. Delete from the app

1. Open Recibo and go to **Settings**.
2. Tap **Delete my account** ("Permanent deletion of the account and its cloud data"). This entry is shown only when you are signed in.
3. Read the explanation and tap **Continue**.
4. Confirm your identity: **Sign in again with Google**, using the same Google account.
5. Tap **Permanently delete my account**.

The deletion is immediate. If it fails (no network, server error), nothing is deleted and you can try again.

## 2. Delete without the app

Send an email to [talbidev@gmail.com](mailto:talbidev@gmail.com?subject=Recibo%20account%20deletion):

- **from the email address of the Google account** you use to sign in to Recibo (so we can confirm the request comes from the account holder);
- with the subject **Recibo account deletion**.

We process requests within **30 days at most** and confirm by email once the deletion is done.

## 3. What is deleted

- Your Recibo account (sign-in identity received from Google: email address, full name, profile photo URL and Google account identifier, plus your Recibo account identifier).
- All your data synced to the cloud: receipts, merchants, merchant classification rules, custom categories and budgets, including records of receipts you had already deleted.
- Your receipt photos stored in the cloud.
- Your monthly scan counter.

## 4. What is not kept

We do not keep a copy of your account or of your synced data once the deletion is complete. Currently, our database has no managed backups, so no backup could restore them: the deletion is final immediately. The only remaining traces, which expire on their own after the deletion, are:

- the extraction service's technical logs, which contain a short irreversible fingerprint of your account identifier and a truncated IP address (never your images, your receipt data, your email address or your account identifier in clear), kept for up to 7 days;
- receipt images you sent for scanning, which the AI provider (Anthropic) keeps for 30 days at most, unless it must keep them to comply with the law or because they were flagged for abuse.

## 5. Data on your device

Deleting your account does **not** delete the data on your phone: your receipts, budgets and categories remain available on the device and the app keeps working without an account. To remove them as well, either:

- uninstall Recibo, or
- clear its data in Android's system settings: **Settings → Apps → Recibo → Storage → Clear data**. In the app, **Settings → Erase this device's data** opens this screen.

If you use Android backup, a copy of Recibo's local data may also exist in your Google device backup, managed in your Android and Google account settings.

## 6. Contact

Questions: [talbidev@gmail.com](mailto:talbidev@gmail.com). See also the [Privacy Policy](https://talbidev.github.io/recibo-privacy/).

---

