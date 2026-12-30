# Hush Honey

The website for the blues band Hush Honey. It is plain HTML, CSS and a little JavaScript, with nothing to install or build.

## Changing what the page says

You can edit any of these on GitHub: open the file, press the pencil, make the change, and commit.

| To change | Edit |
| --- | --- |
| Highlights (the shorts) | `content/shorts.js` |
| Songs | `content/songs.js` |
| Shows | `content/shows.js` |
| Bio, band members | `index.html` |
| Where booking inquiries go | The form's `action` in `index.html` (see the note above it) |
| Band photo | Add `images/band.jpg`, then follow the note in `index.html` |
| Colors and type | `styles.css` |

Each list file starts with a short guide. To add an entry, copy a line and change it. Paste YouTube links as they are.

Shows disappear by themselves the day after they happen.

## Seeing it on your own computer

Open `index.html` in a browser. YouTube videos only play when the page is on the web, or served locally with `python3 -m http.server`.

## Before it goes live

Everything in the lists is a placeholder, as are the bio, member names and band photo. Replace them first.
