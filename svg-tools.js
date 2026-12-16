/**
 * ============================================================================
 * CORE/SVG-TOOLS.JS — Boîte à outils graphique SVG & 4 Cartes au Trésor variées
 * ============================================================================
 */
window.SVGTools = {
  _escAttr(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  },

  numberLine(opts) {
    const min = opts.min ?? 0, max = opts.max ?? 10, step = opts.step ?? 1, subDiv = opts.subDiv ?? 1;
    const width = 620, height = 115, padL = 40, padR = 45;
    const usableW = width - padL - padR;
    const totalSteps = Math.round((max - min) / step);
    const stepPx = usableW / totalSteps;

    let svg = `<svg viewBox="0 0 ${width} ${height}" width="100%" style="max-width:620px;" xmlns="http://www.w3.org/2000/svg">`;
    svg += `<line x1="${padL - 10}" y1="62" x2="${width - 18}" y2="62" stroke="#132A3E" stroke-width="3"/>`;
    svg += `<polygon points="${width - 12},62 ${width - 24},55 ${width - 24},69" fill="#132A3E"/>`;

    for (let i = 0; i <= totalSteps; i++) {
      const x = padL + i * stepPx;
      const val = +(min + i * step).toFixed(4);
      svg += `<line x1="${x}" y1="48" x2="${x}" y2="76" stroke="#132A3E" stroke-width="2.5"/>`;
      if (!opts.hideLabels || (opts.showLabelsAt && opts.showLabelsAt.includes(val))) {
        svg += `<text x="${x}" y="98" text-anchor="middle" font-family="Lexend, sans-serif" font-size="14" font-weight="700" fill="#132A3E">${MathFmt.formatDec(val)}</text>`;
      }
      if (i < totalSteps && subDiv > 1) {
        for (let s = 1; s < subDiv; s++) {
          const sx = x + (s * stepPx) / subDiv;
          svg += `<line x1="${sx}" y1="54" x2="${sx}" y2="70" stroke="#475569" stroke-width="1.5"/>`;
        }
      }
    }

    (opts.points || []).forEach(pt => {
      const px = padL + ((pt.val - min) / (max - min)) * usableW;
      const col = pt.color || '#DC2626';
      svg += `<circle cx="${px}" cy="62" r="6.5" fill="${col}" stroke="#FFFFFF" stroke-width="2.2"/>`;
      svg += `<text x="${px}" y="34" text-anchor="middle" font-family="Lexend, sans-serif" font-size="16" font-weight="800" fill="${col}">${pt.label}</text>`;
    });

    if (opts.interactive) {
      const totalTicks = totalSteps * subDiv;
      for (let t = 0; t <= totalTicks; t++) {
        const tx = padL + (t / totalTicks) * usableW;
        const tVal = +(min + (t / totalTicks) * (max - min)).toFixed(4);
        svg += `<rect x="${tx - 9}" y="36" width="18" height="46" fill="transparent" style="cursor:pointer"
          onclick="SVGTools._selectNumberLineTick(this, ${tx}, ${tVal})"/>`;
      }
      svg += `<g id="nlSelectedMarker" transform="translate(-60, 62)">
        <circle cx="0" cy="0" r="7" fill="#DC2626" stroke="#FFFFFF" stroke-width="2"/>
        <polygon points="0,-10 -6,-22 6,-22" fill="#DC2626"/>
      </g>`;
    }
    svg += `</svg>`;
    return svg;
  },

  _selectNumberLineTick(el, tx, val) {
    const marker = document.getElementById('nlSelectedMarker');
    if (marker) marker.setAttribute('transform', `translate(${tx}, 62)`);
    App._interactiveVal = MathFmt.formatDec(val);
    const statusEl = document.getElementById('interactiveStatusDisplay');
    if (statusEl) {
      statusEl.textContent = '📍 Repère placé sur la demi-droite graduée ✓';
      statusEl.style.color = '#0E7490';
    }
    AudioFX.playTone(540, 0.05, 'sine');
  },

  placeValueTable(opts = {}) {
    const headers = ['Centaines', 'Dizaines', 'Unités', 'Dixièmes', 'Centièmes', 'Millièmes'];
    const vals = opts.values || ['', '', '', '', '', ''];
    const hi = opts.highlightCol ?? -1;
    const w = 560, colW = 84, startX = 22;

    let svg = `<div style="width:100%; max-width:${w}px; text-align:center;">`;
    svg += `<svg id="pvTableSvg" viewBox="0 0 ${w} 108" width="100%" xmlns="http://www.w3.org/2000/svg">`;
    svg += `<rect x="${startX}" y="6" width="${colW * 3}" height="24" rx="5" fill="#0E7490"/>`;
    svg += `<text x="${startX + colW * 1.5}" y="22" text-anchor="middle" font-size="12" font-weight="800" fill="#FFFFFF">PARTIE ENTIÈRE</text>`;
    svg += `<rect x="${startX + colW * 3 + 12}" y="6" width="${colW * 3}" height="24" rx="5" fill="#0369A1"/>`;
    svg += `<text x="${startX + colW * 4.5 + 12}" y="22" text-anchor="middle" font-size="12" font-weight="800" fill="#FFFFFF">PARTIE DÉCIMALE</text>`;

    for (let i = 0; i < 6; i++) {
      const x = startX + i * colW + (i >= 3 ? 12 : 0);
      const bg = i === hi ? '#FEF3C7' : '#FFFFFF';
      const stroke = i === hi ? '#D97706' : '#94A3B8';
      svg += `<rect x="${x}" y="32" width="${colW}" height="28" fill="#F1F5F9" stroke="#94A3B8" stroke-width="1.4"/>`;
      svg += `<text x="${x + colW / 2}" y="50" text-anchor="middle" font-size="11.5" font-weight="700" fill="#132A3E">${headers[i]}</text>`;
      svg += `<rect x="${x}" y="60" width="${colW}" height="42" fill="${bg}" stroke="${stroke}" stroke-width="${i === hi ? 2.4 : 1.4}"/>`;
      svg += `<text class="pv-cell-txt" x="${x + colW / 2}" y="88" text-anchor="middle" font-size="20" font-weight="800" fill="${vals[i] === '?' ? '#DC2626' : '#132A3E'}">${vals[i] || ''}</text>`;
    }
    svg += `<text x="${startX + colW * 3 + 6}" y="92" text-anchor="middle" font-size="28" font-weight="900" fill="#DC2626">,</text>`;
    svg += `</svg>`;

    if (opts.interactiveShift) {
      SVGTools._pvState = vals.slice();
      svg += `
        <div style="display:flex; justify-content:center; gap:10px; margin-top:8px; flex-wrap:wrap;">
          <button type="button" class="btn-outline" style="min-height:42px; padding:6px 12px; font-size:0.9rem;" onclick="SVGTools._shiftPvTable(-1)">◀ Décaler à gauche (×10)</button>
          <button type="button" class="btn-outline" style="min-height:42px; padding:6px 12px; font-size:0.9rem;" onclick="SVGTools._shiftPvTable(1)">▶ Décaler à droite (÷10)</button>
        </div>
      `;
    }
    svg += `</div>`;
    return svg;
  },

  _shiftPvTable(dir) {
    const arr = SVGTools._pvState;
    if (!arr) return;
    if (dir === -1) {
      if (arr[0] && arr[0] !== '0') return;
      arr.shift();
      arr.push('');
    } else {
      if (arr[5] && arr[5] !== '0') return;
      arr.pop();
      arr.unshift('');
    }
    // Nettoie les zéros parasites puis ajoute uniquement les zéros utiles jusqu'aux unités (index 2)
    let firstNz = -1, lastNz = -1;
    for (let i = 0; i < 6; i++) {
      if (arr[i] && arr[i] !== '0') {
        if (firstNz === -1) firstNz = i;
        lastNz = i;
      }
    }
    if (firstNz === -1) {
      for (let i = 0; i < 6; i++) arr[i] = i === 2 ? '0' : '';
    } else {
      const start = Math.min(firstNz, 2);
      const end = Math.max(lastNz, 2);
      for (let i = 0; i < 6; i++) {
        if (i < start || i > end) arr[i] = '';
        else if (!arr[i]) arr[i] = '0';
      }
    }
    document.querySelectorAll('#pvTableSvg .pv-cell-txt').forEach((el, idx) => {
      el.textContent = arr[idx] || '';
    });
    const intStr = (arr.slice(0, 3).join('') || '0').replace(/^0+(?=\d)/, '') || '0';
    const decStr = arr.slice(3, 6).join('').replace(/0+$/, '');
    App._interactiveVal = decStr ? `${intStr},${decStr}` : intStr;
    const statusEl = document.getElementById('interactiveStatusDisplay');
    if (statusEl) {
      statusEl.textContent = '📊 Chiffres décalés dans le tableau ✓';
      statusEl.style.color = '#0E7490';
    }
    AudioFX.playTone(540, 0.05, 'sine');
  },

  geometryFigure(opts) {
    const w = opts.width || 540, h = opts.height || 300;
    let svg = `<svg viewBox="0 0 ${w} ${h}" width="100%" style="max-width:${w}px;" xmlns="http://www.w3.org/2000/svg">`;

    (opts.circles || []).forEach(c => {
      const dash = c.dashed ? `stroke-dasharray="6,5"` : '';
      svg += `<circle cx="${c.cx}" cy="${c.cy}" r="${c.r}" fill="${c.fill || 'none'}" stroke="${c.color || '#0E7490'}" stroke-width="${c.width || 2.2}" ${dash}/>`;
    });

    (opts.lines || []).forEach(l => {
      const dash = l.dashed ? `stroke-dasharray="7,5"` : '';
      svg += `<line x1="${l.x1}" y1="${l.y1}" x2="${l.x2}" y2="${l.y2}" stroke="${l.color || '#1E293B'}" stroke-width="${l.width || 2.5}" stroke-linecap="round" ${dash}/>`;
      if (l.label) {
        const lx = l.labelPos ? l.labelPos.x : l.x2 - 18;
        const ly = l.labelPos ? l.labelPos.y : l.y2 - 10;
        svg += `<text x="${lx}" y="${ly}" font-family="Lexend, sans-serif" font-size="16" font-style="italic" font-weight="700" fill="${l.color || '#1E293B'}">${l.label}</text>`;
      }
    });

    (opts.rays || []).forEach(r => {
      const col = r.color || '#0284C7';
      svg += `<line x1="${r.x1}" y1="${r.y1}" x2="${r.x2}" y2="${r.y2}" stroke="${col}" stroke-width="2.6" stroke-linecap="round"/>`;
      const ang = Math.atan2(r.y2 - r.y1, r.x2 - r.x1) + Math.PI / 2;
      const dx = Math.cos(ang) * 7, dy = Math.sin(ang) * 7;
      svg += `<line x1="${r.x1 - dx}" y1="${r.y1 - dy}" x2="${r.x1 + dx}" y2="${r.y1 + dy}" stroke="${col}" stroke-width="2.6"/>`;
    });

    (opts.segments || []).forEach(s => {
      const col = s.color || '#132A3E';
      const dash = s.dashed ? `stroke-dasharray="6,5"` : '';
      svg += `<line x1="${s.x1}" y1="${s.y1}" x2="${s.x2}" y2="${s.y2}" stroke="${col}" stroke-width="${s.width || 2.6}" stroke-linecap="round" ${dash}/>`;
      const ang = Math.atan2(s.y2 - s.y1, s.x2 - s.x1);
      const perp = ang + Math.PI / 2;
      const dx = Math.cos(perp) * 7, dy = Math.sin(perp) * 7;
      if (!s.noEndTicks) {
        svg += `<line x1="${s.x1 - dx}" y1="${s.y1 - dy}" x2="${s.x1 + dx}" y2="${s.y1 + dy}" stroke="${col}" stroke-width="2.5"/>`;
        svg += `<line x1="${s.x2 - dx}" y1="${s.y2 - dy}" x2="${s.x2 + dx}" y2="${s.y2 + dy}" stroke="${col}" stroke-width="2.5"/>`;
      }
      if (s.ticks) {
        const mx = (s.x1 + s.x2) / 2, my = (s.y1 + s.y2) / 2;
        const tCol = s.tickColor || '#DC2626';
        const offsets = s.ticks === 1 ? [0] : s.ticks === 2 ? [-4, 4] : [-7, 0, 7];
        offsets.forEach(off => {
          const cx = mx + Math.cos(ang) * off, cy = my + Math.sin(ang) * off;
          const slant = perp + 0.35;
          svg += `<line x1="${cx - Math.cos(slant)*8}" y1="${cy - Math.sin(slant)*8}" x2="${cx + Math.cos(slant)*8}" y2="${cy + Math.sin(slant)*8}" stroke="${tCol}" stroke-width="2.4"/>`;
        });
      }
      if (s.label) {
        const mx = s.labelPos ? s.labelPos.x : (s.x1 + s.x2) / 2;
        const my = s.labelPos ? s.labelPos.y : (s.y1 + s.y2) / 2 - 12;
        svg += `<text x="${mx}" y="${my}" text-anchor="middle" font-family="Lexend, sans-serif" font-size="15" font-weight="700" fill="${col}">${s.label}</text>`;
      }
    });

    (opts.rightAngles || []).forEach(ra => {
      const size = ra.size || 14;
      const u1x = (ra.ax - ra.vx) / Math.hypot(ra.ax - ra.vx, ra.ay - ra.vy);
      const u1y = (ra.ay - ra.vy) / Math.hypot(ra.ax - ra.vx, ra.ay - ra.vy);
      const u2x = (ra.bx - ra.vx) / Math.hypot(ra.bx - ra.vx, ra.by - ra.vy);
      const u2y = (ra.by - ra.vy) / Math.hypot(ra.bx - ra.vx, ra.by - ra.vy);
      const p1x = ra.vx + u1x * size, p1y = ra.vy + u1y * size;
      const p2x = p1x + u2x * size,  p2y = p1y + u2y * size;
      const p3x = ra.vx + u2x * size, p3y = ra.vy + u2y * size;
      svg += `<polygon points="${ra.vx},${ra.vy} ${p1x},${p1y} ${p2x},${p2y} ${p3x},${p3y}" fill="rgba(22,163,74,0.2)" stroke="${ra.color || '#16A34A'}" stroke-width="2"/>`;
    });

    (opts.points || []).forEach(p => {
      const col = p.color || '#132A3E';
      if (p.style === 'tick') {
        const rad = ((p.angle || 0) + 90) * Math.PI / 180;
        const dx = Math.cos(rad) * 7, dy = Math.sin(rad) * 7;
        svg += `<line x1="${p.x - dx}" y1="${p.y - dy}" x2="${p.x + dx}" y2="${p.y + dy}" stroke="${col}" stroke-width="2.6"/>`;
      } else {
        svg += `<line x1="${p.x - 5}" y1="${p.y - 5}" x2="${p.x + 5}" y2="${p.y + 5}" stroke="${col}" stroke-width="2.4"/>`;
        svg += `<line x1="${p.x - 5}" y1="${p.y + 5}" x2="${p.x + 5}" y2="${p.y - 5}" stroke="${col}" stroke-width="2.4"/>`;
      }
      if (p.label) {
        svg += `<text x="${p.x + (p.dx ?? 0)}" y="${p.y + (p.dy ?? -12)}" text-anchor="middle" font-family="Lexend, sans-serif" font-size="16" font-weight="800" fill="${col}">${p.label}</text>`;
      }
      if (p.clickableId) {
        const escId = this._escAttr(p.clickableId);
        const escLbl = this._escAttr(p.label || p.clickableId);
        svg += `<circle class="geo-target-ring" cx="${p.x}" cy="${p.y}" r="17" fill="rgba(245,158,11,0.14)" stroke="#D97706" stroke-width="1.8" stroke-dasharray="4,2"
          data-target-id="${escId}" data-target-display="${escLbl}" style="cursor:pointer" onclick="SVGTools._selectGeoTarget(this)"/>`;
      }
    });

    svg += `</svg>`;
    return svg;
  },

  _selectGeoTarget(el, idVal, labelStr) {
    if (!el) return;
    if (el.classList && el.classList.contains('is-dug')) return;

    document.querySelectorAll('.geo-target-ring').forEach(r => {
      r.setAttribute('fill', 'rgba(245,158,11,0.14)');
      r.setAttribute('stroke', '#D97706');
      r.setAttribute('stroke-width', '1.8');
    });
    document.querySelectorAll('.treasure-target-group:not(.is-dug)').forEach(g => {
      g.classList.remove('is-selected');
    });

    if (el.classList && el.classList.contains('treasure-target-group')) {
      el.classList.add('is-selected');
    } else {
      el.setAttribute('fill', 'rgba(220,38,38,0.3)');
      el.setAttribute('stroke', '#DC2626');
      el.setAttribute('stroke-width', '3');
    }

    const finalId = idVal || el.getAttribute('data-target-id') || '';
    const finalLabel = labelStr || el.getAttribute('data-target-display') || finalId;

    App._interactiveVal = finalId;
    const statusEl = document.getElementById('interactiveStatusDisplay');
    if (statusEl) {
      statusEl.textContent = `📍 Emplacement sélectionné : ${finalLabel} — Clique sur « Valider ma réponse » pour creuser !`;
      statusEl.style.color = '#0E7490';
    }
    AudioFX.playTone(620, 0.06, 'triangle');
  },

  _renderTreasureThemeBg(themeId, w, h) {
    if (themeId === 2) {
      return `
        <rect x="0" y="0" width="${w}" height="${h}" fill="#BAE6FD"/>
        <path d="M 410,0 L 600,0 L 600,155 Q 525,135 480,85 Q 435,55 410,0 Z" fill="#D6D3D1" stroke="#78716C" stroke-width="2"/>
        <path d="M 455,0 L 600,0 L 600,115 Q 540,95 505,55 Z" fill="#A8A29E"/>
        <path d="M 0,245 Q 65,235 105,285 Q 130,315 145,340 L 0,340 Z" fill="#FDE68A" stroke="#B45309" stroke-width="1.6"/>
        <text x="548" y="38" font-size="18" opacity="0.85">🗼</text>
      `;
    }
    if (themeId === 3) {
      return `
        <rect x="0" y="0" width="${w}" height="${h}" fill="#CCFBF1"/>
        <ellipse cx="300" cy="175" rx="255" ry="138" fill="none" stroke="#5EEAD4" stroke-width="14" opacity="0.55"/>
        <path d="M 35,85 C 25,35 95,20 140,42 C 110,65 85,95 62,125 C 40,120 38,102 35,85 Z" fill="#86EFAC" stroke="#15803D" stroke-width="1.6"/>
        <path d="M 485,245 C 515,215 575,230 578,280 C 580,315 530,328 492,310 C 475,295 472,262 485,245 Z" fill="#BBF7D0" stroke="#15803D" stroke-width="1.6"/>
        <text x="72" y="68" font-size="16" opacity="0.85">🌴</text>
        <text x="530" y="285" font-size="16" opacity="0.85">🌋</text>
      `;
    }
    if (themeId === 4) {
      return `
        <rect x="0" y="0" width="${w}" height="${h}" fill="#E0F2FE"/>
        <ellipse cx="145" cy="275" rx="115" ry="38" fill="#FEF3C7" stroke="#F59E0B" stroke-width="1.4" opacity="0.85"/>
        <ellipse cx="475" cy="72" rx="95" ry="32" fill="#FEF3C7" stroke="#F59E0B" stroke-width="1.4" opacity="0.85"/>
        <text x="505" y="78" font-size="16" opacity="0.8">⚓</text>
        <text x="78" y="282" font-size="16" opacity="0.8">🐚</text>
      `;
    }
    return `
      <rect x="0" y="0" width="${w}" height="${h}" fill="#D9F5FA"/>
      <path d="M 0,0 L 135,0 Q 115,65 55,88 Q 25,98 0,105 Z" fill="#FDE68A" stroke="#B45309" stroke-width="1.6"/>
      <path d="M 0,0 L 95,0 Q 75,45 32,62 L 0,70 Z" fill="#86EFAC"/>
      <ellipse cx="525" cy="292" rx="52" ry="26" fill="none" stroke="#FB7185" stroke-width="4" stroke-dasharray="6,4" opacity="0.6"/>
      <text x="28" y="42" font-size="16" opacity="0.85">🌴</text>
    `;
  },

  treasureMap(opts = {}) {
    const w = opts.width || 600, h = opts.height || 340;
    const islId = App.session?.islandId || 1;
    const themeId = opts.theme || (((islId - 1) % 4) + 1);
    const themeNames = {
      1: 'Lagon Corallien',
      2: 'Crique des Falaises',
      3: 'Atoll Volcanique',
      4: 'Bancs de Sable'
    };

    let svg = `<svg id="pirateTreasureSvg" viewBox="0 0 ${w} ${h}" width="100%" style="max-width:${w}px; border-radius:12px; border:2px solid #B45309; background:#D9F5FA;" xmlns="http://www.w3.org/2000/svg">`;

    // 1. Fond vectoriel de secours (masqué automatiquement dès que l'image .jpg charge)
    svg += `<g class="treasure-fallback-bg">${this._renderTreasureThemeBg(themeId, w, h)}</g>`;

    // 2. Illustration dédiée (carte_tresor_1.jpg à carte_tresor_4.jpg)
    svg += `<image href="assets/carte_tresor_${themeId}.jpg" x="0" y="0" width="${w}" height="${h}" preserveAspectRatio="none"
      onload="const fb=this.previousElementSibling; if(fb) fb.style.display='none';"
      onerror="this.remove();" />`;

    // 3. Voile léger (0.26) pour laisser ressortir votre illustration tout en gardant la grille lisible
    svg += `<rect x="24" y="20" width="${w - 48}" height="${h - 40}" rx="12" fill="rgba(255, 253, 248, 0.26)" stroke="#B45309" stroke-width="1.4" stroke-dasharray="5,4"/>`;

    svg += `<rect x="${w - 168}" y="${h - 24}" width="144" height="18" rx="6" fill="rgba(19, 42, 62, 0.84)"/>`;
    svg += `<text x="${w - 96}" y="${h - 11}" text-anchor="middle" font-family="Lexend, sans-serif" font-size="10" font-weight="700" fill="#FDE68A">🧭 ${themeNames[themeId]}</text>`;

    if (opts.grid) {
      const { cols = 8, rows = 5, x0 = 56, y0 = 44, dx = 68, dy = 60, colLabels = ['A','B','C','D','E','F','G','H'], rowLabels = ['1','2','3','4','5'] } = opts.grid;
      for (let c = 0; c < cols; c++) {
        const gx = x0 + c * dx;
        svg += `<line x1="${gx}" y1="${y0 - 14}" x2="${gx}" y2="${y0 + (rows - 1) * dy + 14}" stroke="#0C4A6E" stroke-width="1.2" opacity="0.42"/>`;
        if (colLabels[c]) {
          svg += `<text x="${gx}" y="${y0 - 20}" text-anchor="middle" font-family="Lexend, sans-serif" font-size="11.5" font-weight="800" fill="#0C4A6E">${colLabels[c]}</text>`;
        }
      }
      for (let r = 0; r < rows; r++) {
        const gy = y0 + r * dy;
        svg += `<line x1="${x0 - 16}" y1="${gy}" x2="${x0 + (cols - 1) * dx + 16}" y2="${gy}" stroke="#0C4A6E" stroke-width="1.2" opacity="0.42"/>`;
        if (rowLabels[r]) {
          svg += `<text x="${x0 - 24}" y="${gy + 4}" text-anchor="middle" font-family="Lexend, sans-serif" font-size="11.5" font-weight="800" fill="#0C4A6E">${rowLabels[r]}</text>`;
        }
      }
    }

    (opts.circles || []).forEach(c => {
      svg += `<circle cx="${c.cx}" cy="${c.cy}" r="${c.r}" fill="${c.fill || 'none'}" stroke="${c.color || '#0E7490'}" stroke-width="2" ${c.dashed ? 'stroke-dasharray="6,4"' : ''}/>`;
    });

    (opts.lines || []).forEach(l => {
      svg += `<line x1="${l.x1}" y1="${l.y1}" x2="${l.x2}" y2="${l.y2}" stroke="${l.color || '#132A3E'}" stroke-width="2" ${l.dashed ? 'stroke-dasharray="6,4"' : ''}/>`;
    });

    (opts.segments || []).forEach(s => {
      svg += `<line x1="${s.x1}" y1="${s.y1}" x2="${s.x2}" y2="${s.y2}" stroke="${s.color || '#132A3E'}" stroke-width="2.4" ${s.dashed ? 'stroke-dasharray="6,4"' : ''}/>`;
    });

    (opts.landmarks || []).forEach(lm => {
      const col = lm.color || '#0E7490';
      svg += `<circle cx="${lm.x}" cy="${lm.y}" r="6" fill="${col}" stroke="#FFFFFF" stroke-width="2"/>`;
      if (lm.label) {
        const lw = Math.max(28, String(lm.label).length * 8 + 10);
        svg += `<rect x="${lm.x - lw / 2}" y="${lm.y - 26}" width="${lw}" height="17" rx="5" fill="#132A3E"/>`;
        svg += `<text x="${lm.x}" y="${lm.y - 14}" text-anchor="middle" font-family="Lexend, sans-serif" font-size="11.5" font-weight="800" fill="#FFFFFF">${lm.label}</text>`;
      }
    });

    if (opts.customSvg) {
      svg += opts.customSvg;
    }

    (opts.targets || []).forEach(t => {
      const labelW = Math.max(34, String(t.label || '').length * 8 + 10);
      const escId = this._escAttr(t.id);
      const escDisp = this._escAttr(t.display || t.label || t.id);
      const hitW = Math.max(36, labelW + 4);
      const hitH = t.label ? 54 : 36;
      svg += `<g class="treasure-target-group" data-target-id="${escId}" data-target-display="${escDisp}" style="cursor:pointer" pointer-events="all" onclick="SVGTools._selectGeoTarget(this)">`;
      svg += `<rect x="${t.x - hitW / 2}" y="${t.y - 18}" width="${hitW}" height="${hitH}" rx="10" fill="transparent" pointer-events="all"/>`;
      svg += `<circle class="target-ring" cx="${t.x}" cy="${t.y}" r="15" fill="rgba(255, 253, 248, 0.92)" stroke="#D97706" stroke-width="2.2" stroke-dasharray="3,2"/>`;
      svg += `<circle cx="${t.x}" cy="${t.y}" r="3.5" fill="#B45309"/>`;
      svg += `<g class="dug-cross" stroke="#DC2626" stroke-width="3.2" stroke-linecap="round">
        <line x1="${t.x - 9}" y1="${t.y - 9}" x2="${t.x + 9}" y2="${t.y + 9}"/>
        <line x1="${t.x - 9}" y1="${t.y + 9}" x2="${t.x + 9}" y2="${t.y - 9}"/>
      </g>`;
      if (t.label) {
        svg += `<rect x="${t.x - labelW / 2}" y="${t.y + 17}" width="${labelW}" height="17" rx="5" fill="rgba(255,253,248,0.96)" stroke="#CBD5E1" stroke-width="1" pointer-events="all"/>`;
        svg += `<text x="${t.x}" y="${t.y + 29}" text-anchor="middle" font-family="Lexend, sans-serif" font-size="11" font-weight="800" fill="#132A3E" pointer-events="all">${t.label}</text>`;
      }
      svg += `</g>`;
    });

    svg += `</svg>`;
    return svg;
  },

  protractor(opts = {}) {
    const cx = 220, cy = 200, r = 170;
    const targetAngle = opts.angle ?? 60;
    const rot = opts.rotation ?? 0;
    const rad = (targetAngle * Math.PI) / 180;
    let svg = `<svg viewBox="0 0 440 230" width="100%" style="max-width:440px;" xmlns="http://www.w3.org/2000/svg">`;
    svg += `<line x1="${cx}" y1="${cy}" x2="${cx + 185}" y2="${cy}" stroke="#132A3E" stroke-width="3"/>`;
    svg += `<line x1="${cx}" y1="${cy}" x2="${cx + Math.cos(rad)*185}" y2="${cy - Math.sin(rad)*185}" stroke="#DC2626" stroke-width="3"/>`;
    svg += `<g transform="rotate(${rot} ${cx} ${cy})">`;
    svg += `<path d="M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy} Z" fill="rgba(14,116,144,0.12)" stroke="#0E7490" stroke-width="2"/>`;
    for (let deg = 0; deg <= 180; deg += 5) {
      const a = (deg * Math.PI) / 180;
      const isMajor = deg % 10 === 0;
      const rIn = isMajor ? r - 14 : r - 8;
      svg += `<line x1="${cx + Math.cos(a)*rIn}" y1="${cy - Math.sin(a)*rIn}" x2="${cx + Math.cos(a)*r}" y2="${cy - Math.sin(a)*r}" stroke="#0E7490" stroke-width="${isMajor ? 1.6 : 1}"/>`;
      if (deg % 20 === 0) {
        svg += `<text x="${cx + Math.cos(a)*(r - 26)}" y="${cy - Math.sin(a)*(r - 26) + 4}" text-anchor="middle" font-size="11" font-weight="700" fill="#0C4A6E">${deg}°</text>`;
      }
    }
    svg += `<circle cx="${cx}" cy="${cy}" r="4" fill="#0E7490"/>`;
    svg += `</g></svg>`;
    return svg;
  },

  symmetryGrid(opts = {}) {
    const cols = opts.cols || 10, rows = opts.rows || 8, cell = 34;
    const axisCol = opts.axisCol || 5;
    const givenCells = opts.givenCells || [[2,2],[3,2],[3,3],[2,4]];
    const w = cols * cell, h = rows * cell;
    let svg = `<svg viewBox="0 0 ${w} ${h}" width="100%" style="max-width:${w}px;" xmlns="http://www.w3.org/2000/svg">`;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const isGiven = givenCells.some(g => g[0] === c && g[1] === r);
        const fill = isGiven ? '#0284C7' : '#FFFFFF';
        svg += `<rect x="${c*cell}" y="${r*cell}" width="${cell}" height="${cell}" fill="${fill}" stroke="#CBD5E1" stroke-width="1"
          data-cell="${c},${r}" style="cursor:${c >= axisCol ? 'pointer' : 'default'}"
          onclick="SVGTools._toggleSymCell(this, ${c >= axisCol})"/>`;
      }
    }
    svg += `<line x1="${axisCol*cell}" y1="0" x2="${axisCol*cell}" y2="${h}" stroke="#DC2626" stroke-width="4"/>`;
    svg += `</svg>`;
    return svg;
  },

  _toggleSymCell(el, allowed) {
    if (!allowed) return;
    const active = el.getAttribute('data-selected') === '1';
    el.setAttribute('data-selected', active ? '0' : '1');
    el.setAttribute('fill', active ? '#FFFFFF' : '#F59E0B');
    App._interactiveVal = Array.from(el.parentNode.querySelectorAll('[data-selected="1"]'))
      .map(n => n.getAttribute('data-cell')).sort().join(';');
    const statusEl = document.getElementById('interactiveStatusDisplay');
    if (statusEl) {
      statusEl.textContent = '🟦 Cases sélectionnées sur le quadrillage ✓';
      statusEl.style.color = '#0E7490';
    }
  },

  statChart(opts = {}) {
    const labels = opts.labels || ['A', 'B', 'C', 'D'];
    const values = opts.values || [4, 7, 5, 9];
    const maxVal = Math.max(...values, 10);
    const w = 460, h = 230, padL = 45, padB = 38, padT = 20;
    const chartH = h - padB - padT;
    const barW = Math.min(48, (w - padL - 30) / labels.length - 16);
    let svg = `<svg viewBox="0 0 ${w} ${h}" width="100%" style="max-width:${w}px;" xmlns="http://www.w3.org/2000/svg">`;
    svg += `<line x1="${padL}" y1="${padT}" x2="${padL}" y2="${h - padB}" stroke="#132A3E" stroke-width="2"/>`;
    svg += `<line x1="${padL}" y1="${h - padB}" x2="${w - 15}" y2="${h - padB}" stroke="#132A3E" stroke-width="2"/>`;
    values.forEach((v, idx) => {
      const bh = (v / maxVal) * chartH;
      const bx = padL + 20 + idx * ((w - padL - 30) / labels.length);
      const by = h - padB - bh;
      svg += `<rect x="${bx}" y="${by}" width="${barW}" height="${bh}" fill="#0E7490" rx="4"/>`;
      svg += `<text x="${bx + barW/2}" y="${by - 6}" text-anchor="middle" font-size="13" font-weight="700" fill="#132A3E">${v}</text>`;
      svg += `<text x="${bx + barW/2}" y="${h - 14}" text-anchor="middle" font-size="13" font-weight="700" fill="#132A3E">${labels[idx]}</text>`;
    });
    svg += `</svg>`;
    return svg;
  },

  cubeStack(opts = {}) {
    const grid = opts.grid || [[2, 1], [1, 1]];
    const s = 26, ox = 200, oy = 140;
    const iso = (x, y, z) => [ox + (x - y) * s * 0.866, oy + (x + y) * s * 0.5 - z * s];
    let svg = `<svg viewBox="0 0 400 240" width="100%" style="max-width:400px;" xmlns="http://www.w3.org/2000/svg">`;
    for (let y = 0; y < grid.length; y++) {
      for (let x = 0; x < grid[y].length; x++) {
        for (let z = 0; z < grid[y][x]; z++) {
          const p001 = iso(x, y, z + 1), p101 = iso(x + 1, y, z + 1);
          const p111 = iso(x + 1, y + 1, z + 1), p011 = iso(x, y + 1, z + 1);
          const p100 = iso(x + 1, y, z), p110 = iso(x + 1, y + 1, z), p010 = iso(x, y + 1, z);
          svg += `<polygon points="${p001} ${p101} ${p111} ${p011}" fill="#38BDF8" stroke="#0C4A6E" stroke-width="1.4"/>`;
          svg += `<polygon points="${p011} ${p111} ${p110} ${p010}" fill="#0284C7" stroke="#0C4A6E" stroke-width="1.4"/>`;
          svg += `<polygon points="${p101} ${p100} ${p110} ${p111}" fill="#0369A1" stroke="#0C4A6E" stroke-width="1.4"/>`;
        }
      }
    }
    svg += `</svg>`;
    return svg;
  }
};
