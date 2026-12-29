/* Browser-native music and sound-effect manager. */
(function () {
  const $ = (selector) => document.querySelector(selector);

  class BirthdayAudio {
    constructor(config) {
      this.config = config || {};
      this.musicVolume = Number(this.config.musicVolume ?? 0.20);
      this.effectsVolume = Number(this.config.effectsVolume ?? 0.40);
      this.fadeDuration = Number(this.config.fadeDuration ?? 1500);
      this.loopMusic = this.config.loopMusic !== false;
      this.enabled = this.config.enabled !== false;
      this.tracks = this.config.tracks || {};
      this.effects = this.config.effects || {};
      this.preferenceKey = this.config.preferenceKey || "birthday-audio-preference";
      this.music = null;
      this.currentTrackName = null;
      this.effectCache = new Map();
      this.effectCooldown = new Map();
      this.fadeTimers = new Set();
      this.muted = false;
      this.pausedByUser = false;
      this.started = false;
      this.resumeWhenVisible = false;

      this.loadPreference();
      this.setupControl();
      this.setupVisibilityBehavior();
    }

    loadPreference() {
      try {
        const saved = localStorage.getItem(this.preferenceKey);
        if (saved) this.muted = JSON.parse(saved).muted === true;
      } catch {
        this.muted = false;
      }
    }

    savePreference() {
      try {
        localStorage.setItem(this.preferenceKey, JSON.stringify({ muted: this.muted }));
      } catch {
        // The experience still works when storage is unavailable.
      }
    }

    setupControl() {
      const control = $("#soundToggle");
      if (!control) return;
      control.classList.remove("hidden");
      control.addEventListener("click", () => {
        if (!this.enabled) return;
        if (this.muted) {
          this.toggleMute();
          this.resumeMusic();
        } else {
          this.toggleMute();
        }
      });
      this.updateControl();
    }

    setupVisibilityBehavior() {
      document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
          this.resumeWhenVisible = Boolean(
            this.music && !this.music.paused && !this.muted && !this.pausedByUser
          );
          if (this.resumeWhenVisible) this.music.pause();
          return;
        }

        if (!this.resumeWhenVisible) return;
        this.resumeWhenVisible = false;
        this.resumeMusic();
      });
    }

    updateControl() {
      const control = $("#soundToggle");
      if (!control) return;
      const active = this.enabled && !this.muted;
      control.setAttribute("aria-pressed", String(active));
      control.setAttribute("aria-label", active ? "Mute sound" : "Unmute sound");
      control.innerHTML = active ? '♫ <span>Sound on</span>' : '♪ <span>Sound off</span>';
    }

    canPlayPath(path) {
      return typeof path === "string" && path.trim().length > 0;
    }

    createMusic(trackName) {
      const path = this.tracks[trackName];
      if (!this.canPlayPath(path)) return null;

      const audio = new Audio(path);
      audio.preload = "metadata";
      audio.loop = this.loopMusic;
      audio.volume = this.muted ? 0 : this.clampVolume(this.musicVolume);
      audio.muted = this.muted;
      audio.addEventListener("error", () => {
        // Missing files are silent and do not interrupt the page.
      }, { once: true });
      return audio;
    }

    clampVolume(volume) {
      const number = Number(volume);
      if (!Number.isFinite(number)) return 0;
      return Math.min(1, Math.max(0, number));
    }

    async playElement(audio) {
      if (!audio) return false;
      try {
        await audio.play();
        return true;
      } catch {
        return false;
      }
    }

    async playMusic(trackName) {
      if (!this.enabled || this.muted) return false;
      if (this.currentTrackName === trackName && this.music && !this.music.paused) return true;

      if (this.music) {
        this.music.pause();
        this.music.currentTime = 0;
      }

      const next = this.createMusic(trackName);
      if (!next) return false;
      this.music = next;
      this.currentTrackName = trackName;
      const started = await this.playElement(next);
      if (!started) {
        this.music = null;
        this.currentTrackName = null;
      } else {
        this.started = true;
      }
      this.updateControl();
      return started;
    }

    async startExperience() {
      if (!this.enabled || this.muted) return false;
      if (this.music && !this.music.paused) return true;
      if (this.music) return this.resumeMusic();
      return this.playMusic("main");
    }

    async crossfadeMusic(trackName) {
      if (!this.enabled || this.muted) return false;
      if (this.currentTrackName === trackName && this.music && !this.music.paused) return true;

      const outgoing = this.music;
      const outgoingTrackName = this.currentTrackName;
      const incoming = this.createMusic(trackName);
      if (!incoming) return false;

      this.music = incoming;
      this.currentTrackName = trackName;
      incoming.volume = 0;
      incoming.muted = this.muted;
      const started = await this.playElement(incoming);
      if (!started) {
        this.music = outgoing;
        this.currentTrackName = outgoingTrackName;
        return false;
      }
      this.started = true;

      const targetVolume = this.clampVolume(this.musicVolume);
      const start = performance.now();
      const animate = (now) => {
        const progress = Math.min(1, (now - start) / this.fadeDuration);
        incoming.volume = this.muted ? 0 : targetVolume * progress;
        if (outgoing) outgoing.volume = this.muted ? 0 : targetVolume * (1 - progress);
        if (progress < 1) {
          const timer = requestAnimationFrame(animate);
          this.fadeTimers.add(timer);
        } else {
          if (outgoing) {
            outgoing.pause();
            outgoing.src = "";
            outgoing.load();
          }
        }
      };
      const timer = requestAnimationFrame(animate);
      this.fadeTimers.add(timer);
      this.updateControl();
      return true;
    }

    pauseMusic() {
      if (!this.music) return;
      this.pausedByUser = true;
      this.music.pause();
      this.updateControl();
    }

    async resumeMusic() {
      if (!this.enabled || this.muted) return false;
      this.pausedByUser = false;
      if (!this.music && this.currentTrackName) {
        return this.playMusic(this.currentTrackName);
      }
      if (this.music) {
        if (!this.music.paused) return true;
        const started = await this.playElement(this.music);
        this.updateControl();
        return started;
      }
      return this.playMusic("main");
    }

    playEffect(effectName) {
      if (!this.enabled || this.muted) return false;
      const path = this.effects[effectName];
      if (!this.canPlayPath(path)) return false;

      const now = Date.now();
      const lastPlayed = this.effectCooldown.get(effectName) || 0;
      if (now - lastPlayed < 120) return false;
      this.effectCooldown.set(effectName, now);

      let effect = this.effectCache.get(effectName);
      if (!effect) {
        effect = new Audio(path);
        effect.preload = "auto";
        effect.addEventListener("error", () => {
          this.effectCache.delete(effectName);
        }, { once: true });
        this.effectCache.set(effectName, effect);
      }

      effect.volume = this.clampVolume(this.effectsVolume);
      effect.muted = this.muted;
      if (!effect.paused) effect.pause();
      effect.currentTime = 0;
      this.playElement(effect);
      return true;
    }

    setMusicVolume(volume) {
      this.musicVolume = this.clampVolume(volume);
      if (this.music) {
        this.music.volume = this.muted ? 0 : this.musicVolume;
        this.music.muted = this.muted;
      }
    }

    setEffectsVolume(volume) {
      this.effectsVolume = this.clampVolume(volume);
      this.effectCache.forEach((effect) => {
        effect.volume = this.muted ? 0 : this.effectsVolume;
        effect.muted = this.muted;
      });
    }

    toggleMute() {
      this.muted = !this.muted;
      if (this.music) {
        this.music.volume = this.muted ? 0 : this.musicVolume;
        this.music.muted = this.muted;
      }
      this.effectCache.forEach((effect) => {
        effect.volume = this.muted ? 0 : this.effectsVolume;
        effect.muted = this.muted;
      });
      if (this.muted) {
        this.effectCache.forEach((effect) => {
          if (!effect.paused) effect.pause();
        });
      }
      this.savePreference();
      this.updateControl();
      return this.muted;
    }

    stopAll() {
      this.fadeTimers.forEach((timer) => cancelAnimationFrame(timer));
      this.fadeTimers.clear();
      if (this.music) {
        this.music.pause();
        this.music.src = "";
        this.music.load();
      }
      this.effectCache.forEach((effect) => {
        effect.pause();
        effect.src = "";
        effect.load();
      });
      this.effectCache.clear();
      this.music = null;
      this.currentTrackName = null;
      this.pausedByUser = false;
      this.effectCooldown.clear();
      this.updateControl();
    }
  }

  window.BirthdayAudio = BirthdayAudio;

  
})();