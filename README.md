# Rotary Club of Edjeba website

A static, six-page website with light and dark mode. No build step, no database: upload the folder to any web host and it works.

## Pages

| File | Page |
|---|---|
| `index.html` | Home: hero, impact figures, President's welcome, three recent projects, this month's Birthday Champions, visit/partner invite |
| `about.html` | Club story, facts, areas of focus, the Four-Way Test, milestones, presidents of the club |
| `projects.html` | All projects with filters (Education, Clean water, Health, Peacebuilding) |
| `leadership.html` | President and the 2026–2027 Board of Directors |
| `celebrations.html` | Birthday Champions: today's celebrant, month-by-month birthdays, send wishes |
| `get-involved.html` | Weekly fellowship, ways to partner, inquiry form, social links |

Shared files: `assets/css/style.css` (all styling and both colour themes), `assets/js/main.js` (theme toggle, mobile menu, project filters, form, birthdays), `assets/js/celebrations.js` (the birthday list), `assets/img/` (logo in light and dark versions, favicons).

## Preview on your computer

Open `index.html` in a browser, or for the closest match to a live site run a tiny local server from this folder:

```
python3 -m http.server 8000
```

then visit http://localhost:8000.

## Before you launch: items to confirm with the Club Secretary

1. **Board of Directors** (`leadership.html`): replace each "To be announced" with the member's name. For a photo, put the image in `assets/img/board/` and replace the avatar icon with `<img src="assets/img/board/name.jpg" alt="Rtn. Full Name">`.
2. **2nd and 3rd Presidents** (`about.html`, "Presidents of the club"): replace "Name to be added" and remove `tbc` from the class.
3. **President's photo** (`index.html` and `leadership.html`): inside `<div class="portrait">`, replace `<span>BA</span>` with `<img src="assets/img/president.jpg" alt="Rtn. Benjamin Agajelu">`.
4. **Project photos** (`projects.html` and the three cards on `index.html`): add `<img src="assets/img/projects/dust-to-desk.jpg" alt="...">` as the first element inside each `<div class="media">`. The photo fills the panel.
5. **Meeting venue and time** (`get-involved.html`, "Venue and start time"): once confirmed, replace the "Message the club…" line with the venue and start time.
6. **Inquiry form delivery**: the form currently prepares the message for the visitor to copy and send on Facebook or Instagram. To have it land in the club's inbox, create a free form at formspree.io (or similar) using the club email, then paste its URL into `data-endpoint=""` on `<form id="join-form">` in `get-involved.html`.
7. **Donation details**: if the club wants bank details on the site, add them to the "Partner with people of action" section of `get-involved.html`.

## Birthday Champions

The home page shows this month's birthdays and highlights anyone celebrating today; `celebrations.html` lets visitors browse every month. Dates follow the visitor's own calendar, so the list changes on its own each month.

The list currently holds **sample names** (the site says so in a small line under the list). Replace them in one of two ways, both explained at the top of `assets/js/celebrations.js`:

- **Edit the file**: one line per member with name, day, month, and optionally role and photo. Delete the sample lines.
- **Use a Google Sheet** (easiest for the Public Image team): a sheet with columns `name, day, month, role, photo`, published to the web as CSV, with its link pasted into `SHEET_CSV`. Updating the sheet updates the website.

Member photos go in `assets/img/members/`; without a photo the member's initials are shown in a gold ring.

## Colours and type

- Rotary Royal Blue `#17458F`, Rotary Gold `#F7A81B`; light grey sections `#F4F6F9`
- Headings: Montserrat; body text: Open Sans (both from Google Fonts)
- Light mode is mostly white with blue type and gold accents; dark mode is a night version with blue bands and stars.
- Dark mode follows the visitor's device setting until they press the moon/sun button; their choice is remembered.

## Hosting

Any static host works. Two free, simple options:

- **Netlify Drop**: drag this folder onto app.netlify.com/drop, then connect a custom domain (for example rotaryedjeba.org).
- **GitHub Pages**: push the folder to a repository and enable Pages in its settings.
