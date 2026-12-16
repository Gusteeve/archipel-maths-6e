/**
 * ============================================================================
 * CORE/UTILS.JS — Synthétiseur Audio, Utilitaires Mathématiques & Géométrie
 * ============================================================================
 */
window.AudioFX = {
  enabled: false,
  ctx: null,
  toggle() {
    this.enabled = !this.enabled;
    const btn = document.getElementById('btnToggleSound');
    btn.textContent = this.enabled ? '🔊 Son activé' : '🔇 Son coupé';
    if (this.enabled) {
      this.initCtx();
      this.playTone(523.25, 0.12, 'sine');
    }
  },
  initCtx() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
  },
  playTone(freq, duration, type = 'sine', delay = 0) {
    if (!this.enabled) return;
    this.initCtx();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime + delay);
    gain.gain.setValueAtTime(0.08, this.ctx.currentTime + delay);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + delay + duration);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(this.ctx.currentTime + delay);
    osc.stop(this.ctx.currentTime + delay + duration);
  },
  success() {
    this.playTone(523.25, 0.14, 'triangle', 0);
    this.playTone(659.25, 0.14, 'triangle', 0.1);
    this.playTone(783.99, 0.22, 'triangle', 0.2);
  },
  wrong() {
    this.playTone(220, 0.18, 'sawtooth', 0);
    this.playTone(185, 0.24, 'sawtooth', 0.14);
  },
  fanfare() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => this.playTone(f, 0.2, 'triangle', i * 0.11));
  }
};

window.MathFmt = {
  randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  },
  pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  },
  shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  },
  formatInt(n) {
    return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  },
  formatDec(num, decimals = null) {
    let s = decimals !== null ? Number(num).toFixed(decimals) : Number(num).toFixed(6);
    if (s.includes('.')) s = s.replace(/0+$/, '').replace(/\.$/, '');
    const parts = s.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    return parts.length > 1 ? parts[0] + ',' + parts[1] : parts[0];
  },
  fracHtml(num, den) {
    return `<span class="frac"><span class="num">${typeof num === 'number' ? this.formatInt(num) : num}</span><span class="den">${typeof den === 'number' ? this.formatInt(den) : den}</span></span>`;
  },
  normalize(str) {
    return String(str || '').trim().toLowerCase().replace(/\s+/g, '').replace(/\./g, ',');
  }
};

window.GeoLabels = {
  triplets: [['A','B','C'], ['R','S','T'], ['E','F','G'], ['K','L','P'], ['M','N','P'], ['U','V','W']],
  quads:    [['A','I','B','C'], ['R','M','S','T'], ['E','K','F','G'], ['P','J','Q','R']],
  isolated: ['D', 'H', 'Z', 'W', 'Y', 'O'],
  lineNames:['(d)', '(Δ)', '(g)', '(h)', '(m)', '(k)'],
  triplet() { return MathFmt.pick(this.triplets); },
  quad()    { return MathFmt.pick(this.quads); },
  otherPoint(exclude) {
    const pool = this.isolated.filter(l => !exclude.includes(l));
    return MathFmt.pick(pool.length ? pool : ['X']);
  },
  line()    { return MathFmt.pick(this.lineNames); }
};
