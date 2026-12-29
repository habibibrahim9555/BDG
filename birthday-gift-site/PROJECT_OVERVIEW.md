# Birthday Gift Site - Complete Project Overview

**Project:** Layla's interactive birthday surprise website  
**Technology:** HTML, CSS, and vanilla JavaScript  
**Target:** Desktop phones, tablets, and modern browsers  
**Last updated:** December 29, 2026

## Purpose

This project is a personal, single-page birthday experience for Layla Ashraf. It presents a birthday wish as a series of interactive moments instead of a conventional static page.

The site has no backend, database, framework, package installation, or build step. It can be opened through a static web server or deployed to GitHub Pages.

## Main User Experience

The visitor progresses through these sections:

1. **Welcome hero**
   - Displays Layla's name and a personal introduction.
   - Opens the birthday wish section with a clear call-to-action button.

2. **Birthday wish**
   - Shows a three-candle birthday cake.
   - The visitor blows out the candles with a button.
   - The wish message appears and confetti is launched.

3. **Celebration**
   - Displays a birthday celebration message.
   - Leads the visitor into the memories section.

4. **Memory journey**
   - Displays one complete photo at a time in a full, scrollable card.
   - Photos use `object-fit: contain` so the whole image remains visible.
   - Scrolling activates each sequential memory.
   - After the fifth memory, a friendly all-photo gallery appears.
   - Tapping a gallery photo opens a modal photo viewer.

5. **Password-locked extra album**
   - Appears after the regular photo gallery.
   - Requires a password before extra photos are shown.
   - The default password is `Layla2026`.
   - Wrong passwords remain on the lock screen and show an error message.
   - Correct passwords reveal the extra memory cards.

6. **Reasons jar**
   - Shows five personal reasons for appreciating Layla.
   - Each jar click reveals one reason.
   - Five outlined hearts fill with one red `❤️` emoji per click.
   - After the fifth reason, the button continues to the letter.

7. **Personal letter**
   - Opens an animated envelope and displays three letter paragraphs.
   - Includes a personalized greeting, sign-off, and sender name.

8. **Final screen**
   - Displays the final birthday wish and Layla's name.
   - Allows the visitor to restart the experience.

## Project Structure

```text
birthday-gift-site/
├── index.html                 # Page structure and section markup
├── PROJECT_OVERVIEW.md        # Full project documentation
├── PROJECT_EVALUATION.md      # Evaluation and improvement history
├── README.md                  # Short setup and deployment guide
├── check-project.js           # Dependency-free validation script
├── css/
│   └── style.css              # Visual design, layout, effects, and responsive rules
├── js/
│   ├── content.js             # Names, messages, reasons, photos, password, letter, and audio
│   ├── audio.js               # Native music, effects, crossfade, mute, and playback manager
│   └── script.js              # Personalization and all interactive behavior
└── assets/
    ├── images/
    │   ├── memory-01.jpeg     # Regular photo 1
    │   ├── memory-02.jpeg     # Regular photo 2
    │   ├── memory-03.jpeg     # Regular photo 3
    │   ├── memory-04.jpeg     # Regular photo 4
    │   ├── memory-05.jpeg     # Regular photo 5
    │   └── locked/            # Password-locked extra photos
    └── music/
        ├── main-theme.mp3     # Main looping cinematic theme
        ├── letter-theme.mp3   # Emotional letter crossfade theme
        └── effects/           # Local interaction sound effects
```

## Personal Configuration

All visitor-facing content is centralized in `js/content.js`.

### Recipient

The `recipientName` field controls:

- Hero name
- Celebration name
- Document title
- Footer name
- Letter personalization

### Short Messages

These fields control the main copy:

- `introMessage`
- `celebrationMessage`
- `finalMessage`
- `finalSignoff`

### Reasons

The `reasons` array contains five reasons. The first five jar clicks reveal these entries in order.

### Regular Photos

The `memories` array contains photo objects with:

- `image` - image path
- `caption` - photo description
- `date` - short date or label

Regular photos use `assets/images/memory-01.jpeg` through `assets/images/memory-05.jpeg`.

### Password-Locked Photos

The extra album uses:

- `lockedPhotoPassword` - password entered by the visitor
- `lockedMemories` - extra photo objects

The default password is:

```text
Layla2026
```

Place extra photos in `assets/images/locked/` and add entries such as:

```javascript
lockedMemories: [
  {
    image: "assets/images/locked/memory-06.jpeg",
    caption: "A secret memory",
    date: "Locked moment 1"
  }
]
```

Changing `lockedPhotoPassword` changes the unlock password.

> **Privacy note:** This password gate is intentionally simple. Password and photo URLs are visible in the deployed source code, so it is suitable for a playful surprise rather than real secret-file protection.

### Letter

The letter uses:

- `letterGreeting`
- `letterParagraphs`
- `letterSignoff`
- `senderName`

### Optional Music

Set `soundtrack` to an MP3 path, for example:

```javascript
soundtrack: "assets/music/birthday-song.mp3"
```

Leave it empty to hide the sound button:

```javascript
soundtrack: ""
```

## Interaction and Behavior

### Page Navigation

The header contains anchors for:

- The wish
- Memories
- Reasons
- Letter

The `Open your surprise` button smooth-scrolls to the wish section.

### Wishes and Confetti

The candle button marks the cake as blown out, updates the message, moves focus to the next action, and creates temporary confetti elements.

### Sequential Photo View

Regular photos are rendered as large cards through `memoryStory`. Each card uses a fixed viewport-friendly height and `object-fit: contain`, preserving the complete image and avoiding accidental cropping.

A scroll observer activates the visible card and reveals the full gallery after the final memory becomes visible.

### Full Gallery

The gallery uses real buttons for keyboard and screen-reader access. A photo card opens the shared modal with:

- Enlarged photo
- Caption
- Close button
- Backdrop closing
- Escape-key closing
- Focus restoration
- Keyboard focus trapping

### Locked Album

The locked album form:

- Compares the entered password with `lockedPhotoPassword`
- Shows a clear error for an incorrect password
- Hides the lock card after success
- Displays extra memory cards in a responsive grid

The extra cards also open in the shared photo modal.

### Reasons Jar

The jar supports both:

- Mouse and touch clicking
- Keyboard Enter and Space actions

The heart progress starts with five outline hearts. Each reason click replaces the next outline with a red heart emoji. After five clicks, the button changes to `Continue to the letter`, and the sixth action smooth-scrolls to the letter section.

### Letter

The letter button opens the envelope animation and reveals the letter content. The letter receives keyboard focus and is then smoothly positioned on screen.

### Replay

The final replay button reloads the page and resets the experience to the beginning.

## Styling and Responsiveness

The design is defined in `css/style.css` and includes:

- Dark purple birthday theme
- Pink, gold, lavender, and cream accents
- Playfair Display for headings
- DM Sans for interface text
- Decorative stars, moon, gift, cake, jar, confetti, and envelope graphics
- Desktop and mobile responsive breakpoints
- Reduced-motion support
- Visible keyboard focus styles
- Print-friendly rules
- `100svh` and flexible viewport sizing for mobile browsers
- Phone-friendly form inputs and stacked controls

Text, cards, photo frames, and buttons use constrained widths to prevent horizontal overflow.

## Accessibility Features

Current accessibility behavior includes:

- Semantic HTML sections
- Native buttons and form controls
- Navigation landmarks
- Descriptive photo modal labeling
- Modal `aria-modal` and `aria-hidden` states
- Keyboard-accessible jar
- Escape-key modal closing
- Modal focus trapping and focus restoration
- Accessible expanded states for the jar and letter
- Live regions for reasons and status messages
- Reduced-motion media query
- Visible `:focus-visible` outlines

## Audio System

`js/audio.js` provides a browser-native audio manager with separate music and effects volumes, track crossfading, mute persistence, missing-file handling, effect cooldowns, rejected-play promise handling, and replay cleanup.

Audio is on by default and the main theme attempts to start during initial loading. Browsers that block autoplay start the main theme after the first explicit surprise click. The letter theme replaces it with a 1500 ms crossfade when the envelope opens. Sound effects are attached only to successful interaction actions.

The persistent control supports keyboard activation and localStorage preference storage. On mobile it moves to a bottom-right fixed position to avoid covering header content.

## Validation

Run:

```powershell
node check-project.js
```

The validator checks:

- Required project files
- JavaScript syntax
- Required HTML element IDs
- Recipient and reason content
- Three-letter paragraph configuration
- Regular photo configuration and file existence
- Locked photo password and locked memory configuration
- Soundtrack configuration

Direct syntax checks are also available:

```powershell
node --check js/content.js
node --check js/script.js
```

## Local Preview

From the project folder:

```powershell
py -m http.server 8000
```

Open:

```text
http://localhost:8000
```

If `py` is unavailable:

```powershell
python -m http.server 8000
```

For a phone preview from another network:

```powershell
cloudflared tunnel --url http://localhost:8000
```

Use the temporary HTTPS URL printed by Cloudflare. Stop the server and tunnel when testing is complete.

## Deployment

The project can be uploaded to the root of a GitHub repository and published through GitHub Pages.

1. Place `index.html` at the repository root.
2. Commit the HTML, CSS, JavaScript, assets, and README files.
3. Open repository Settings.
4. Enable Pages from the main branch and root folder.
5. Open the generated GitHub Pages URL.

GitHub Pages serves the public repository files. Anyone with the URL can view the configured content and download deployed photos.

## Test Checklist

- Verify text and photos fit on mobile and desktop screens.
- Test the surprise and candle-wish button.
- Scroll through all five regular photos.
- Verify one complete photo appears in each single-photo card.
- Confirm the full gallery appears after the final photo.
- Open and close a gallery photo with button, backdrop, and Escape.
- Test the password with both wrong and correct values.
- Verify extra photos appear after successful unlock.
- Reveal all five reasons and complete all five hearts.
- Activate the sixth jar button and verify navigation to the letter.
- Open and read the letter.
- Test replay, optional music, keyboard navigation, and browser zoom.

## Current Media State

Regular photos:

- `memory-01.jpeg`
- `memory-02.jpeg`
- `memory-03.jpeg`
- `memory-04.jpeg`
- `memory-05.jpeg`

Locked-photo slots are configured for:

- `assets/images/locked/memory-06.jpeg`
- `assets/images/locked/memory-07.jpeg`
- `assets/images/locked/memory-08.jpeg`

- Main and letter themes are configured locally.
- Eight interaction effects are configured locally.
- A persistent sound control is available on every section.

## Security and Publishing Notes

- This is a static, browser-only project.
- Source JavaScript, password values, and image paths are visible to users.
- Do not store sensitive passwords or private information in this project.
- Compress large photos before deployment for faster mobile loading.
- The password feature is intended as a simple surprise gate, not authentication.
