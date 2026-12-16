/**
 * ============================================================================
 * CORE/TRACER.JS — Zoom Plein Écran & Trousse Géométrique (Règle, Compas, Équerre)
 * ============================================================================
 */
window.Tracer = {
  tool: 'line',
  drawings: [],
  vbW: 600,
  vbH: 360,
  p1: { x: 170, y: 245 },
  p2: { x: 430, y: 115 },
  squarePos: { x: 270, y: 180, angle: 0 },
  dragging: null,

  open() {
    const svgBox = document.getElementById('questionSvgBox');
    const wrap = document.getElementById('tracerCanvasWrap');
    if (!svgBox || !wrap || !svgBox.innerHTML.trim()) return;

    // Détecte le viewBox de la figure pour garder les deux poignées visibles et un ratio fidèle
    const vbMatch = svgBox.innerHTML.match(/viewBox="\s*([\d.-]+)[\s,]+([\d.-]+)[\s,]+([\d.]+)[\s,]+([\d.]+)\s*"/);
    const srcW = vbMatch ? parseFloat(vbMatch[3]) : 600;
    const srcH = vbMatch ? parseFloat(vbMatch[4]) : 360;
    const ratio = (srcW > 0 && srcH > 0) ? (srcH / srcW) : (360 / 600);
    this.vbW = 600;
    this.vbH = Math.max(180, Math.min(480, Math.round(600 * ratio)));
    this.p1 = { x: Math.round(this.vbW * 0.28), y: Math.round(this.vbH * 0.68) };
    this.p2 = { x: Math.round(this.vbW * 0.72), y: Math.round(this.vbH * 0.32) };
    this.squarePos = { x: Math.round(this.vbW * 0.44), y: Math.round(this.vbH * 0.56), angle: 0 };

    // Clone le SVG sans dupliquer les IDs internes
    const cleanSvg = svgBox.innerHTML.replace(/\sid="[^"]+"/g, '');
    wrap.innerHTML = `
      ${cleanSvg}
      <svg id="tracerOverlaySvg" class="tracer-overlay" viewBox="0 0 ${this.vbW} ${this.vbH}" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg"></svg>
    `;
    this.setTool(this.tool || 'line');
    this.bindEvents();
    document.getElementById('tracerModalBackdrop').classList.add('open');
  },

  close() {
    document.getElementById('tracerModalBackdrop').classList.remove('open');
  },

  setTool(toolName) {
    this.tool = toolName;
    document.querySelectorAll('.tracer-tool-btn').forEach(b => b.classList.remove('active'));
    const btnMap = { line: 'toolBtnLine', compass: 'toolBtnCompass', square: 'toolBtnSquare' };
    const activeBtn = document.getElementById(btnMap[toolName]);
    if (activeBtn) activeBtn.classList.add('active');

    const stampBtn = document.getElementById('btnStampTrace');
    const helpEl = document.getElementById('tracerHelpText');
    if (toolName === 'line') {
      if (stampBtn) { stampBtn.style.display = 'inline-flex'; stampBtn.textContent = '✏️ Fixer cette droite'; }
      if (helpEl) helpEl.innerHTML = 'Déplace les <strong>2 poignées bleues</strong> pour régler ta droite (bissectrice, médiatrice, alignement), puis clique sur <strong>Fixer cette droite</strong>.';
    } else if (toolName === 'compass') {
      if (stampBtn) { stampBtn.style.display = 'inline-flex'; stampBtn.textContent = '✏️ Tracer ce cercle'; }
      if (helpEl) helpEl.innerHTML = 'Place le <strong>centre rouge</strong> et règle l’écartement avec la <strong>poignée bleue</strong>, puis clique sur <strong>Tracer ce cercle</strong>.';
    } else {
      if (stampBtn) stampBtn.style.display = 'none';
      if (helpEl) helpEl.innerHTML = 'Fais glisser le <strong>sommet vert (angle droit)</strong> pour déplacer l’équerre et tire la <strong>poignée jaune</strong> pour la faire pivoter.';
    }
    this.renderOverlay();
  },

  clearDrawings() {
    this.drawings = [];
    this.renderOverlay();
  },

  stampCurrent() {
    if (this.tool === 'line') {
      this.drawings.push({ type: 'line', x1: this.p1.x, y1: this.p1.y, x2: this.p2.x, y2: this.p2.y });
    } else if (this.tool === 'compass') {
      const r = Math.hypot(this.p2.x - this.p1.x, this.p2.y - this.p1.y);
      this.drawings.push({ type: 'circle', cx: this.p1.x, cy: this.p1.y, r });
    }
    AudioFX.playTone(620, 0.06, 'triangle');
    this.renderOverlay();
  },

  getExtendedLine(x1, y1, x2, y2) {
    const dx = x2 - x1, dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    if (len < 1) return { ax: x1, ay: y1, bx: x2, by: y2 };
    const ux = dx / len, uy = dy / len;
    return { ax: x1 - ux * 900, ay: y1 - uy * 900, bx: x2 + ux * 900, by: y2 + uy * 900 };
  },

  renderOverlay() {
    const ov = document.getElementById('tracerOverlaySvg');
    if (!ov) return;
    let html = '';

    // 1. Tracés déjà fixés par l'élève
    this.drawings.forEach(d => {
      if (d.type === 'line') {
        const ext = this.getExtendedLine(d.x1, d.y1, d.x2, d.y2);
        html += `<line x1="${ext.ax}" y1="${ext.ay}" x2="${ext.bx}" y2="${ext.by}" stroke="#7C3AED" stroke-width="2.2" stroke-dasharray="6,4" opacity="0.85"/>`;
      } else if (d.type === 'circle') {
        html += `<circle cx="${d.cx}" cy="${d.cy}" r="${d.r}" fill="none" stroke="#7C3AED" stroke-width="2.2" stroke-dasharray="6,4" opacity="0.85"/>`;
      }
    });

    // 2. Instrument actif
    if (this.tool === 'line') {
      const ext = this.getExtendedLine(this.p1.x, this.p1.y, this.p2.x, this.p2.y);
      html += `<line x1="${ext.ax}" y1="${ext.ay}" x2="${ext.bx}" y2="${ext.by}" stroke="#0284C7" stroke-width="2.5"/>`;
      html += `<line x1="${this.p1.x}" y1="${this.p1.y}" x2="${this.p2.x}" y2="${this.p2.y}" stroke="#0C4A6E" stroke-width="3.5"/>`;
      html += `<circle cx="${this.p1.x}" cy="${this.p1.y}" r="11" fill="#0284C7" stroke="#FFFFFF" stroke-width="2.5" data-handle="p1" style="cursor:grab"/>`;
      html += `<circle cx="${this.p2.x}" cy="${this.p2.y}" r="11" fill="#0284C7" stroke="#FFFFFF" stroke-width="2.5" data-handle="p2" style="cursor:grab"/>`;
    } else if (this.tool === 'compass') {
      const r = Math.hypot(this.p2.x - this.p1.x, this.p2.y - this.p1.y);
      html += `<circle cx="${this.p1.x}" cy="${this.p1.y}" r="${r}" fill="rgba(2,132,199,0.06)" stroke="#0284C7" stroke-width="2.4" stroke-dasharray="5,3"/>`;
      html += `<line x1="${this.p1.x}" y1="${this.p1.y}" x2="${this.p2.x}" y2="${this.p2.y}" stroke="#DC2626" stroke-width="2"/>`;
      html += `<circle cx="${this.p1.x}" cy="${this.p1.y}" r="10" fill="#DC2626" stroke="#FFFFFF" stroke-width="2.5" data-handle="p1" style="cursor:grab"/>`;
      html += `<circle cx="${this.p2.x}" cy="${this.p2.y}" r="11" fill="#0284C7" stroke="#FFFFFF" stroke-width="2.5" data-handle="p2" style="cursor:grab"/>`;
    } else if (this.tool === 'square') {
      const { x, y, angle } = this.squarePos;
      const rad = (angle * Math.PI) / 180;
      const rx = x + Math.cos(rad) * 145, ry = y + Math.sin(rad) * 145;
      html += `<g transform="translate(${x}, ${y}) rotate(${angle})">
        <polygon points="0,0 165,0 0,-115" fill="rgba(16,185,129,0.18)" stroke="#059669" stroke-width="2.5"/>
        <rect x="0" y="-16" width="16" height="16" fill="rgba(5,150,105,0.28)" stroke="#059669" stroke-width="1.8"/>
      </g>`;
      html += `<circle cx="${x}" cy="${y}" r="11" fill="#059669" stroke="#FFFFFF" stroke-width="2.5" data-handle="sqMove" style="cursor:move"/>`;
      html += `<circle cx="${rx}" cy="${ry}" r="10" fill="#F59E0B" stroke="#FFFFFF" stroke-width="2.5" data-handle="sqRot" style="cursor:grab"/>`;
    }

    ov.innerHTML = html;
  },

  bindEvents() {
    const ov = document.getElementById('tracerOverlaySvg');
    if (!ov) return;

    const toSvgCoords = (evt) => {
      const rect = ov.getBoundingClientRect();
      const clientX = evt.touches ? evt.touches[0].clientX : evt.clientX;
      const clientY = evt.touches ? evt.touches[0].clientY : evt.clientY;
      return {
        x: Math.max(12, Math.min(this.vbW - 12, ((clientX - rect.left) / rect.width) * this.vbW)),
        y: Math.max(12, Math.min(this.vbH - 12, ((clientY - rect.top) / rect.height) * this.vbH))
      };
    };

    const onDown = (e) => {
      const h = e.target?.getAttribute?.('data-handle');
      if (h) {
        this.dragging = h;
        e.preventDefault();
      }
    };

    const onMove = (e) => {
      if (!this.dragging) return;
      e.preventDefault();
      const pt = toSvgCoords(e);
      if (this.dragging === 'p1') this.p1 = pt;
      else if (this.dragging === 'p2') this.p2 = pt;
      else if (this.dragging === 'sqMove') {
        this.squarePos.x = pt.x;
        this.squarePos.y = pt.y;
      } else if (this.dragging === 'sqRot') {
        this.squarePos.angle = (Math.atan2(pt.y - this.squarePos.y, pt.x - this.squarePos.x) * 180) / Math.PI;
      }
      this.renderOverlay();
    };

    const onUp = () => { this.dragging = null; };

    ov.onmousedown = onDown;
    ov.ontouchstart = onDown;
    window.onmousemove = onMove;
    window.ontouchmove = onMove;
    window.onmouseup = onUp;
    window.ontouchend = onUp;
  }
};
