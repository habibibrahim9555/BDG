# A Birthday Surprise — Layla Ashraf

A responsive, single-page birthday microsite built with plain HTML, CSS, and JavaScript. It has no backend, database, framework, or package installation requirement.

## Project structure

```text
birthday-gift-site/
├── index.html                 # Page structure
├── css/
│   └── style.css              # Appearance, responsive layout, and print styles
├── js/
│   ├── content.js             # Personal content and photo/music settings
│   └── script.js              # Interactions and accessibility behavior
├── assets/
│   ├── images/                # memory-01.jpeg through memory-05.jpeg
│   └── music/                 # Optional background MP3
├── check-project.js           # Dependency-free project validation script
└── PROJECT_EVALUATION.md      # Project review and status
```

## Personalize or review the site

Personal content is centralized in `js/content.js`. The recipient name, short messages, five reasons, photo list, letter, and optional soundtrack are all configured there.

The project currently contains five memory photos:

- `assets/images/memory-01.jpeg`
- `assets/images/memory-02.jpeg`
- `assets/images/memory-03.jpeg`
- `assets/images/memory-04.jpeg`
- `assets/images/memory-05.jpeg`

PNG or WebP files can be used too; update the matching `image` path in `js/content.js` when needed.

### Extra password-locked photos

The photos after the regular gallery are protected by a playful password gate.

- The default password is `Layla2026`.
- Change `lockedPhotoPassword` in `js/content.js` to use another password.
- Put extra photos in `assets/images/locked/`.
- Configure their filenames and captions in `lockedMemories` in `js/content.js`.

This is a client-side birthday surprise gate, not secure photo protection. Anyone with access to the source files can inspect the password and files.

### Optional music

1. Put an MP3 in `assets/music/`, for example `birthday-song.mp3`.
2. Set `soundtrack: "assets/music/birthday-song.mp3"` in `js/content.js`.
3. Leave `soundtrack: ""` to hide the sound button.

## Validate the project

Run the dependency-free validation script from the project folder:

```powershell
node check-project.js
```

This checks JavaScript syntax, required HTML elements, required photo files, configured photo paths, and the expected number of reasons and letter paragraphs.

You can also check JavaScript syntax directly:

```powershell
node --check js/content.js
node --check js/script.js
```

## Preview on your computer

Open a terminal in the project folder and run:

```powershell
py -m http.server 8000
```

Then open `http://localhost:8000`.

If `py` is not recognized, use:

```powershell
python -m http.server 8000
```

## Preview on a phone

1. Start the local server on the computer.
2. In a second terminal, run `cloudflared tunnel --url http://localhost:8000`.
3. Open the HTTPS link printed by Cloudflare on the phone.
4. Stop both processes when testing is complete.

Anyone who receives the temporary Cloudflare link can see the private photos and personal content while the tunnel is running.

## Test checklist

- Text and images fit desktop and mobile screens without horizontal scrolling.
- Open the surprise and make a wish.
- Continue to the celebration and memory gallery.
- Open and close every photo modal using the button, backdrop, and Escape key.
- Reveal all five reasons and verify that the final message appears.
- Open the letter and verify all three paragraphs.
- Test replay and, if music is enabled, test play and pause.
- Test keyboard focus, reduced-motion behavior, and browser zoom.

## Deployment

Upload the contents of this folder to the root of a public or private GitHub repository, ensure `index.html` is at the repository root, and enable **Settings → Pages → Deploy from a branch → main → /(root)**.

GitHub Pages requires a public repository on the GitHub Free plan. Anyone with the published URL can view the site, so only publish photos and details that are safe to share.

## Complete Audio System

The website uses browser-native HTML Audio through `js/audio.js`. No audio framework or third-party package is required.

All settings are centralized in `BIRTHDAY_CONTENT.audio` in `js/content.js`:

- `tracks.main` - main looping theme
- `tracks.letter` - emotional letter theme
- `effects` - named interaction sound effects
- `musicVolume` - default `0.20`
- `effectsVolume` - default `0.40`
- `fadeDuration` - `1500` milliseconds
- `loopMusic` - enabled by default
- `enabled` - enabled by default

Place downloaded files exactly at:

```text
assets/music/main-theme.mp3
assets/music/letter-theme.mp3
assets/music/effects/intro.mp3
assets/music/effects/candles.mp3
assets/music/effects/celebration.mp3
assets/music/effects/camera.mp3
assets/music/effects/error.mp3
assets/music/effects/unlock.mp3
assets/music/effects/jar.mp3
assets/music/effects/envelope.mp3
```

Audio does not start when the page loads. Clicking **Open your surprise** starts the main soundtrack; navigation keeps it playing, and opening the letter crossfades to the letter theme. The persistent sound button mutes or unmutes audio and remembers the preference in `localStorage`. If the browser blocks playback, clicking Sound On retries it.

See `AUDIO_CREDITS.md` for asset sources and licenses.

## Notes

- Google Fonts load over the internet; system font fallbacks are included.
- No build command or `npm install` step is required.
- No backend or database is used.
- Compress large photos before deployment for faster mobile loading.
