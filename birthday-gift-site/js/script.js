/* Site behaviour. Personal content belongs in js/content.js. */
const BIRTHDAY = window.BIRTHDAY_CONTENT;
const $ = (selector) => document.querySelector(selector);

function setText(selector, value) {
  const element = $(selector);
  if (element && typeof value === "string") element.textContent = value;
}

function isPlaceholder(value) {
  return typeof value !== "string" || !value.trim() || /^\[.*\]$/.test(value.trim());
}

function personalizePage() {
  const name = BIRTHDAY.recipientName;
  document.title = isPlaceholder(name) ? "A Birthday Surprise" : `A Birthday Surprise for ${name}`;

  setText("#heroName", name);
  setText("#heroMessage", BIRTHDAY.introMessage);
  setText("#celebrationName", name);
  setText("#celebrationMessage", BIRTHDAY.celebrationMessage);
  setText("#finalMessage", BIRTHDAY.finalMessage);
  setText("#finalName", BIRTHDAY.finalSignoff);
  setText("#footerName", name);
  setText("#letterGreeting", BIRTHDAY.letterGreeting);
  setText("#letterSignoff", BIRTHDAY.letterSignoff);
  setText("#letterSignature", BIRTHDAY.senderName);

  const letterParagraphs = $("#letterParagraphs");
  letterParagraphs.replaceChildren();
  BIRTHDAY.letterParagraphs.forEach((paragraph) => {
    const p = document.createElement("p");
    p.textContent = paragraph;
    letterParagraphs.append(p);
  });

}

let birthdayAudio = null;

function setupAudio() {
  if (!window.BirthdayAudio) return;
  const audioConfig = BIRTHDAY.audio || {};
  if (!audioConfig.tracks && !isPlaceholder(BIRTHDAY.soundtrack)) {
    audioConfig.tracks = { main: BIRTHDAY.soundtrack, letter: BIRTHDAY.soundtrack };
  }
  birthdayAudio = new window.BirthdayAudio(audioConfig);
}

function setupMusicConsent() {
  const dialog = $("#musicConsent");
  if (!dialog || !birthdayAudio?.enabled || !birthdayAudio.canPlayPath(birthdayAudio.tracks.main)) return;

  const closeDialog = () => {
    dialog.classList.add("hidden");
    dialog.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    $("#startButton").focus();
  };

  $("#enableMusicButton").addEventListener("click", async () => {
    if (birthdayAudio.muted) birthdayAudio.toggleMute();
    const started = await birthdayAudio.startExperience();
    closeDialog();
    if (!started) showToast("Music could not start. Use the sound button to try again.");
  });

  $("#continueSilentButton").addEventListener("click", () => {
    if (!birthdayAudio.muted) birthdayAudio.toggleMute();
    closeDialog();
  });

  dialog.addEventListener("keydown", (event) => {
    if (event.key !== "Tab") return;
    const buttons = [...dialog.querySelectorAll("button:not([disabled])")];
    const first = buttons[0];
    const last = buttons[buttons.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  dialog.classList.remove("hidden");
  dialog.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  $("#enableMusicButton").focus();
}

function renderMemories() {
  const grid = $("#memoryGrid");
  const story = $("#memoryStory");
  grid.replaceChildren();
  story.replaceChildren();

  BIRTHDAY.memories.forEach((memory, index) => {
    const stage = document.createElement("article");
    stage.className = "memory-stage";
    stage.setAttribute("aria-label", `Memory ${index + 1} of ${BIRTHDAY.memories.length}`);

    const stageCard = document.createElement("div");
    stageCard.className = "memory-stage-card";

    const photoFrame = document.createElement("div");
    photoFrame.className = "memory-image";
    const fallback = makePhotoPlaceholder(index);
    const stageImage = document.createElement("img");
    stageImage.src = memory.image;
    stageImage.alt = isPlaceholder(memory.caption) ? `Memory ${index + 1}` : memory.caption;
    stageImage.loading = "lazy";
    stageImage.addEventListener("error", () => photoFrame.replaceChildren(fallback), { once: true });
    photoFrame.append(stageImage);

    const caption = document.createElement("div");
    caption.className = "memory-caption";
    caption.textContent = memory.caption;

    const date = document.createElement("div");
    date.className = "memory-date";
    date.textContent = memory.date;

    const count = document.createElement("p");
    count.className = "memory-stage-count";
    count.textContent = `${index + 1} / ${BIRTHDAY.memories.length}`;

    stageCard.append(photoFrame, caption, date, count);
    stage.append(stageCard);
    story.append(stage);

    const card = document.createElement("button");
    card.type = "button";
    card.className = "memory-card";
    card.style.setProperty("--tilt", `${[-1.5, 1.2, -0.8, 1.1, -1.1, 1.4][index % 6]}deg`);
    card.setAttribute("aria-label", `Open memory ${index + 1}`);

    const galleryPhotoFrame = document.createElement("div");
    galleryPhotoFrame.className = "memory-image";
    const galleryImage = document.createElement("img");
    galleryImage.src = memory.image;
    galleryImage.alt = isPlaceholder(memory.caption) ? `Memory ${index + 1}` : memory.caption;
    galleryImage.loading = "lazy";
    galleryImage.addEventListener("error", () => galleryPhotoFrame.replaceChildren(makePhotoPlaceholder(index)), { once: true });
    galleryPhotoFrame.append(galleryImage);

    const galleryCaption = document.createElement("div");
    galleryCaption.className = "memory-caption";
    galleryCaption.textContent = memory.caption;

    const galleryDate = document.createElement("div");
    galleryDate.className = "memory-date";
    galleryDate.textContent = memory.date;

    card.append(galleryPhotoFrame, galleryCaption, galleryDate);
    card.addEventListener("click", () => openPhoto(memory, index));
    grid.append(card);
  });

  if ("IntersectionObserver" in window) {
    const stages = [...story.querySelectorAll(".memory-stage")];
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle("is-active", entry.isIntersecting);
        if (entry.isIntersecting && entry.target === stages[stages.length - 1]) {
          window.setTimeout(() => {
            grid.classList.remove("hidden");
            grid.classList.add("is-visible");
            story.setAttribute("aria-label", "Memories in sequence; all photos are now available in the gallery below");
          }, 350);
        }
      });
    }, { threshold: 0.25 });
    stages.forEach((stage) => observer.observe(stage));

    const revealFinalGallery = () => {
      const lastStage = stages[stages.length - 1];
      if (!lastStage) return;
      const rect = lastStage.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.75 && rect.bottom > window.innerHeight * 0.2) {
        grid.classList.remove("hidden");
        grid.classList.add("is-visible");
        window.removeEventListener("scroll", revealFinalGallery);
      }
    };
    window.addEventListener("scroll", revealFinalGallery, { passive: true });
    revealFinalGallery();
  } else {
    grid.classList.remove("hidden");
    grid.classList.add("is-visible");
  }
}

function renderLockedMemories() {
  const grid = $("#lockedMemoryGrid");
  grid.replaceChildren();
  const lockedMemories = BIRTHDAY.lockedMemories || [];

  lockedMemories.forEach((memory, index) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "memory-card";
    card.style.setProperty("--tilt", `${[-1.2, 1.1, -0.8][index % 3]}deg`);
    card.setAttribute("aria-label", `Open unlocked memory ${index + 1}`);

    const photoFrame = document.createElement("div");
    photoFrame.className = "memory-image";
    const image = document.createElement("img");
    image.src = memory.image;
    image.alt = memory.caption || `Locked memory ${index + 1}`;
    image.loading = "lazy";
    image.addEventListener("error", () => photoFrame.replaceChildren(makePhotoPlaceholder(index + 5)), { once: true });
    photoFrame.append(image);

    const caption = document.createElement("div");
    caption.className = "memory-caption";
    caption.textContent = memory.caption || `Locked memory ${index + 1}`;

    const date = document.createElement("div");
    date.className = "memory-date";
    date.textContent = memory.date || "Unlocked memory";

    card.append(photoFrame, caption, date);
    card.addEventListener("click", () => openPhoto(memory, index));
    grid.append(card);
  });
}

function setupLockedAlbum() {
  const form = $("#lockedPhotoForm");
  if (!form) return;

  renderLockedMemories();
  setupLockedVideo(BIRTHDAY.lockedVideo, {
    section: "#lockedVideoSection",
    video: "#lockedVideo",
    title: "#lockedVideoTitle",
    caption: "#lockedVideoCaption"
  });
  setupLockedVideo(BIRTHDAY.lockedVideoAfterPhotos, {
    section: "#lockedVideoAfterPhotosSection",
    video: "#lockedVideoAfterPhotos",
    title: "#lockedVideoAfterPhotosTitle",
    caption: "#lockedVideoAfterPhotosCaption"
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const input = $("#lockedPhotoPassword");
    const message = $("#lockedPhotoMessage");
    const password = (input.value || "").trim();
    const expectedPassword = BIRTHDAY.lockedPhotoPassword || "";

    if (!expectedPassword) {
      message.textContent = "A locked album password has not been configured yet.";
      message.classList.add("is-error");
      return;
    }

    if (password !== expectedPassword) {
      message.textContent = "That password is not correct. Try again.";
      message.classList.add("is-error");
      birthdayAudio?.playEffect("error");
      input.select();
      return;
    }

    message.classList.remove("is-error");
    message.textContent = "Album unlocked — enjoy these extra memories!";
    birthdayAudio?.playEffect("unlock");
    $("#lockedAlbumCard").classList.add("hidden");
    const grid = $("#lockedMemoryGrid");
    grid.classList.remove("hidden");
    grid.classList.add("is-unlocked");
    revealLockedVideo(BIRTHDAY.lockedVideo, "#lockedVideoSection", "#lockedVideo");
    revealLockedVideo(BIRTHDAY.lockedVideoAfterPhotos, "#lockedVideoAfterPhotosSection", "#lockedVideoAfterPhotos");
  });
}

function setupLockedVideo(config, selectors) {
  if (!config) return;

  setText(selectors.title, config.title || "One moment worth playing again.");
  setText(selectors.caption, config.caption || "");

  const video = $(selectors.video);
  if (!video) return;

  if (config.poster) video.poster = config.poster;
  if (config.src) {
    const source = document.createElement("source");
    source.src = config.src;
    source.type = config.src.toLowerCase().endsWith(".webm")
      ? "video/webm"
      : config.src.toLowerCase().endsWith(".ogv")
        ? "video/ogg"
        : "video/mp4";
    video.replaceChildren(source);
  } else {
    video.replaceChildren();
  }

  video.addEventListener("play", () => birthdayAudio?.pauseMusic());
  video.addEventListener("pause", () => {
    if (!video.ended) birthdayAudio?.resumeMusic();
  });
  video.addEventListener("ended", () => birthdayAudio?.resumeMusic());
}

function revealLockedVideo(config, sectionSelector, videoSelector) {
  if (!config?.src) return;
  const section = $(sectionSelector);
  const video = $(videoSelector);
  if (!section || !video) return;
  section.classList.remove("hidden");
  section.classList.add("is-unlocked");
  video.load();
}

function makePhotoPlaceholder(index) {
  const fallback = document.createElement("div");
  fallback.className = "memory-fallback";
  const symbol = document.createElement("span");
  symbol.textContent = ["✧", "♡", "✦", "☾", "✴", "✿"][index % 6];
  const label = document.createElement("span");
  label.textContent = `ADD PHOTO ${String(index + 1).padStart(2, "0")}`;
  fallback.append(symbol, label);
  return fallback;
}

let modalTrigger = null;

function openPhoto(memory, index) {
  const modal = $("#photoModal");
  const image = $("#modalImage");
  const caption = $("#modalCaption");
  modalTrigger = document.activeElement;
  caption.textContent = memory.caption;
  image.classList.remove("hidden");
  image.alt = isPlaceholder(memory.caption) ? `Memory ${index + 1}` : memory.caption;
  image.onerror = () => {
    image.classList.add("hidden");
    caption.textContent = `Add your photo as ${memory.image} and update its caption in js/content.js.`;
  };
  image.onload = () => {
    image.classList.remove("hidden");
    birthdayAudio?.playEffect("camera");
  };
  image.src = memory.image;
  modal.classList.remove("hidden");
  modal.setAttribute("aria-hidden", "false");
  $("#modalClose").focus();
  document.body.style.overflow = "hidden";
}

function closePhoto() {
  const modal = $("#photoModal");
  if (modal.classList.contains("hidden")) return;
  modal.classList.add("hidden");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (modalTrigger && typeof modalTrigger.focus === "function") modalTrigger.focus();
  modalTrigger = null;
}

function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function celebrate(count = 90) {
  const colors = ["#f5a8c8", "#f4d7a0", "#c8b4ef", "#fff0e7", "#d99ac7"];
  for (let i = 0; i < count; i += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.background = colors[i % colors.length];
    piece.style.setProperty("--drift", `${Math.random() * 180 - 90}px`);
    piece.style.setProperty("--fall-time", `${2.3 + Math.random() * 2.2}s`);
    piece.style.animationDelay = `${Math.random() * 0.65}s`;
    piece.style.transform = `rotate(${Math.random() * 180}deg)`;
    document.body.append(piece);
    window.setTimeout(() => piece.remove(), 5200);
  }
}

let reasonIndex = 0;
const activeReasons = BIRTHDAY?.reasons?.filter((reason) => !isPlaceholder(reason)) || [];
function revealReason() {
  if (!activeReasons.length) {
    showToast("Add your five reasons in js/content.js first.");
    return;
  }

  $("#reasonJar").setAttribute("aria-expanded", "true");
  $("#reasonButton").setAttribute("aria-expanded", "true");

  if (reasonIndex >= activeReasons.length) {
    setText("#reasonCounter", "The heart is complete — thank you for reading ♡");
    setText("#reasonText", "One last little letter is waiting for you.");
    setText("#reasonNumber", "♡ COMPLETE ♡");
    $("#reasonButton").textContent = "Continue to the letter →";
    scrollToSection("letter");
    return;
  }

  setText("#reasonCounter", `${activeReasons.length - reasonIndex - 1} little notes left in the jar`);
  setText("#reasonNumber", String(reasonIndex + 1).padStart(2, "0"));
  setText("#reasonText", activeReasons[reasonIndex]);

  const heartSegments = [...$("#heartProgress").querySelectorAll("span")];
  if (heartSegments[reasonIndex]) {
    heartSegments[reasonIndex].textContent = "❤️";
    heartSegments[reasonIndex].classList.add("is-filled");
  }
  const completedCount = reasonIndex + 1;
  $("#heartProgress").setAttribute("aria-label", `Reason heart progress: ${completedCount} of 5 complete`);
  if (completedCount === 5) $("#heartProgress").classList.add("is-complete");

  birthdayAudio?.playEffect("jar");
  $("#reasonJar").classList.remove("open");
  void $("#reasonJar").offsetWidth;
  $("#reasonJar").classList.add("open");
  reasonIndex += 1;

  if (reasonIndex < activeReasons.length) {
    $("#reasonButton").textContent = "لو دي مش عجباكي شوفي دي  ♡";
  } else {
    setText("#reasonCounter", "The heart is complete — one more tap to continue ♡");
    $("#reasonButton").textContent = "كفايه عليكي كده";
  }
}

function openLetter() {
  if ($("#letterContent").classList.contains("hidden") === false) return;
  $("#envelope").classList.add("open");
  birthdayAudio?.playEffect("envelope");
  birthdayAudio?.crossfadeMusic("letter");
  $("#letterContent").classList.remove("hidden");
  $("#openLetterButton").setAttribute("aria-expanded", "true");
  $("#openLetterButton").classList.add("hidden");
  $("#letterContent").setAttribute("tabindex", "-1");
  $("#letterContent").focus();
  window.setTimeout(() => $("#letterContent").scrollIntoView({ behavior: "smooth", block: "center" }), 220);
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 3000);
}

function init() {
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  window.scrollTo(0, 0);
  if (!BIRTHDAY) {
    showToast("Content settings are missing. Check js/content.js.");
    return;
  }

  personalizePage();
  setupAudio();
  setupMusicConsent();
  renderMemories();
  setupLockedAlbum();

  $("#startButton").addEventListener("click", () => {
    birthdayAudio?.startExperience();
    birthdayAudio?.playEffect("intro");
    scrollToSection("wish");
  });
  $("#blowButton").addEventListener("click", () => {
    const cake = $("#cake");
    if (cake.classList.contains("blown")) return;
    cake.classList.add("blown");
    cake.setAttribute("aria-label", "A birthday cake with all candles blown out");
    setText("#cakeInstruction", "Your wish is on its way…");
    setText("#wishMessage", "May it find its way to you. ♡");
    $("#blowButton").classList.add("hidden");
    $("#afterWishButton").classList.remove("hidden");
    $("#afterWishButton").focus();
    birthdayAudio?.playEffect("candles");
    celebrate(45);
  });
  $("#afterWishButton").addEventListener("click", () => {
    birthdayAudio?.playEffect("celebration");
    scrollToSection("celebration");
  });
  $("#toMemoriesButton").addEventListener("click", () => scrollToSection("memories"));
  $("#toReasonsButton").addEventListener("click", () => scrollToSection("reasons"));
  $("#reasonButton").addEventListener("click", revealReason);
  $("#reasonJar").addEventListener("click", revealReason);
  $("#reasonJar").addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      revealReason();
    }
  });
  $("#openLetterButton").addEventListener("click", openLetter);
  $("#modalClose").addEventListener("click", closePhoto);
  $("#photoModal").addEventListener("click", (event) => {
    if (event.target === $("#photoModal")) closePhoto();
  });
  document.addEventListener("keydown", (event) => {
    if (!$("#photoModal").classList.contains("hidden") && event.key === "Escape") {
      closePhoto();
      return;
    }
    if (!$("#photoModal").classList.contains("hidden") && event.key === "Tab") {
      const focusable = Array.from($("#photoModal").querySelectorAll("button, [href], [tabindex]:not([tabindex='-1'])"))
        .filter((element) => !element.hasAttribute("disabled") && !element.classList.contains("hidden"));
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });
  $("#replayButton").addEventListener("click", () => {
    birthdayAudio?.stopAll();
    window.scrollTo(0, 0);
    window.location.reload();
  });

  const finalSection = $("#final");
  if ("IntersectionObserver" in window) {
    let finalCelebrated = false;
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting) && !finalCelebrated) {
        finalCelebrated = true;
        celebrate(55);
      }
    }, { threshold: 0.45 });
    observer.observe(finalSection);
  }
}

document.addEventListener("DOMContentLoaded", init);
