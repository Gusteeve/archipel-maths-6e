/**
 * ============================================================================
 * CORE/TOOLS-PLUS.JS — Confort DYS, Synthèse Vocale (Web Speech API) &
 * Ardoise de Brouillon Tactile Escamotable
 * ============================================================================
 */
window.DysComfort = {
  enabled: false,
  speaking: false,

  init() {
    try {
      this.enabled = localStorage.getItem('archipel_dys_mode') === '1';
    } catch (e) {
      this.enabled = false;
    }
    this.apply();
    // Met à jour le bouton d'entraînement ciblé sur la carte quand la vue change
    this.refreshRemediationBanner();
  },

  apply() {
    if (document.body) {
      document.body.classList.toggle('dys-mode', this.enabled);
    }
    const btn = document.getElementById('btnToggleDys');
    if (btn) {
      btn.textContent = this.enabled ? '👁️ Confort DYS : ON' : '👁️ Confort DYS';
      btn.classList.toggle('is-active', this.enabled);
    }
  },

  toggle() {
    this.enabled = !this.enabled;
    try {
      localStorage.setItem('archipel_dys_mode', this.enabled ? '1' : '0');
    } catch (e) {}
    this.apply();
    if (window.App && App.showToast) {
      App.showToast(this.enabled
        ? '👁️ Mode Confort de lecture (DYS) activé : interligne et espacements augmentés.'
        : '👁️ Mode Confort de lecture désactivé.');
    }
  },

  _htmlToSpeechText(html) {
    if (!html) return '';
    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    let txt = (tmp.textContent || tmp.innerText || '').replace(/\s+/g, ' ').trim();
    txt = txt
      .replace(/×/g, ' fois ')
      .replace(/÷/g, ' divisé par ')
      .replace(/−/g, ' moins ')
      .replace(/=/g, ' égale ')
      .replace(/≠/g, ' est différent de ')
      .replace(/≤/g, ' inférieur ou égal à ')
      .replace(/≥/g, ' supérieur ou égal à ')
      .replace(/</g, ' inférieur à ')
      .replace(/>/g, ' supérieur à ')
      .replace(/°/g, ' degrés ')
      .replace(/cm²/g, ' centimètres carrés ')
      .replace(/dm²/g, ' décimètres carrés ')
      .replace(/m²/g, ' mètres carrés ')
      .replace(/cm³/g, ' centimètres cubes ')
      .replace(/dm³/g, ' décimètres cubes ')
      .replace(/m³/g, ' mètres cubes ')
      .replace(/π/g, ' pi ')
      .replace(/⊥/g, ' est perpendiculaire à ')
      .replace(/∥/g, ' est parallèle à ')
      .replace(/∠/g, ' l’angle ')
      .replace(/€/g, ' euros ');
    return txt;
  },

  stopSpeech() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch (e) {}
    }
    this.speaking = false;
    const btn = document.getElementById('btnSpeakQuestion');
    if (btn) {
      btn.textContent = '🔊 Écouter';
      btn.classList.remove('is-speaking');
    }
  },

  speakQuestion() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      if (window.App && App.showToast) {
        App.showToast('🔇 La synthèse vocale n’est pas disponible sur ce navigateur.');
      }
      return;
    }

    if (this.speaking) {
      this.stopSpeech();
      return;
    }

    const parts = [];
    const storyEl = document.getElementById('storyBanner');
    if (storyEl && storyEl.style.display !== 'none' && storyEl.innerHTML.trim()) {
      parts.push(this._htmlToSpeechText(storyEl.innerHTML));
    }
    const promptEl = document.getElementById('questionPrompt');
    if (promptEl && promptEl.innerHTML.trim()) {
      parts.push(this._htmlToSpeechText(promptEl.innerHTML));
    }

    const fullText = parts.join('. ').trim();
    if (!fullText) return;

    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(fullText);
      utter.lang = 'fr-FR';
      utter.rate = this.enabled ? 0.88 : 0.96;
      utter.pitch = 1.0;

      const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
      const frVoice = voices.find(v => v.lang && v.lang.toLowerCase().startsWith('fr'));
      if (frVoice) utter.voice = frVoice;

      utter.onend = () => this.stopSpeech();
      utter.onerror = () => this.stopSpeech();

      this.speaking = true;
      const btn = document.getElementById('btnSpeakQuestion');
      if (btn) {
        btn.textContent = '⏹️ Stop lecture';
        btn.classList.add('is-speaking');
      }
      window.speechSynthesis.speak(utter);
    } catch (e) {
      this.stopSpeech();
    }
  },

  refreshRemediationBanner() {
    const btn = document.getElementById('btnRemediationMap');
    if (!btn || !window.App || !App.currentUser) return;
    if (App.isProfUser && App.isProfUser()) {
      btn.style.display = 'none';
      return;
    }
    const failed = App.currentUser.failedSkills || {};
    const count = Object.values(failed).filter(v => v > 0).length;
    if (count > 0) {
      btn.style.display = 'inline-flex';
      btn.textContent = `🎯 Mes erreurs (${count})`;
    } else {
      btn.style.display = 'none';
    }
  }
};

window.Scratchpad = {
  isOpen: false,
  drawing: false,
  color: '#132A3E',
  isEraser: false,
  _bound: false,
  _lastX: 0,
  _lastY: 0,

  toggle(forceState) {
    const panel = document.getElementById('scratchpadPanel');
    const btn = document.getElementById('btnToggleScratchpad');
    if (!panel) return;
    this.isOpen = typeof forceState === 'boolean' ? forceState : !this.isOpen;
    panel.style.display = this.isOpen ? 'block' : 'none';
    if (btn) {
      btn.textContent = this.isOpen ? '📝 Masquer l’ardoise' : '📝 Ardoise brouillon';
      btn.classList.toggle('is-active', this.isOpen);
    }
    if (this.isOpen) {
      this._ensureInit();
    }
  },

  _ensureInit() {
    const canvas = document.getElementById('scratchpadCanvas');
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const targetW = Math.max(320, Math.round(rect.width || 640));
    const targetH = 220;
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
    if (this._bound) return;
    this._bound = true;

    const getPos = (e) => {
      const r = canvas.getBoundingClientRect();
      return {
        x: ((e.clientX - r.left) / r.width) * canvas.width,
        y: ((e.clientY - r.top) / r.height) * canvas.height
      };
    };

    canvas.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      canvas.setPointerCapture(e.pointerId);
      const p = getPos(e);
      this.drawing = true;
      this._lastX = p.x;
      this._lastY = p.y;
      const ctx = canvas.getContext('2d');
      ctx.beginPath();
      ctx.arc(p.x, p.y, this.isEraser ? 11 : 1.8, 0, Math.PI * 2);
      if (this.isEraser) {
        ctx.globalCompositeOperation = 'destination-out';
        ctx.fill();
        ctx.globalCompositeOperation = 'source-over';
      } else {
        ctx.fillStyle = this.color;
        ctx.fill();
      }
    });

    canvas.addEventListener('pointermove', (e) => {
      if (!this.drawing) return;
      e.preventDefault();
      const p = getPos(e);
      const ctx = canvas.getContext('2d');
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(this._lastX, this._lastY);
      ctx.lineTo(p.x, p.y);
      if (this.isEraser) {
        ctx.globalCompositeOperation = 'destination-out';
        ctx.lineWidth = 22;
        ctx.stroke();
        ctx.globalCompositeOperation = 'source-over';
      } else {
        ctx.strokeStyle = this.color;
        ctx.lineWidth = 3;
        ctx.stroke();
      }
      this._lastX = p.x;
      this._lastY = p.y;
    });

    const endDraw = () => { this.drawing = false; };
    canvas.addEventListener('pointerup', endDraw);
    canvas.addEventListener('pointercancel', endDraw);
    canvas.addEventListener('pointerleave', endDraw);
  },

  setColor(hex, btnEl) {
    this.color = hex;
    this.isEraser = false;
    document.querySelectorAll('.sp-tool-btn').forEach(b => b.classList.remove('active'));
    if (btnEl) btnEl.classList.add('active');
  },

  setEraser(btnEl) {
    this.isEraser = true;
    document.querySelectorAll('.sp-tool-btn').forEach(b => b.classList.remove('active'));
    if (btnEl) btnEl.classList.add('active');
  },

  clear(silent = false) {
    const canvas = document.getElementById('scratchpadCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (!silent && window.AudioFX) AudioFX.playTone(440, 0.05, 'sine');
  }
};
