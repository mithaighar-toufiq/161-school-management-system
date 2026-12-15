# #161 School Management System (Advanced)

Part of the TOUSI 280 project plan (Advanced 48, #153-200).

Built by MITHAIGHAR TOUFIQ

## How to run
Open `index.html` in any browser. Works offline from `file://` - no server, no CDN, no external assets, fonts or images. Data is saved in the browser's localStorage.

## Features
- Dashboard: students, teachers, classes, attendance today, fees collected/pending in INR, average marks, students per class, fee status counts, class toppers.
- Students: add, edit, delete, search, class filter, sorting. Roll numbers unique per class, class capacity enforced, guardian phone validation, attendance % and average marks shown per student.
- Teachers: add, edit, delete, search by name/subject, periods per week and class-teacher assignment shown.
- Classes and sections: add with duplicate check, occupancy vs capacity, delete only when empty.
- Timetable: weekly grid per class, add/remove entries, conflict checks for both class period and teacher period.
- Attendance: load roster by class and date, mark Present/Absent/Late, mark-all-present, save/update, saved-day summary, per-student attendance percentage with below-75% flag.
- Fees in INR: create fee records with auto receipt numbers, part payments with overpayment check, Paid/Partial/Unpaid status, receipt view, search and status filter, totals.
- Results and grades: add marks with max-marks and duplicate checks, automatic grades (A+ to F), report-card summary with rank, average and pass count, search and exam filter.
- XSS-escaped user text, inline validation errors, reset to demo data.

## Honest limits
- Demo / sample data only. The school, students, teachers, fees and results are fictional; receipts are demo documents, not real payment records.
- Single-browser demo: no logins for admin/teacher/parent, no SMS/email notices, no transport, library or exam-hall modules, no server sync.

## Files
- `index.html` - structure
- `style.css` - styling (deep green and orange on cream, folder-tab navigation)
- `script.js` - all logic and seed data

Built by MITHAIGHAR TOUFIQ
