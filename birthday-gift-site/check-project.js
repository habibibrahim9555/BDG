const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { execFileSync } = require("child_process");

const root = __dirname;
const failures = [];
const pass = (message) => console.log(`PASS  ${message}`);
const fail = (message) => { failures.push(message); console.log(`FAIL  ${message}`); };

function exists(relativePath) {
  return fs.existsSync(path.join(root, relativePath));
}

for (const file of ["index.html", "css/style.css", "js/content.js", "js/audio.js", "js/script.js", "README.md"] ) {
  if (exists(file)) pass(`${file} exists`); else fail(`${file} is missing`);
}

for (const script of ["js/content.js", "js/audio.js", "js/script.js"]) {
  try {
    execFileSync(process.execPath, ["--check", path.join(root, script)], { stdio: "pipe" });
    pass(`${script} has valid JavaScript syntax`);
  } catch (error) {
    fail(`${script} has a JavaScript syntax error`);
  }
}

const html = exists("index.html") ? fs.readFileSync(path.join(root, "index.html"), "utf8") : "";
const requiredIds = [
  "home", "wish", "celebration", "memories", "reasons", "letter", "final",
  "startButton", "blowButton", "memoryStory", "memoryGrid", "lockedAlbum", "lockedPhotoForm", "lockedVideoSection", "lockedVideo", "lockedMemoryGrid", "lockedVideoAfterPhotosSection", "lockedVideoAfterPhotos", "toReasonsButton", "heartProgress", "reasonJar", "reasonButton",
  "openLetterButton", "letterContent", "photoModal", "replayButton", "soundToggle", "musicConsent", "enableMusicButton", "continueSilentButton"
];
for (const id of requiredIds) {
  if (html.includes(`id="${id}"`)) pass(`HTML id #${id} exists`);
  else fail(`HTML id #${id} is missing`);
}

const contentSource = exists("js/content.js") ? fs.readFileSync(path.join(root, "js/content.js"), "utf8") : "";
const context = { window: {} };
vm.createContext(context);
try {
  vm.runInContext(contentSource, context, { filename: "js/content.js" });
  const content = context.window.BIRTHDAY_CONTENT;
  if (!content) throw new Error("BIRTHDAY_CONTENT is missing");

  if (content.recipientName && !/^\[.*\]$/.test(content.recipientName)) pass("recipient name is configured");
  else fail("recipient name is missing or still a placeholder");

  if (content.reasons.length === 5 && content.reasons.every((reason) => reason.trim() && !/^\[.*\]$/.test(reason.trim()))) pass("five reasons are configured");
  else fail("exactly five non-placeholder reasons are required");

  if (content.letterParagraphs.length === 3 && content.letterParagraphs.every((paragraph) => paragraph.trim() && !/^\[.*\]$/.test(paragraph.trim()))) pass("three letter paragraphs are configured");
  else fail("three non-placeholder letter paragraphs are required");

  if (content.memories.length >= 1) pass(`${content.memories.length} memory entries are configured`);
  else fail("no memory entries are configured");

  for (const [index, memory] of content.memories.entries()) {
    const relativeImage = memory.image;
    if (relativeImage && exists(relativeImage)) pass(`memory ${index + 1} image exists: ${relativeImage}`);
    else fail(`memory ${index + 1} image is missing: ${relativeImage}`);
  }

  if (content.soundtrack === "") pass("soundtrack is intentionally disabled");
  else if (exists(content.soundtrack)) pass(`soundtrack exists: ${content.soundtrack}`);
  else fail(`soundtrack is missing: ${content.soundtrack}`);

  if (content.lockedPhotoPassword && content.lockedPhotoPassword.trim()) pass("locked photo password is configured");
  else fail("locked photo password is missing");

  if (Array.isArray(content.lockedMemories) && content.lockedMemories.length > 0) pass(`${content.lockedMemories.length} locked memory entries are configured`);
  else fail("no locked memory entries are configured");

  if (content.lockedVideo && content.lockedVideo.src && exists(content.lockedVideo.src)) pass(`locked video exists: ${content.lockedVideo.src}`);
  else fail(`locked video is missing: ${content.lockedVideo && content.lockedVideo.src}`);

  if (content.lockedVideoAfterPhotos && content.lockedVideoAfterPhotos.src && exists(content.lockedVideoAfterPhotos.src)) pass(`second locked video exists: ${content.lockedVideoAfterPhotos.src}`);
  else fail(`second locked video is missing: ${content.lockedVideoAfterPhotos && content.lockedVideoAfterPhotos.src}`);

  const videoPosition = html.indexOf('id="lockedVideoSection"');
  const photosPosition = html.indexOf('id="lockedMemoryGrid"');
  const secondVideoPosition = html.indexOf('id="lockedVideoAfterPhotosSection"');
  if (videoPosition >= 0 && photosPosition > videoPosition && secondVideoPosition > photosPosition) pass("locked videos appear on either side of locked photos");
  else fail("first locked video must appear before locked photos and second video after");

  if (content.audio) {
    if (content.audio.enabled !== false) pass("audio system is enabled");
    else fail("audio system is disabled in configuration");

    if (content.audio.musicVolume === 0.20) pass("default music volume is 0.20");
    else fail("music volume default is not 0.20");

    if (content.audio.effectsVolume === 0.40) pass("default effects volume is 0.40");
    else fail("effects volume default is not 0.40");

    if (content.audio.fadeDuration === 1500) pass("crossfade duration is 1500ms");
    else fail("crossfade duration is not 1500ms");

    const tracks = content.audio.tracks || {};
    for (const [name, relativePath] of Object.entries(tracks)) {
      if (relativePath && exists(relativePath)) pass(`music track ${name} exists: ${relativePath}`);
      else fail(`music track ${name} is missing: ${relativePath}`);
    }

    const effects = content.audio.effects || {};
    for (const [name, relativePath] of Object.entries(effects)) {
      if (relativePath && exists(relativePath)) pass(`sound effect ${name} exists: ${relativePath}`);
      else fail(`sound effect ${name} is missing: ${relativePath}`);
    }
  } else {
    fail("centralized audio configuration is missing");
  }
} catch (error) {
  fail(`could not evaluate js/content.js: ${error.message}`);
}

console.log("\nProject validation complete.");
if (failures.length) {
  console.log(`${failures.length} issue(s) found.`);
  process.exitCode = 1;
} else {
  console.log("No issues found.");
}
