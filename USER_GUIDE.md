# OmniRoster OS: Complete User Guide

This guide explains every screen, button and feature you can see in OmniRoster OS. It is written for staff, administrators and support chatbots. No technical knowledge is needed.

*Based on the app's code at commit `2832926` of the `Omniroster1` repository (13 December 2026). If a later update changes a screen, trust what you see in the app.*

---

## Contents

1. [Read this first](#1-read-this-first)
2. [Where am I? Find your screen](#2-where-am-i-find-your-screen)
3. [How do I…? Quick answers](#3-how-do-i-quick-answers)
4. [First-time setup (administrator)](#4-first-time-setup-administrator)
5. [Installing the app and using it offline](#5-installing-the-app-and-using-it-offline)
6. [Welcome screen](#6-welcome-screen)
7. [Home screen: Select Attendance Folder](#7-home-screen-select-attendance-folder)
8. [Punching in](#8-punching-in)
9. [How your arrival status is decided](#9-how-your-arrival-status-is-decided)
10. [Admin sign-in](#10-admin-sign-in)
11. [Admin area: top bar, tabs and toolbar](#11-admin-area-top-bar-tabs-and-toolbar)
12. [File / Overview tab](#12-file--overview-tab)
13. [Folders tab](#13-folders-tab)
14. [Members tab](#14-members-tab)
15. [Attendance tab](#15-attendance-tab)
16. [Security & PIN tab](#16-security--pin-tab)
17. [Backup & Restore (.omni) tab](#17-backup--restore-omni-tab)
18. [Troubleshooting](#18-troubleshooting)
19. [Current limitations](#19-current-limitations)
20. [Words used in the app](#20-words-used-in-the-app)
21. [Instructions for chatbots](#21-instructions-for-chatbots)

---

## 1. Read this first

- **Everything is stored on this one device, in this browser.** Nothing syncs to other phones or computers. A member enrolled on one device does not exist on another.
- **Back up regularly.** Clearing the browser's site data can erase everything. Use [Backup & Restore](#17-backup--restore-omni-tab) and keep the file somewhere safe, away from this device.
- **Full Clean Restore erases the device first.** Only use it with a **Complete Backup** file.
- **The app comes with sample data.** You will see four made-up staff, three folders and two attendance records. See [First-time setup](#4-first-time-setup-administrator) before real use.
- **Test every new face.** The app can report a successful face capture even when it did not find a face. See [Enrolling a member](#enrolling-a-new-member).
- **If you turn on encryption, you must unlock it every time the app is reopened or reloaded.** See [Local Data Encryption](#local-data-encryption-aes-256-gcm).

---

## 2. Where am I? Find your screen

| If you see this | You are on | Go to |
|---|---|---|
| The OmniRoster logo, feature cards and **Continue to OmniRoster OS** | Welcome screen | [Section 6](#6-welcome-screen) |
| **Select Attendance Folder** | Home screen | [Section 7](#7-home-screen-select-attendance-folder) |
| **Position Face in Scanner** | Face scan | [Section 8](#face-scan) |
| **Staff PIN Verification** | PIN punch-in | [Section 8](#pin-punch-in) |
| Your name and **Approve & Punch** | Confirmation | [Section 8](#confirming-your-punch) |
| **Duplicate Check-In Detected** | Second punch warning | [Section 8](#duplicate-check-in-detected) |
| **Attendance Recorded!** | Receipt | [Section 8](#attendance-recorded) |
| **Admin Authentication** | Admin sign-in | [Section 10](#10-admin-sign-in) |
| **Mandatory Master PIN Setup** | Forced PIN change | [Section 10](#first-sign-in-mandatory-master-pin-setup) |
| **OmniRoster OS — System Overview** | Admin, File / Overview | [Section 12](#12-file--overview-tab) |
| **Shift & Roster Folders** | Admin, Folders | [Section 13](#13-folders-tab) |
| **Members & Staff Directory** | Admin, Members | [Section 14](#14-members-tab) |
| **Attendance Audit Ledger** | Admin, Attendance | [Section 15](#15-attendance-tab) |
| **Security & Admin Credentials** | Admin, Security & PIN | [Section 16](#16-security--pin-tab) |
| **Portable Backup & Import (.omni)** | Admin, Backup & Restore | [Section 17](#17-backup--restore-omni-tab) |

---

## 3. How do I…? Quick answers

| I want to… | Do this |
|---|---|
| Punch in | Home screen → tap your folder → look at the camera → **Approve & Punch** |
| Punch in without the camera | Home → your folder → **4-Digit PIN Fallback** → choose your name → enter PIN → **Verify & Proceed** → **Approve & Punch** |
| Open admin | Home → **Admin Management** → enter the 4-digit Master PIN |
| Leave admin | **Exit to Terminal** (top right) |
| Add a staff member | Admin → **Members** → **Enroll Member** |
| Change someone's staff PIN | Admin → **Members** → tap their row → edit PIN → **Save Changes** |
| Re-take someone's face | Delete the member, then enroll them again |
| Create a shift | Admin → **Folders** → **Create Folder** |
| See a roster's schedule | Admin → **Folders** → **View Grid** on the roster |
| Share a timetable on WhatsApp | Admin → **Folders** → **Export Timetable** → **Copy to Clipboard** → paste into WhatsApp |
| Download attendance | Admin → **Attendance** → **Export Data** → choose CSV or PDF |
| Change the admin PIN | Admin → **Security & PIN** |
| Back up everything | Admin → **Backup & Restore (.omni)** → **Complete Backup** → **Download .omni Backup** |
| Move to a new device | See [Moving to a new device](#moving-to-a-new-device) |
| Find a member while creating a shift | Use **Search members by name, role, department...** |
| Unlock encrypted data | Admin → **Security & PIN** → enter passphrase → **Unlock Database** |

---

## 4. First-time setup (administrator)

Do these steps **in this order**.

1. Open the app and tap **Continue to OmniRoster OS**.
2. Tap **Admin Management** and enter the default PIN **0000**.
3. Choose a new 4-digit Master PIN, type it twice, and tap **Save PIN & Open Admin**. Keep it safe, because the app has no "forgot PIN" option.
4. Open **Members** and enroll your **real staff**.
5. Open **Folders** and create your **real shift folders**, assigning staff to each.
6. Only now delete the sample members and sample folders.
7. Make your first backup in **Backup & Restore (.omni)**.
8. Press **Exit to Terminal** and do a test punch.

**Why the order matters:** if the member list or the folder list ever becomes completely empty, the app puts the sample entries back. Add your own entries before deleting the samples.

### The sample data

| Sample member | Sample PIN | Role |
|---|---|---|
| Alexander Wright | 1234 | Security Supervisor |
| Elena Rostova | 4321 | Head Bartender |
| Marcus Vance | 2468 | Operations Lead |
| Sarah Jenkins | 1357 | Floor Associate |

Sample folders: **Morning Shift - Security** (08:00), **Night Shift - Bar** (18:00) and **24/7 Operations - CSP Roster**.

The sample faces are not real, so samples can only punch in by PIN. These PINs are public, so delete the sample members before real use. The two sample attendance records cannot be deleted from the app, so ignore them in reports.

---

## 5. Installing the app and using it offline

There is no install button inside the app. Use your browser's menu.

- **Android (Chrome):** menu **⋮** → **Install app** or **Add to Home screen**.
- **Computer (Chrome, Edge, Brave):** the install icon in the address bar, or menu **⋮** → the install option.
- **iPhone or iPad (Safari):** **Share** → **Add to Home Screen** → **Add**.

**Offline use:** open the app at least once with internet, then open a camera scan once so the face-recognition files load. Before relying on it, turn on airplane mode and check that a test scan still works.

**Camera permission:** when the browser asks to use the camera, choose **Allow**.

---

## 6. Welcome screen

This appears each time the app is opened or reloaded.

| What you see | What it does |
|---|---|
| Six feature cards | Tap one for a plain-English explanation. The cards also highlight themselves one by one. Scrolling stops that tour. |
| **Loading Application...** | The app is still preparing. You may tap it, and it will continue when ready. |
| **Preparing Application Resources...** | You tapped early. Wait. |
| **Continue to OmniRoster OS** | Opens the home screen, after a short "Powered by Techlite" animation. |
| **System Ready** / **Background Initialisation in Progress** | Shows whether loading has finished. |

The six cards are **Face-Verified Punch-Ins**, **Automated Rosters**, **Organised Profiles**, **Professional Reports**, **Offline-First PWA** and **Secure & Encrypted**. They describe the app and do not open any feature. Note that encryption is optional and off until you set it up.

---

## 7. Home screen: Select Attendance Folder

This is the screen staff use every day. A **folder** is a shift or a roster.

### Top of the screen

| Item | Meaning |
|---|---|
| **OmniRoster OS / Biometric Station** | The app's name. |
| **100% Offline Standalone**, **Service Worker Loopback** | Information only: data is handled on this device. |
| Clock and date | The device's time. Hidden on narrow phone screens. **Lateness is judged by this clock**, so keep it correct. |
| 🔒 **Admin Management** | Opens the admin sign-in. |

### Finding your folder

| Item | What it does |
|---|---|
| ↻ (circular arrow) | Reloads the folder list. |
| **All Folders (n)** | Shows every folder. |
| **Simple Shifts** | Shows fixed-time shifts only. |
| **Optimized Rosters** | Shows rotating schedules only. |
| **Search folders...** | Filters by folder name. |

### Folder cards

Tap anywhere on a card to start punching in.

- **Simple Shift** (blue): shows **Shift Start Time**, **Grace Period** and **Assigned Staff**.
- **CSP Roster** (purple): shows **Today's Scheduled Shift** (the first shift of the day, normally Morning), **Schedule Horizon** (how many days and shifts) and **Assigned Staff**. **Multi-Shift Roster** means there is no entry for today.

If you see **No Folders Found**, clear the search, choose **All Folders**, or tap **Open Admin to Create Folder**.

---

## 8. Punching in

### The top bar

| Item | What it does |
|---|---|
| ← (back arrow) | Returns to the home screen without punching. |
| Folder name and type | Check that you chose the right folder. |
| **Shift Start** and grace | The time used for the preview. |
| 🔑 **4-Digit PIN Fallback** | Switches to PIN entry. |
| **Biometric Gate Active** | Status light. Hidden on phones. |

### Face scan

1. Allow camera access.
2. Put your face inside the dashed oval, facing the camera in good light.
3. Hold still. When you are recognised, the confirmation screen opens by itself.

| On the camera view | Meaning |
|---|---|
| **Initializing Optical Feed...** | The camera is starting. |
| **Loading Biometric Neural Nets...** | The face files are loading. |
| **ANALYZING BIOMETRICS...** | A face is in view and is being checked. |
| ↻ button on the video | Restarts the camera. |
| **Camera Feed Blocked** | The camera is not available. Allow it in browser settings, then tap **Retry Camera Permission**. |
| **Switch to PIN** (below the video) | Same as PIN Fallback. |

**The app shows no "face not recognised" message.** If it keeps analyzing for more than about 10 seconds, improve the lighting, remove anything covering your face, or use your PIN.

Only the staff assigned to the folder are matched. If no one is assigned, all members are matched.

### PIN punch-in

1. Under **Select Staff Member**, choose your name.
2. Enter your 4-digit PIN by typing or using the on-screen keypad.
3. Tap **Verify & Proceed**. It stays greyed out until a name and four digits are entered.

| Button | What it does |
|---|---|
| Number keys | Add a digit. |
| **C** | Clears the PIN. |
| **⌫** | Deletes the last digit. |
| 👁 (eye) | Shows or hides the PIN. |
| **✕** or **Use Camera Scan** | Returns to the face scan. |

| Message | What to do |
|---|---|
| **Please select your name from the staff list.** | Choose your name. |
| **Please enter your complete 4-digit PIN.** | Enter all four digits. |
| **Incorrect 4-digit PIN.** | Try again, or ask an admin to check it. |
| Your name is missing | You are not assigned to this folder. Check the folder, or ask an admin. |

A PIN punch has no photo and is recorded as **100% confidence**.

### Confirming your punch

**Nothing is saved yet.** Check the photo, name, role, **Target Shift**, **Scheduled Start** and **Punch Status Preview**.

- **Approve & Punch** saves your attendance.
- **Scan Again** cancels and returns to the scan. Use it if the name is wrong.

The screen says "Biometric Identity Verified" even when you used a PIN. On rosters, the preview uses the day's first shift, so the final status can differ if you are on a later shift.

### Duplicate Check-In Detected

You already punched into this folder today. The screen shows the earlier time and status.

- **Cancel Punch**: keep the first record only. Choose this in most cases.
- **Punch Again**: save a second record, marked **DUPLICATE**.

### Attendance Recorded!

Your punch is saved. The receipt shows your name, folder, time and **Verified Status**. Tap **Return to Folder Hub** so the next person can punch.

There is no clock-out feature. The app records arrivals only.

---

## 9. How your arrival status is decided

| Status | Meaning |
|---|---|
| **EARLY** | Earlier than start time minus the grace period. |
| **ON TIME** | Within the grace period before or after the start time. |
| **LATE** | Later than start time plus the grace period. |
| **DUPLICATE** | An extra punch in the same folder on the same day. |

**Example:** start 08:00, grace 15 minutes. 07:44 is Early, 07:45 to 08:15 is On Time, and 08:16 is Late.

- A grace period of **0 is treated as 15 minutes**.
- On a roster, your own assigned shift for today is used. If you have none, the day's first shift is used.
- The app's "day" for duplicates, rosters and date filters changes at **midnight UTC**, which is 1:00 a.m. in Nigeria.
- **Shifts near midnight can be judged wrongly.** For example, arriving at 23:50 for a 00:00 shift shows as Late, and arriving at 00:30 for a 22:00 shift shows as Early. Check these records by hand.

---

## 10. Admin sign-in

Tap **Admin Management** on the home screen. Enter the Master PIN with the on-screen keypad. It submits itself after the fourth digit.

| Button | What it does |
|---|---|
| Numbers | Enter the PIN. |
| **Clear** | Removes all digits. |
| **⌫** | Removes the last digit. |
| **✕** | Closes the sign-in. |

The **Master PIN** (for admin) is different from each person's **staff PIN** (for punching in).

### First sign-in: Mandatory Master PIN Setup

After entering **0000**, enter a new PIN, confirm it, and tap **Save PIN & Open Admin**. The new PIN must be four digits, must match the confirmation, and cannot be 0000.

### Forgot the Master PIN?

The app has no reset option. Clearing the site's data resets the PIN to 0000 but also **erases all members, folders and attendance**. Ask whoever maintains your app before doing that.

---

## 11. Admin area: top bar, tabs and toolbar

Admin opens on the **Folders** tab. The word-processor look is only a design style. It is not Microsoft Word, and the file name shown at the top is decoration.

| Item | What it does |
|---|---|
| 💾 icon / **Save State** | Shows a "Sync verified" message. Changes are already saved when you press the save button on each form, so you do not need this. |
| ↻ icon / **Reload DB** | Refreshes the counts on the tabs. To refresh a list, switch tabs or use that screen's own refresh button. |
| **Exit to Terminal** | Leaves admin and returns to the home screen. **Always do this before handing the device to staff.** |
| **File / Overview** | Summary. |
| **Folders (n)** | Shifts and rosters. |
| **Members (n)** | Staff. |
| **Attendance (n)** | Records. |
| **Security & PIN** | Master PIN and encryption. |
| **Backup & Restore (.omni)** | Save or load your data. On a phone, swipe the tab row sideways to find it. |
| **Shift Folders**, **Staff Directory**, **Audit Ledger** | Shortcuts to Folders, Members and Attendance. |

Admin does not lock itself after a period of inactivity.

---

## 12. File / Overview tab

- **Shift Folders**, **Enrolled Members** and **Punch Records** cards show totals. Tap a card to open that tab.
- **Launch Biometric Terminal** leaves admin and opens the home screen.

---

## 13. Folders tab

### The list

| Button | What it does |
|---|---|
| **Search folders...** | Filters by name. |
| ＋ **Create Folder** | Opens the new-folder form. |
| 📅 calendar icon / **View Grid** | Rosters only. Shows the schedule. |
| Share or download icon / **Export** / **Export Timetable** | Opens the timetable export. |
| ✏️ pencil icon | Edits the folder. |
| 🗑 bin icon | Deletes the folder after you confirm. Past attendance records remain. |

### Creating a Simple Shift

Use this when everyone starts at the same time.

1. Tap **Create Folder** and keep **1. Simple Shift** selected.
2. Enter **Folder Name**.
3. Set **Start Time**.
4. Set **Grace Period (± Minutes)**, from 1 to 120.
5. Under **Assign Staff Pool**, tap names to tick them, or use **Select All** / **Deselect All**. See [Searching the staff list](#searching-the-staff-list).
6. Tap **Create Folder**.

### Searching the staff list

In both **Create Folder** and **Edit**, type in **Search members by name, role, department...** to shorten the list.

- Ticks stay in place when you change or clear the search.
- **Select All** and **Deselect All** act on **every member**, not only those shown by the search.
- **No members match** means you should check the spelling or clear the box.

### Creating an Optimized Roster

Use this to share morning, afternoon and night shifts among staff.

1. Tap **Create Folder** → **2. Optimized Roster (CSP)**.
2. Enter **Folder Name**.
3. Tick the staff in **Assign Staff Pool**. Always do this.
4. Set the rules:

| Field | Meaning | Default |
|---|---|---|
| **Start Date** | First day of the schedule. | Today |
| **Horizon (Days)** | How many days to plan (up to 31). | 7 |
| **Max Consecutive** | Most days in a row. | 5 |
| **Max Shifts/Staff** | Most shifts per person in the whole period. | 5 |
| **Min Rest (Hours)** | Rest between one shift and the next. 0 is treated as 8. | 8 |

5. Tap **Run CSP Solver** and review the summary.
6. Tap **Create Folder**.

Each day has three fixed shifts with one person each: **Morning** 08:00–16:00, **Afternoon** 16:00–00:00 and **Night** 00:00–08:00, each with 15 minutes' grace. The form cannot change these.

**Check the schedule yourself:**

- If there are too few staff, the app **breaks your rules to fill shifts**, and does not warn you. **100% Coverage** does not mean all rules were followed.
- The **Max Consecutive** rule is not reliably applied.
- As a guide, a week has 21 shifts, so with a limit of 5 each you need at least 5 staff.

### Editing a folder

Tap the pencil, make changes, then **Save Changes**. **Cancel** or **✕** discards them.

**For rosters:** after changing staff, dates or rules, tap **Re-Run Optimization before Save Changes**. Otherwise the old schedule is kept.

A roster does not extend itself. When it ends, set a new **Start Date**, re-run and save.

### Schedule view (View Grid)

Lists each date, shift, time, grace period and assigned staff. **Export Timetable** shares it. **✕** or **Close Schedule** closes it. A code such as `emp-101` instead of a name means that member was deleted, so re-run the roster.

### Export Roster & Timetable

Tap an option once to select it, then press the large button at the bottom. Double-tapping an option exports it straight away.

| Option | Result | Best for |
|---|---|---|
| **Copy to Clipboard (Text)** | Formatted text, ready to paste | WhatsApp, SMS, email |
| **Download PDF Timetable** | Printable brown-and-gold document with signature lines | Printing |
| **Export Excel (CSV)** | Spreadsheet file | Excel, Google Sheets, payroll |

A Simple Shift exports the next 7 days, including weekends. A roster exports its saved schedule. Close the window with **Cancel** or **✕**.

---

## 14. Members tab

### The list

| Item | What it does |
|---|---|
| **Search members...** | Searches name, role, department or ID. |
| **Enroll Member** | Adds a person. |
| Tap a row | Opens the person's profile. |
| 👁 next to **••••** | Shows or hides their staff PIN. |
| **Face Biometric Enrolled** / **PIN Only** | Whether face data is stored. It does not prove the face will be recognised. |
| 🗑 bin icon | Deletes the member after you confirm. **This cannot be undone.** Past attendance remains. |

### Enrolling a new member

1. Tap **Enroll Member**.
2. Enter **Full Name**.
3. Enter a **4-Digit PIN**. The app does not check for repeats, so give each person a different one.
4. Enter **Role** and **Department**.
5. Add the face, using either:
   - **Capture Face Vector**: the person looks at the camera, then you tap it.
   - **Upload Photo**: a clear, front-facing JPG, PNG or WEBP of that person only.
6. Check the preview photo, then tap **Save Member**.
7. Add the person to a folder in the **Folders** tab.
8. **Test their face** on the punch screen. You can stop at the confirmation screen and tap **Scan Again**, so no record is saved.

⚠️ **Important:** if no face is detected, or you save without a photo, the app still stores placeholder data and shows success or **Face Biometric Enrolled**. That person will not be recognised. Delete them and enroll again in better light, or let them use their PIN.

⚠️ **After cancelling the form**, the old name, PIN and photo may still be there when you reopen it. Check every field before saving someone else.

### Member profile

You can change **Role / Designation**, **Department** and **4-Digit PIN**, then tap **Save Changes**. **Cancel** or **✕** closes without saving. The name and face cannot be edited. To change them, delete and enroll again (then re-assign the person to their folders).

---

## 15. Attendance tab

| Item | What it does |
|---|---|
| ↻ **Refresh** | Reloads records. |
| **Search Attendance** | Filters by employee name, folder or ID. |
| **Clear** | Empties the search box. |
| **Date From** / **Date To** | Limits the date range. |
| **Arrival Status** | All, On Time, Late, Early or Duplicate Check-In. |
| **Export Data** | Downloads the filtered records. |

To clear a date filter, delete the date in the box.

### Columns

**Timestamp**, **Employee** (name and ID), **Shift Folder**, **Arrival Status**, **Biometrics** (match confidence) and **Photo Proof** (snapshot taken at the punch, or **N/A**).

A **100% confidence** record with **N/A** photo usually means a PIN punch.

Records cannot be edited or deleted in the app.

### Export Attendance Data

Set your filters first, then tap **Export Data**.

- **Excel (CSV):** employee name, folder, date and time, and status. No photos. If you searched by ID, clear it and search by name before exporting CSV.
- **PDF Report:** summary totals, a table of records including match confidence, and signature lines.

Choose a format and tap **Download as…**. Double-tapping a format also downloads it. Look for the file in your **Downloads** folder.

---

## 16. Security & PIN tab

### Change Master Administrator PIN

Enter **Current Master PIN**, **New 4-Digit PIN** and **Confirm New PIN**, then tap **Save New Master PIN**. The eye buttons show or hide each one. Do not set it back to 0000.

### Local Data Encryption (AES-256-GCM)

This is optional.

**What it protects:** face data and punch photos saved **while encryption is unlocked**.

**What it does not protect:** names, PINs, roles, profile photos, times and statuses. Records that existed before you turned it on stay unencrypted until they are saved again.

| You see | Meaning | Action |
|---|---|---|
| Two passphrase boxes | Not set up | Enter at least 6 characters twice, then **Enable Local Encryption**. |
| **Encrypted & Locked** | Protected data cannot be read | Enter the passphrase, then **Unlock Database**. |
| **Encrypted & Unlocked (Key in Memory)** | Normal working state | **Lock Database** locks it again. |

⚠️ **Before enabling it, understand:**

- A lost passphrase **cannot be recovered**.
- There is no button to turn encryption off.
- It locks again every time the app is reloaded or reopened. Until an admin unlocks it, members may vanish from lists, face and PIN punch-in may fail, and attendance may look empty. **Your data is usually still there. Unlock it first.**
- Type the passphrase carefully. In some cases the app may accept a wrong one. If lists stay empty after unlocking, tap **Lock Database** and unlock again. Do not add or edit anything until the lists look right.

---

## 17. Backup & Restore (.omni) tab

An **.omni file** is a package of your data that you can keep as a backup or load on another device.

### Export .omni Package

1. Choose an **Export Mode**.
2. Tick **Encrypt package with AES-256 password** (recommended). Enter a passphrase of at least 6 characters twice.
3. Tap **Download .omni Backup**.
4. Find the file in **Downloads**, named like `omniroster-complete_backup-2026-12-13.omni`. Copy it somewhere safe.

| Export Mode | Includes | Use it for |
|---|---|---|
| **Complete Backup** | Members, folders, attendance, photos and settings (including the Master PIN) | Backups and moving devices |
| **Configuration Only** | Folders, rosters and settings | Copying your shift setup |
| **Employees & Biometrics Only** | Members, staff PINs, faces and photos | Copying your staff list |

⚠️ **Protect the file like a confidential staff record.**

- Without a password, names, PINs, faces and records can be read by anyone who opens it.
- Even **with** a password, **member profile photos remain readable** inside the file.
- A lost passphrase cannot be recovered.

The package password is separate from the Master PIN and the encryption passphrase in **Security & PIN**.

### Import .omni Package

1. Under **Select .omni Package File**, choose the file. Its name must end in `.omni`.
2. If it is password protected, fill in **Decryption Passphrase** now.
3. Tap **Inspect & Preview Package**. Nothing changes yet.
4. Check the preview: export date, type, counts, **Conflicts** (items already on this device with the same ID) and **Encrypted** (whether the package has a password).
5. Choose an import strategy.
6. Tap **Confirm & Execute MERGE** or **Confirm & Execute RESTORE**. There is no second "are you sure?" question. **Cancel** backs out.
7. After the success message, reload the app and check your members and folders.

**Integrity Verified** means the data matches the file's checksum. It does not prove who made the file, so only import files you trust.

### Merge or Full Clean Restore?

| | **Merge Records** (default) | **Full Clean Restore** |
|---|---|---|
| Items only on this device | Kept | **Erased** |
| Items only in the file | Added | Added |
| Items with the same ID | **Replaced by the file's version** | File's version |
| Master PIN | This device's PIN is kept | Replaced by the file's PIN |

The screen says Merge is "without data loss", but **matching items are overwritten**. If a member or folder was changed after the backup, merging brings back the old version. The same person enrolled separately on two devices may appear twice.

⚠️ **Never use Full Clean Restore with Configuration Only or Employees & Biometrics Only.** It erases everything, then loads only that part. The app then fills the gaps with sample data, and after an **Employees** restore the Master PIN returns to **0000**.

**Before any restore, download a Complete Backup of the current device.** If a restore fails partway, the old data may already be erased.

### If you use encryption (Security & PIN)

- Protected data stays encrypted inside the backup. You will need **the same encryption passphrase** on the new device.
- Do **not** use **Employees & Biometrics Only** to move encrypted members. The file lacks what is needed to unlock them elsewhere.
- Do **not** Merge a Complete or Configuration file from an encrypted device into a device that has its own different encryption. It can make existing data unreadable.

### Moving to a new device

1. **Old device:** export a **Complete Backup** with a password.
2. Copy the file to the new device.
3. **New device:** open the app and sign in to admin. A new device asks you to set a PIN first.
4. Open **Backup & Restore (.omni)**, inspect the file, choose **Full Clean Restore** and confirm.
5. Reload. Sign in with the **old device's Master PIN**.
6. If you use encryption, unlock it in **Security & PIN**.
7. Do a test punch and check the folders.

---

## 18. Troubleshooting

| Problem | What to try |
|---|---|
| Stuck on **Loading Application...** | Check your connection on first use, then reload. |
| Blank screen after an update | Reload once while online. Do not clear site data. |
| **Camera Feed Blocked** | Allow camera in browser or site settings, close other apps using the camera, then **Retry Camera Permission**. Use your PIN meanwhile. |
| Face never recognised | Better light, face the camera, check the folder. Admin: delete and re-enroll the person. |
| Wrong person recognised | Tap **Scan Again**. Admin: re-enroll with clearer photos. |
| My name is not in the PIN list | Admin: assign you to the folder. If the whole list is empty, unlock encryption. |
| Marked Late or Early wrongly | Check the device clock and the folder's start time and grace period. |
| "You have already checked in" | Tap **Cancel Punch** unless you really need a second record. |
| All members or records disappeared | Check **Security & PIN** for **Encrypted & Locked**. Also check you are using the same device, browser and web address. |
| Sample staff came back | The list was emptied. Add your real entries first, then delete the samples. |
| **Invalid file extension** | Rename the file so it ends in `.omni`. |
| **Corrupted or malformed** / **Checksum mismatch** | Copy the original file again, or use another backup. |
| **Passphrase required** / **Incorrect passphrase** | Enter the package password, then inspect again. |
| Tab counts look old after import | Reload the app. |
| Export did not appear | Check **Downloads** and allow downloads for the site. |
| Copy did not work | Allow clipboard permission, or export CSV or PDF instead. |
| Browser Back button left the app | Use the app's own arrows and buttons. |

---

## 19. Current limitations

- No automatic sync or scheduled backup. Data moves between devices only by exporting and importing a file.
- Arrivals only, with no clock-out or hours worked.
- No editing or deleting of attendance records.
- No editing of a member's name or face.
- No custom roster shift times or staff numbers.
- No Master PIN recovery.
- Staff PINs are visible to anyone with admin access.
- No liveness check (a photo held up to the camera might be accepted), so supervise the device where identity matters.

---

## 20. Words used in the app

| Word | Plain meaning |
|---|---|
| **Folder** | A shift or roster. |
| **Simple Shift** | One fixed start time. |
| **CSP Roster / Optimized Roster** | An automatically built rotating schedule. |
| **Biometric** | Face recognition. |
| **128-D vector / face descriptor** | A set of numbers describing a face. |
| **Grace period** | Allowed minutes either side of the start time. |
| **Terminal / kiosk** | The device where staff punch in. |
| **IndexedDB / local store** | Storage inside this browser. |
| **.omni package** | A backup file made by this app. |
| **PWA** | A website you can install like an app. |

---

## 21. Instructions for chatbots

Use this guide to help someone navigate OmniRoster OS.

1. **Find their screen first.** Ask what heading or buttons they see, then use [Section 2](#2-where-am-i-find-your-screen).
2. **Give one or a few steps at a time**, using button names exactly as written here.
3. **Find their role.** Staff usually need Sections 7–9. Admin tasks need the Master PIN.
4. **Do not invent features.** If something is not in this guide, say the guide does not describe it. See [Section 19](#19-current-limitations).
5. **Never suggest clearing site data, reinstalling or deleting anything as a casual fix.** Explain what would be lost and get clear confirmation.
6. **If data seems missing, check encryption lock first.**
7. **Do not ask for or repeat PINs or passphrases.**
   Before any import, ask which Export Mode the file is. Never suggest Full Clean Restore unless it is a Complete Backup.
8. **Do not help anyone punch in for another person or get past the admin PIN.** Direct them to their administrator.

### Navigation map

```text
Welcome
└─ Home: Select Attendance Folder
   ├─ Folder card
   │  └─ Face Scan ⇄ PIN Entry
   │     └─ Confirm
   │        ├─ Duplicate Warning (only if already punched)
   │        └─ Receipt → Home
   └─ Admin Management → PIN sign-in
      ├─ File / Overview
      ├─ Folders → Create / Edit / View Grid / Export
      ├─ Members → Enroll / Profile / Delete
      ├─ Attendance → Filter / Export
      ├─ Security & PIN
      ├─ Backup & Restore → Export / Inspect → Merge or Restore
      └─ Exit to Terminal → Home
```
