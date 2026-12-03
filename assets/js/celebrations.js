/* Birthday Champions — the people shown on the home page and on celebrations.html.

   OPTION 1: edit the list below. One line per member:
     { name: 'Rtn. Full Name', day: 14, month: 12, role: 'Profession or club role', photo: 'assets/img/members/full-name.jpg' },
   - day is 1–31, month is 1–12 (or a month name such as 'December')
   - role and photo are optional; without a photo the member's initials are shown
   - delete the sample lines (marked sample: true) once real birthdays are added

   OPTION 2: keep the list in a Google Sheet, so the Public Image team can update it without touching code.
   Make a sheet with the columns  name | day | month | role | photo
   then File > Share > Publish to web > choose the sheet > Comma-separated values (.csv) > Publish,
   and paste the link it gives you into SHEET_CSV below. The site then reads the sheet on every visit. */
window.RCE_CELEBRATIONS = {
  SHEET_CSV: '',
  people: [
    { name: 'Rtn. Ese Okoro', day: 2, month: 12, role: 'Pharmacist', sample: true },
    { name: 'Rtn. Tega Omonigho', day: 9, month: 12, role: 'Civil engineer', sample: true },
    { name: 'Rtn. Chinedu Obi', day: 14, month: 12, role: 'Banker', sample: true },
    { name: 'Rtn. Ufuoma Edewor', day: 21, month: 12, role: 'Educator', sample: true },
    { name: 'Rtn. Ngozi Ibe', day: 28, month: 12, role: 'Legal practitioner', sample: true },
    { name: 'Rtn. Efe Akpo', day: 6, month: 1, role: 'Entrepreneur', sample: true },
    { name: 'Rtn. Ifeanyi Nnaji', day: 19, month: 1, role: 'Medical doctor', sample: true },
    { name: 'Rtn. Oghenekaro Ejiro', day: 11, month: 2, role: 'Accountant', sample: true },
    { name: 'Rtn. Amaka Udeh', day: 3, month: 3, role: 'Architect', sample: true }
  ]
};
