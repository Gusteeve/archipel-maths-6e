/**
 * ============================================================================
 * CORE/MAP.JS — Carte Maritime, Navires, Vague Glissante, Pontons & God Mode
 * ============================================================================
 */
Object.assign(window.App, {
  showMap() {
    this.Timer.stop();
    this.switchView('viewMap');
    if (window.DysComfort) DysComfort.refreshRemediationBanner();
    this.renderMap();
  },

  getIslandProgress(islandId) {
    const stg = this.currentUser?.islands?.[islandId]?.stages || {};
    let done = 0;
    for (let s = 1; s <= 4; s++) {
      if (stg[s]?.validated) done++;
    }
    return done;
  },

  toggleGodMode() {
    if (!this.isProfUser()) return;
    this.godMode = !this.godMode;
    this.renderMap();
    if (document.getElementById('viewIsland').classList.contains('active') && this.currentIslandId) {
      this.renderIslandStages();
    }
    this.showToast(this.godMode
      ? '⚡ God Mode activé : accès libre à toutes les îles, pontons et énigmes.'
      : '🔒 Mode élève activé : règles de progression appliquées.');
  },

  isIslandCustomOpen(islandId) {
    if (window.ClassTools) {
      const cs = ClassTools.getClassSettings();
      if (cs.customOpenIslands && cs.customOpenIslands[islandId]) return true;
    }
    return false;
  },

  checkIslandAccess(targetId) {
    if (this.godMode || this.isIslandCustomOpen(targetId)) {
      return { allowed: true, missing: [] };
    }
    const missing = [];
    for (let k = 1; k < targetId; k++) {
      if (!this.pilotage[k] || !window.ISLANDS_DATA[k]) continue;
      const dist = targetId - k;
      const required = dist === 1 ? 2 : (dist === 2 ? 3 : 4);
      const done = this.getIslandProgress(k);
      if (done < required) {
        missing.push({ islandId: k, done, required });
      }
    }
    return { allowed: missing.length === 0, missing };
  },

  findNextMission() {
    for (const isl of window.ISLANDS_META) {
      const canEnter = Boolean(this.pilotage[isl.id]) || this.godMode;
      if (canEnter && window.ISLANDS_DATA[isl.id]) {
        const access = this.checkIslandAccess(isl.id);
        const done = this.getIslandProgress(isl.id);
        if (access.allowed && done < 4) {
          return { island: isl, nextStage: done + 1 };
        }
      }
    }
    return null;
  },

  resumeNextMission() {
    const next = this.findNextMission();
    if (next) {
      this.openIsland(next.island.id);
    } else {
      this.showToast('🎉 Toutes les îles accessibles sont terminées ! Tu peux tenter les Énigmes du Pirate.');
    }
  },

  renderShipSvg(shipId, x, y) {
    let inner = '';
    if (shipId === 'caravelle') {
      inner = `
        <path d="M -23 16 Q -10 19 2 16 T 25 16" fill="none" stroke="#FFFFFF" stroke-width="2" opacity="0.88"/>
        <path d="M -19 4 L 19 4 L 13 15 L -13 15 Z" fill="#0369A1" stroke="#0C4A6E" stroke-width="1.6"/>
        <line x1="-15" y1="8" x2="15" y2="8" stroke="#FBBF24" stroke-width="1.6"/>
        <line x1="-4" y1="4" x2="-4" y2="-19" stroke="#451A03" stroke-width="2"/>
        <line x1="6" y1="4" x2="6" y2="-23" stroke="#451A03" stroke-width="2.2"/>
        <path d="M 7 -21 Q 21 -11 19 2 L 7 2 Z" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.2"/>
        <path d="M -3 -17 Q 7 -9 5 2 L -3 2 Z" fill="#FFFDF8" stroke="#0284C7" stroke-width="1.2"/>
        <polygon points="6,-23 15,-20 6,-17" fill="#F59E0B"/>
      `;
    } else if (shipId === 'galion') {
      inner = `
        <path d="M -25 16 Q -11 20 2 16 T 27 16" fill="none" stroke="#FEF08A" stroke-width="2.2" opacity="0.9"/>
        <path d="M -21 3 L 21 3 L 14 15 L -14 15 Z" fill="#78350F" stroke="#F59E0B" stroke-width="1.8"/>
        <line x1="-17" y1="8" x2="17" y2="8" stroke="#FDE047" stroke-width="2"/>
        <line x1="-7" y1="3" x2="-7" y2="-20" stroke="#451A03" stroke-width="2"/>
        <line x1="4" y1="3" x2="4" y2="-25" stroke="#451A03" stroke-width="2.4"/>
        <path d="M 5 -23 Q 22 -12 20 1 L 5 1 Z" fill="#FFFDF8" stroke="#D97706" stroke-width="1.4"/>
        <path d="M -6 -18 Q 5 -9 3 1 L -6 1 Z" fill="#FEF3C7" stroke="#D97706" stroke-width="1.3"/>
        <path d="M -8 -14 Q -19 -6 -17 1 L -8 1 Z" fill="#FDE68A" stroke="#D97706" stroke-width="1.2"/>
        <polygon points="4,-25 15,-21 4,-18" fill="#DC2626"/>
      `;
    } else if (shipId === 'amiral') {
      inner = `
        <circle cx="0" cy="-3" r="26" fill="rgba(253, 224, 71, 0.25)"/>
        <path d="M -26 16 Q -12 20 2 16 T 28 16" fill="none" stroke="#FDE047" stroke-width="2.4"/>
        <path d="M -22 3 L 22 3 L 15 15 L -15 15 Z" fill="#1E1B4B" stroke="#FBBF24" stroke-width="2"/>
        <line x1="-18" y1="8" x2="18" y2="8" stroke="#FBBF24" stroke-width="2.2"/>
        <line x1="-7" y1="3" x2="-7" y2="-21" stroke="#FBBF24" stroke-width="2"/>
        <line x1="4" y1="3" x2="4" y2="-26" stroke="#FBBF24" stroke-width="2.4"/>
        <path d="M 5 -24 Q 23 -12 21 1 L 5 1 Z" fill="#FEF9C3" stroke="#F59E0B" stroke-width="1.5"/>
        <path d="M -6 -19 Q 6 -9 4 1 L -6 1 Z" fill="#E0F2FE" stroke="#F59E0B" stroke-width="1.4"/>
        <text x="12" y="-8" font-size="9" fill="#D97706">★</text>
        <polygon points="4,-26 16,-22 4,-19" fill="#F59E0B"/>
      `;
    } else {
      inner = `
        <path d="M -22 16 Q -10 19 2 16 T 24 16" fill="none" stroke="#FFFFFF" stroke-width="2" opacity="0.85"/>
        <path d="M -18 5 L 18 5 L 12 15 L -12 15 Z" fill="#78350F" stroke="#451A03" stroke-width="1.6"/>
        <line x1="-14" y1="8" x2="14" y2="8" stroke="#F59E0B" stroke-width="1.5"/>
        <line x1="0" y1="5" x2="0" y2="-22" stroke="#451A03" stroke-width="2.2"/>
        <path d="M 1 -20 Q 17 -10 15 3 L 1 3 Z" fill="#FFFDF8" stroke="#CBD5E1" stroke-width="1.2"/>
        <path d="M -1 -16 Q -14 -8 -12 3 L -1 3 Z" fill="#FEF3C7" stroke="#F59E0B" stroke-width="1.2"/>
        <polygon points="0,-22 9,-19 0,-16" fill="#DC2626"/>
      `;
    }
    return `<g transform="translate(${x}, ${y})"><g class="svg-ship">${inner}</g></g>`;
  },

  renderMap() {
    const openIds = window.ISLANDS_META.filter(m => this.pilotage[m.id] || this.isIslandCustomOpen(m.id)).map(m => m.id);
    const doneOpen = openIds.filter(id => this.getIslandProgress(id) === 4).length;
    const next = this.findNextMission();
    const summaryEl = document.getElementById('missionSummaryText');
    const resumeBtn = document.getElementById('btnResumeMission');

    const isProf = this.isProfUser();
    const godBtn = document.getElementById('btnGodMode');
    if (godBtn) {
      godBtn.style.display = isProf ? 'inline-flex' : 'none';
      godBtn.className = this.godMode ? 'btn-god' : 'btn-god off';
      godBtn.textContent = this.godMode ? '⚡ God Mode : ON' : '🔒 Mode élève';
    }

    const cs = window.ClassTools ? ClassTools.getClassSettings() : {};
    const capPrefix = (cs.weeklyCap && cs.weeklyCap.islandId)
      ? `<span style="background:#FEF3C7; color:#92400E; padding:2px 8px; border-radius:999px; font-size:0.84rem; border:1px solid #F59E0B; margin-right:6px;">📌 Cap de la semaine : Île ${cs.weeklyCap.islandId}${cs.weeklyCap.message ? ' — ' + cs.weeklyCap.message : ''}</span>`
      : '';
    if (next) {
      summaryEl.innerHTML = `${capPrefix}${openIds.length} île(s) ouverte(s) · ${doneOpen} terminée(s) &nbsp;—&nbsp; Prochain objectif : <span style="color:var(--lagoon-deep);">Île ${next.island.id} (Ponton ${next.nextStage}/4)</span>`;
      resumeBtn.style.display = 'inline-flex';
    } else {
      summaryEl.innerHTML = `${openIds.length} île(s) ouverte(s) · <strong>Toutes les îles accessibles sont terminées ! 🏆</strong>`;
      resumeBtn.style.display = 'none';
    }

    const svg = document.getElementById('archipelagoSvg');
    let html = `
      <defs>
        <radialGradient id="lagoonShallow" cx="50%" cy="50%" r="50%">
          <stop offset="55%" stop-color="#67E8F9" stop-opacity="0.72"/>
          <stop offset="100%" stop-color="#38BDF8" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="biome1Grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#86EFAC"/><stop offset="55%" stop-color="#22C55E"/><stop offset="100%" stop-color="#15803D"/>
        </linearGradient>
        <linearGradient id="biome2Grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#BEF264"/><stop offset="55%" stop-color="#65A30D"/><stop offset="100%" stop-color="#3F6212"/>
        </linearGradient>
        <linearGradient id="biome3Grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#6EE7B7"/><stop offset="55%" stop-color="#059669"/><stop offset="100%" stop-color="#065F46"/>
        </linearGradient>
        <linearGradient id="biome4Grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#5EEAD4"/><stop offset="55%" stop-color="#0D9488"/><stop offset="100%" stop-color="#115E59"/>
        </linearGradient>
        <linearGradient id="islandGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FEF08A"/><stop offset="50%" stop-color="#4ADE80"/><stop offset="100%" stop-color="#D97706"/>
        </linearGradient>
        <filter id="fogCloud" x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="5.5"/>
        </filter>
      </defs>

      <image href="assets/carte_archipel.jpg" x="0" y="0" width="1200" height="760" preserveAspectRatio="none"
        onload="document.getElementById('archipelagoSvg').classList.add('has-custom-map')"
        onerror="this.remove()" />
    `;

    html += `<g class="procedural-only">`;
    html += `<g stroke="#0369A1" stroke-width="0.9" opacity="0.18">`;
    for (let gx = 200; gx <= 1000; gx += 200) {
      html += `<line x1="${gx}" y1="0" x2="${gx}" y2="760" stroke-dasharray="4,4"/>`;
    }
    for (let gy = 190; gy <= 570; gy += 190) {
      html += `<line x1="0" y1="${gy}" x2="1200" y2="${gy}" stroke-dasharray="4,4"/>`;
    }
    html += `</g>`;
    html += `
      <g class="svg-wave" opacity="0.42" stroke="#0284C7" stroke-width="2.2" fill="none" stroke-linecap="round">
        <path d="M 70 165 Q 95 155 120 165 T 170 165" />
        <path d="M 940 95 Q 965 85 990 95 T 1040 95" />
        <path d="M 510 715 Q 535 705 560 715 T 610 715" />
        <path d="M 970 695 Q 995 685 1020 695 T 1070 695" />
      </g>
      <g transform="translate(88, 88)">
        <circle cx="0" cy="0" r="48" fill="#FFFDF8" stroke="#78552B" stroke-width="3"/>
        <circle cx="0" cy="0" r="41" fill="none" stroke="#D97706" stroke-width="1.4" stroke-dasharray="3,3"/>
        <g class="svg-needle">
          <polygon points="0,-38 7,-7 38,0 7,7 0,38 -7,7 -38,0 -7,-7" fill="#0E7490"/>
          <polygon points="0,-38 7,-7 0,0" fill="#F59E0B"/>
          <circle cx="0" cy="0" r="4.5" fill="#FFFDF8" stroke="#78552B" stroke-width="1.8"/>
        </g>
        <text x="0" y="-51" text-anchor="middle" font-size="13" font-weight="800" fill="#132A3E">N</text>
        <text x="0" y="61" text-anchor="middle" font-size="12" font-weight="700" fill="#132A3E">S</text>
        <text x="56" y="4" text-anchor="middle" font-size="12" font-weight="700" fill="#132A3E">E</text>
        <text x="-56" y="4" text-anchor="middle" font-size="12" font-weight="700" fill="#132A3E">O</text>
      </g>
    </g>`;

    for (let i = 0; i < window.ISLANDS_META.length - 1; i++) {
      const a = window.ISLANDS_META[i], b = window.ISLANDS_META[i + 1];
      const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2 - 20;
      const aDone = this.getIslandProgress(a.id) === 4;
      const col = aDone ? '#F59E0B' : '#FFFDF8';
      const op = aDone ? '0.96' : '0.45';
      const cls = aDone ? 'svg-route-active' : '';
      html += `<path d="M ${a.x} ${a.y} Q ${mx} ${my} ${b.x} ${b.y}" fill="none"
        stroke="${col}" stroke-width="${aDone ? 4.2 : 2.8}" stroke-dasharray="9,7" opacity="${op}" class="${cls}"/>`;
    }

    const shipTarget = next ? next.island : window.ISLANDS_META[0];
    const equippedShipId = this.currentUser?.equippedShip || 'chaloupe';

    window.ISLANDS_META.forEach(isl => {
      const isOpen = Boolean(this.pilotage[isl.id]) || this.godMode || this.isIslandCustomOpen(isl.id);
      const access = this.checkIslandAccess(isl.id);
      const progress = this.getIslandProgress(isl.id);
      const isCompleted = progress === 4;
      const pirateSolved = Number(this.currentUser?.pirate?.['p' + isl.id] || 0) > 0;
      const landFill = isCompleted ? 'url(#islandGold)' : `url(#biome${isl.biome}Grad)`;
      const nodeClass = !isOpen ? 'locked' : (!access.allowed ? 'prereq-locked' : '');

      html += `<g class="island-node ${nodeClass}" transform="translate(${isl.x}, ${isl.y})" onclick="App.openIsland(${isl.id})">`;
      html += `<g class="procedural-only">
        <ellipse cx="0" cy="4" rx="60" ry="37" fill="url(#lagoonShallow)"/>
        <path d="M -46,6 C -48,-14 -22,-24 2,-22 C 28,-20 48,-10 46,8 C 44,24 22,30 -2,29 C -26,28 -44,22 -46,6 Z" fill="#FDE68A" stroke="#B45309" stroke-width="1.8"/>
        <path class="island-land" d="M -38,2 C -40,-12 -18,-20 2,-18 C 22,-16 38,-8 37,4 C 36,17 18,22 -2,21 C -22,20 -36,15 -38,2 Z" fill="${landFill}"/>
      </g>`;

      html += `<rect x="-26" y="13" width="52" height="7" rx="2" fill="#78350F" stroke="#451A03" stroke-width="1"/>`;
      for (let l = 1; l <= 4; l++) {
        const lx = -27 + l * 10.8;
        const lit = isOpen && progress >= l;
        html += `<circle cx="${lx}" cy="16.5" r="3" fill="${lit ? '#FDE047' : '#334155'}" stroke="${lit ? '#D97706' : '#0F172A'}" stroke-width="1"/>`;
      }

      if (!isOpen) {
        html += `<ellipse class="svg-fog" cx="0" cy="0" rx="54" ry="34" fill="rgba(241,245,249,0.9)" filter="url(#fogCloud)"/>`;
        html += `<g transform="translate(0, 1)">
          <rect x="-10" y="-2" width="20" height="16" rx="4" fill="#475569" stroke="#1E293B" stroke-width="1.2"/>
          <path d="M -6 -2 V -7 A 6 6 0 0 1 6 -7 V -2" fill="none" stroke="#475569" stroke-width="3"/>
        </g>`;
      } else if (!access.allowed) {
        html += `<circle cx="-25" cy="-18" r="13" fill="#B45309" stroke="#FFFDF8" stroke-width="2"/>`;
        html += `<text x="-25" y="-13" text-anchor="middle" font-size="12" font-weight="800" fill="#FFFFFF">${isl.id}</text>`;
        html += `<circle cx="17" cy="-18" r="12" fill="#FFFDF8" stroke="#B45309" stroke-width="2"/>`;
        html += `<text x="17" y="-13" text-anchor="middle" font-size="12">⚓</text>`;
      } else {
        const badgeBg = (!this.pilotage[isl.id] && this.godMode) ? '#7C3AED' : '#0E7490';
        html += `<circle cx="-25" cy="-18" r="13" fill="${badgeBg}" stroke="#FFFDF8" stroke-width="2"/>`;
        html += `<text x="-25" y="-13" text-anchor="middle" font-size="12" font-weight="800" fill="#FFFFFF">${isl.id}</text>`;

        if (isCompleted) {
          html += `<polygon class="svg-beam" points="18,-19 58,-38 58,2" fill="#FEF08A"/>`;
        }
        html += `<rect x="13" y="-17" width="8" height="18" fill="#FFFFFF" stroke="#132A3E" stroke-width="1.2"/>`;
        html += `<rect x="13" y="-12" width="8" height="5" fill="#DC2626"/>`;
        html += `<circle cx="17" cy="-19" r="4.5" fill="${isCompleted ? '#F59E0B' : '#94A3B8'}" stroke="#132A3E" stroke-width="1"/>`;

        if (pirateSolved) {
          html += `<g transform="translate(31, -18)">
            <circle cx="0" cy="0" r="11" fill="#F59E0B" stroke="#78350F" stroke-width="1.8"/>
            <circle cx="0" cy="0" r="7.6" fill="#FBBF24" stroke="#FEF08A" stroke-width="1.2"/>
            <polygon points="0,-5.2 1.5,-1.6 5.2,-1.3 2.3,1.1 3.1,4.8 0,2.8 -3.1,4.8 -2.3,1.1 -5.2,-1.3 -1.5,-1.6" fill="#FFFBEB"/>
          </g>`;
        }
      }

      html += `<rect x="-68" y="28" width="136" height="22" rx="7" fill="rgba(255,253,248,0.96)" stroke="#BFA980" stroke-width="1.4"/>`;
      html += `<text x="0" y="43" text-anchor="middle" font-size="11" font-weight="700" fill="#132A3E">${isl.short}</text>`;
      html += `</g>`;
    });

    html += this.renderShipSvg(equippedShipId, shipTarget.x - 52, shipTarget.y - 24);
    svg.innerHTML = html;
  },

  openIsland(islandId) {
    const meta = window.ISLANDS_META.find(m => m.id === islandId);
    if (!meta) return;
    if (!this.pilotage[islandId] && !this.godMode && !this.isIslandCustomOpen(islandId)) {
      AudioFX.wrong();
      this.showToast('🔒 Cette île est encore dans la brume. Attends que ton professeur l’ouvre !');
      return;
    }
    const access = this.checkIslandAccess(islandId);
    if (!access.allowed) {
      AudioFX.wrong();
      const reqList = access.missing.map(m => `Île ${m.islandId} (${m.done}/${m.required})`).join(', ');
      this.showToast(`⚓ Accostage bloqué : termine d'abord ${reqList} !`);
      return;
    }
    if (!window.ISLANDS_DATA[islandId]) {
      this.showToast(`🚧 Le fichier ile${islandId}.js n'est pas encore créé dans le dépôt.`);
      return;
    }
    this.currentIslandId = islandId;
    this.switchView('viewIsland');
    this.renderIslandStages();
  },

  renderIslandStages() {
    const id = this.currentIslandId;
    const meta = window.ISLANDS_META.find(m => m.id === id);
    const data = window.ISLANDS_DATA[id];
    const stgProgress = this.currentUser?.islands?.[id]?.stages || {};
    const doneCount = this.getIslandProgress(id);

    document.getElementById('islandPeriodBadge').textContent = `${meta.period} · Île ${id} / 19${this.godMode ? ' · ⚡ God Mode' : ''}`;
    document.getElementById('islandTitle').textContent = `Île ${id} — ${meta.title}`;
    document.getElementById('islandSubtitle').textContent = meta.desc;
    document.getElementById('islandStarsBadge').innerHTML = doneCount === 4
      ? `⭐ 4 / 4 pontons · 🗼 Phare allumé (+2 ${coinSvg(16)})`
      : `⭐ ${doneCount} / 4 pontons (+2 ${coinSvg(16)} à 4/4)`;

    const stagesDef = [
      { num: 1, name: 'Ponton 1 — Préparation de la coque', duration: '⏱ Minuteur souple 08:00 · 6 questions', desc: 'Automatismes et application directe des méthodes du chapitre.' },
      { num: 2, name: 'Ponton 2 — Réglage des voiles', duration: '⏱ Chrono libre · 8 questions', desc: 'Approfondissement, cas particuliers, pièges et figures.' },
      { num: 3, name: 'Ponton 3 — Tracé de la route', duration: '⏱ Chrono libre · 10 questions spiralaires', desc: '4 questions du chapitre + 6 questions de révision ciblées sur tes notions fragiles.' },
      { num: 4, name: 'Ponton 4 — Le Voyage', duration: `⏱ Chrono libre · Mission en 5 paliers (🛟 Joker 3 ${coinSvg(14)})`, desc: data.voyageTitle || 'Tâche complexe maritime en 5 paliers enchaînés.' }
    ];

    const grid = document.getElementById('stagesGrid');
    grid.innerHTML = stagesDef.map(s => {
      const prevValidated = this.godMode || s.num === 1 || Boolean(stgProgress[s.num - 1]?.validated);
      const cur = stgProgress[s.num];
      const isValidated = Boolean(cur?.validated);
      const fastTag = (s.num === 1 && cur?.fastBadge) ? ' · ⚡ Éclair' : '';
      const statusClass = isValidated ? 'validated' : (!prevValidated ? 'locked' : '');
      const scoreLabel = cur ? `Meilleur score : ${cur.bestScore}/${cur.total}` : 'Pas encore tenté';

      return `
        <div class="stage-card ${statusClass}">
          <div>
            <span class="stage-badge">${s.duration}${fastTag}</span>
            <h3 style="margin:10px 0 6px; font-size:1.1rem;">${s.name}</h3>
            <p style="margin:0 0 10px; font-size:0.92rem; color:var(--ink-muted);">${s.desc}</p>
            <div style="font-size:0.86rem; font-weight:700; color:${isValidated ? '#15803D' : '#475569'};">
              ${isValidated ? '✅ Validé (≥ 70 %) · ' : ''}${scoreLabel}
            </div>
          </div>
          <button type="button" class="${isValidated ? 'btn-outline' : 'btn-primary'}"
            ${!prevValidated ? 'disabled' : ''}
            onclick="App.startStage(${id}, ${s.num})">
            ${!prevValidated ? '🔒 Valide le ponton ' + (s.num - 1) : (isValidated ? 'Rejouer ce ponton' : 'Embarquer →')}
          </button>
        </div>
      `;
    }).join('');

    if (data.generateStage5) {
      const unlocked = this.godMode || Boolean(stgProgress[2]?.validated);
      const doub = Number(this.currentUser?.pirate?.['p' + id] || stgProgress[5]?.doublons || 0);
      const solved = doub > 0;
      const pirateCard = document.createElement('div');
      pirateCard.className = 'stage-card pirate-card' + (solved ? ' validated' : (!unlocked ? ' locked' : ''));
      pirateCard.innerHTML = `
        <div>
          <img src="assets/coffre.jpg" alt="Coffre" class="pirate-chest-thumb" onerror="this.style.display='none'" />
          <span class="stage-badge" style="background:#FFFDF8; color:#78350F; border:1px solid #D97706;">Bonus Facultatif · Jusqu'à 4 ${coinSvg(14)}</span>
          <h3 style="margin:10px 0 6px; font-size:1.1rem; color:#78350F;">${coinSvg(18)} Épreuve 5 — L'Énigme du Pirate</h3>
          <p style="margin:0 0 10px; font-size:0.92rem; color:#451A03;">
            ${data.pirateTitle || 'Acte I : localise le coffre sur la carte. Acte II : déchiffre le code secret.'}
          </p>
          <div style="font-size:0.86rem; font-weight:800; color:${solved ? '#15803D' : '#78350F'};">
            ${solved ? `✅ Trésor ouvert · ${coinSvg(15)}${doub}/4 Doublons d'or gagnés` : `Rapporte jusqu’à 4 ${coinSvg(15)} Doublons d’or`}
          </div>
        </div>
        <button type="button" class="${solved ? 'btn-outline' : 'btn-gold'}"
          ${!unlocked ? 'disabled' : ''}
          onclick="App.startStage(${id}, 5)">
          ${!unlocked ? '🔒 Valide d’abord le ponton 2' : (solved ? 'Rejouer avec de nouveaux indices' : `Tenter l’énigme ${coinSvg(16)}`)}
        </button>
      `;
      grid.appendChild(pirateCard);
    }
  }
});
