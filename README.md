# ADY — ACID TM®
Personal portfolio. CREATIVITY WITHOUT PERMISSION.

Plain HTML, CSS and JavaScript. No build step.

- Code: MIT licence (see LICENSE).
- Images in /img: all rights reserved.

## Edit your content
Open `app.js`. Everything you change is in the DATA section at the top.

- **Add your email:** set `EMAIL = 'you@example.com'`.
- **Post 4 RAWS:** in the `4 RAWS` entry, paste the reel link between the quotes after `url:` and delete `tag: 'COMING SOON',`.
- **Add a video:** upload the compressed .mp4 to `video/` (under 25 MB) and a cover to `img/`, then add `video: 'video/name.mp4'` and copy one line in `videos` and change the slug, number, title, cover and url.
- **Add a photo or poster:** upload to `img/`, then add a line to `photos` or `designs`.
- **Change a link:** edit the `url` of that video.

On GitHub you can edit any file in the browser with the pencil icon, then press Commit changes. The site updates in about a minute.

## Jaipur photos
The first 14 are already in. To add more, upload them to `img/`, then in `app.js` add lines inside `photos` like:
`{ src: 'img/jaipur-1.jpg', set: 'jaipur', alt: 'Describe the photo' },`
Use `set: 'bw'`, `'color'` or `'jaipur'` to choose the section.

## The ADY letters on the home page
The work that shows through the letters is the `HERO` list at the top of `app.js`. Add or remove image paths there.

## If a video won't play
The page now says which file it couldn't find. The `video` folder must sit at the top of the repository, next to `index.html`, and the file names must match exactly (lowercase).

## Photography sections
Each section (Black & White, Colour, Jaipur) shows one frame that cycles through its photos. Clicking it opens all of them. Choose a photo's section with `set: 'bw'`, `'color'` or `'jaipur'` in `app.js`.

## The ADY letters
The grainy gradients inside the letters are `img/fill-1.jpg` to `fill-4.jpg` (the `FILLS` list at the top of `app.js`).

## Palette (Black Pearl, Turquoise Sea, Flush Orange)
Colours are variables at the top of `style.css`: `--pearl` (#04141E), `--sea` (#64DBE8), `--orange` (#FF6D04), `--txt` (#D4F6FA).
For a green CRT look, change `--sea` to `#B8FF00`.

## Music player
Upload mp3 files to a folder named `audio` (under 25 MB each), then add a line per track to `TRACKS` in `app.js`:
`{ title: 'Track name', src: 'audio/track-1.mp3' },`
Only use music you have the rights to share publicly.

## Logo
`logo.svg` is the star (vector). It is the favicon, the nav icon and the player icon.
