# Portfolio website: edit one file, publish for free
A simple portfolio website by Hugo N. Bencomo

Almost everything is changed in **one file: `content.js`**. Change the words between the "quotation marks" and keep the commas, brackets `[ ]` and braces `{ }` where they are.

## Photos
1. Put photos in the **`images`** folder. Use `.jpg`, `.png` or `.webp`. iPhone **.HEIC files will not show** in most browsers, so export or convert them to `.jpg` first.
2. Use simple names with no spaces, like `blood-lust.jpg`.
3. In `content.js`, type the path: `image: "images/blood-lust.jpg"`.
4. If a photo can't load, the site shows a box naming the file it could not find. Check the spelling, capitals and file type.

## Work pages (2 across, 3 down)
Each work page shows 6 photos per screen, 2 columns by 3 rows. Add more than 6 `{ image: ... }` lines and arrows appear to flip to the next 6.

## Archive page
Section 11 of `content.js`. List as many photos as you like.
- Quickest: `"images/archive/photo1.jpg",`
- With hover text: `{ image: "images/archive/photo1.jpg", caption: "Your text" },`
The caption slides in over the bottom of the photo when the mouse is on it (on phones it is always shown).

## Background photos for every page
Section 3 of `content.js`. Type a photo path next to a page name, for example `"about": "images/about-bg.jpg"`. Raise `backgroundDim` (up to 1) if text is hard to read, lower it to show more photo. The home screen photo is `heroImage` in section 2.

## Contact page
- Edit the heading, intro, service tags and form choices in section 9.
- By default, the form opens the visitor's email app with the message ready to send.
- To receive messages directly in your inbox, make a free account at formspree.io, create a form, and paste its link into `contactFormUrl`.

## Menu
Section 6. `children` makes a dropdown. Use the page `id` (for example `"film-theatre"`). The words shown come from each page's `menu:` label in section 10.

## Colors and fonts
Colors: top of `css/styles.css`. Fonts: section 4 of `content.js`.

## Put it online (GitHub Pages)
1. In your repo, open a file, click the pencil icon, edit, then **Commit changes**. To add photos, open the `images` folder and use **Add file, then Upload files**.
2. **Settings, then Pages:** Deploy from a branch, `main`, `/ (root)`.
3. Your site updates a minute or two after each commit. Use Ctrl+Shift+R to see the newest version.
