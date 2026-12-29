/*
  ================================================================
  PERSONALIZE YOUR BIRTHDAY WEBSITE HERE
  ================================================================
  This is the ONLY file you need to edit for names, words, photos,
  and optional music. Keep the rest of the project unchanged.

  PHOTO FILES:
    Put your photos in assets/images/ and name them:
      memory-01.jpeg, memory-02.jpeg, ... memory-05.jpeg
    PNG or WebP files can also be used if you update the matching filename below.

  MUSIC (OPTIONAL):
    Put an MP3 file in assets/music/ and set soundtrack to:
      "assets/music/birthday-song.mp3"
    Leave it as an empty string to hide the sound button.
*/

window.BIRTHDAY_CONTENT = {
  // 1. THE RECIPIENT
recipientName: "My Dearest Layla (mozty❤️)",

// 2. SHORT MESSAGES
introMessage: "Today is all about celebrating the most beautiful soul in my life, the girl who makes every day brighter just by being in it.",

celebrationMessage: "May your 19th year be filled with happiness, success, beautiful surprises, and dreams coming true. You deserve every little bit of happiness this world has to offer.",

finalMessage: "أتمنى عمرك ما تنسي إنتي مميزة وغالية عندي قد إيه. أنا محظوظ جدًا إنك في حياتي، ونفسي أحتفل معاكي بأعياد ميلاد كتير جاية، وأفضل ماسك إيدك في كل خطوة وكل مرحلة في حياتنا، ونبني سوا المستقبل الجميل اللي بنحلم بيه. بحبك يا لولتي، وإن شاء الله أفضل جنبك العمر كله ❤️💍",

finalSignoff: "Happy 19th Birthday, My Love! ❤️💍",

  // 3. FIVE REASONS (one note is revealed each time the jar is opened)
  reasons: [
    "Your smile has the power to make my entire day better.(ضحكتك فيها كهربا😊💕)",
    "If I had to choose again, I'd still choose you in every lifetime. (لو ليا ألف عمر.. هختارك فيهم ألف مرة يا لولتي 💍)",
    "I want a thousand ordinary days as long as they are with you. (أنا كل اللي أتمناه عمر طويل.. وتفاصيله كلها معاكي يا موزتي 💗)",
    "You turned ordinary moments into my favorite memories. (معاكي حتى العادي بيبقى أحلى من الخيال 🎶💕)",
    "Even the simplest moments become unforgettable when I spend them with you. (أبسط وقت معاكي بيبقى أحلى ذكرى ❤️)",
  ],

  // 4. PHOTO MEMORIES
  memories: [
    { image: "assets/images/memory-01.jpeg", caption: "يا بخت كل لحظة شافت ضحكتك من أول يوم.. ويا بختي أنا اللي بقيت جزء من حكايتك 💕  🥺❤️", date: "the beginning of happy life " },
    { image: "assets/images/memory-02.jpeg", caption: "كل سنة وإنتي أحلى من السنة اللي قبلها.. وكل سنة وأنا بحبك أكتر يا حبيبي 💗", date: "love and joy" },
    { image: "assets/images/memory-03.jpeg", caption: "مش عارف اكتب ايه بصراحه و مش عارف اسمها حتي بس فاكر ان اليوم ده انك كنت مبسوطه انك شوفتيها❤️", date: "Good times " },
    { image: "assets/images/memory-04.jpeg", caption: "ربنا يديم حواليكي الناس اللي بتفرح قلبك.. وتفضلي دايمًا مبسوطة كده 🥰", date: "A wonderful moment" },
    { image: "assets/images/memory-05.jpeg", caption: "وسط كل الناس.. إنتي دايمًا ليكي نور لوحدك ✨❤️", date: "special one " },
    { image: "assets/images/memory-06.jpeg", caption: "عقبال م تكون هي الي بتتصور جنبك في عيد ميلاد الياس😉❤️", date: "future wish" },
    { image: "assets/images/memory-07.jpeg", caption: "كنت مبسوط وفخور بيكي قد الدنيا وده كان اول بريزينتيشن ليكي و مش الاخير  و ان شاء الله اشوفك دايما شاطره و بتححققي احلامك و كل الي نفسك فيه 🫂❤️ ", date: "A special moment" },
  ],

  // 5. EXTRA PASSWORD-LOCKED PHOTO ALBUM
  // Change this password to anything you want, then add memory-06.jpeg onward.
  lockedPhotoPassword: "192004",
  lockedMemories: [
    { image: "assets/images/locked/memory-10.jpeg", caption: "كانت اول نزوله بعد فتره كبيره مكناش خرجنا", date: "First time out" },
    { image: "assets/images/locked/memory-11.jpeg", caption: "اخر خروجه خرجناهاوكان اخر يوم عدل لينا😂", date: "Last day" },
    { image: "assets/images/locked/memory-12.jpeg", caption: " 😉🙈يوم ما كنا بنقدملك في الجامعه ومن غيري كان زمانك في كليه المعاقين", date: "Special day" },
    { image: "assets/images/locked/memory-13.jpeg", caption: "تقريبا دي اكتر حاجه زعلت انها ضاعت ", date: "Lost an item" },
    { image: "assets/images/locked/memory-14.jpeg", caption: "هو الماتشنج ياعم", date: "matchy matchy" },
    { image: "assets/images/locked/memory-15.jpeg", caption: "عيونك دنيا.. وأنا مش عايز منها أرجع 🌍❤️", date: "love memories" },
  ],

  // 5. EXTRA PASSWORD-LOCKED VIDEO
  // Put the video in assets/videos/, then update the source below.
  lockedVideo: {
    title: "A little video I wanted you to keep.",
    caption: "Press play and watch this special moment.",
    src: "assets/videos/video-01.mp4",
    poster: ""
  },
  lockedVideoAfterPhotos: {
    title: "Another little moment for you.",
    caption: "One more favorite moment, just for you.",
    src: "assets/videos/video-02.mp4",
    poster: ""
  },

  // 5. THE LETTER
  letterGreeting: "My Dearest Layla (mozty),",

letterParagraphs: [
  "Having you in my life is one of the greatest blessings I could ever ask for. You are not just the person I love; you are my happiness, my safe place, my best friend, and the person who makes even the simplest moments feel unforgettable.",

  "I am grateful for every moment we have shared, every laugh, every conversation, and every little memory that brings us closer. I cannot wait to create a lifetime of memories with you. No matter what life brings, I promise to stand beside you, support you, and keep choosing you every single day.",

  "I hope this new year brings you endless happiness, success, good health, and everything your beautiful heart wishes for. Never forget how special you are to me, how much I love you, and how excited I am for our future together. You are my today, my tomorrow, and my favorite part of every dream."
],

letterSignoff: "Forever yours, with all my love,",

senderName: "Your future husband ❤️",

  // 6. AUDIO SYSTEM
  // Add the local MP3 files listed below to enable complete audio.
  audio: {
    enabled: true,
    musicVolume: 0.20,
    effectsVolume: 0.40,
    fadeDuration: 1500,
    loopMusic: true,
    preferenceKey: "birthday-audio-preference-v2",
    tracks: {
      main: "assets/music/main-theme.mp3",
      letter: "assets/music/letter-theme.mp3"
    },
    effects: {
      intro: "assets/music/effects/intro.mp3",
      candles: "assets/music/effects/candles.mp3",
      celebration: "assets/music/effects/celebration.mp3",
      camera: "assets/music/effects/camera.mp3",
      error: "assets/music/effects/error.mp3",
      unlock: "assets/music/effects/unlock.mp3",
      jar: "assets/music/effects/jar.mp3",
      envelope: "assets/music/effects/envelope.mp3"
    }
  },

  // Backward-compatible optional music setting.
  soundtrack: ""
};
