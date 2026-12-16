/**
 * ============================================================================
 * CORE/SYNC.JS — Authentification PIN, Suivi Détaillé (Qui/Quand/Quoi/Combien) & Google Sheets
 * ============================================================================
 */
Object.assign(window.App, {
  isProfUser() {
    if (this.teacherUnlocked) return true;
    return this.currentUser?.prenom?.trim().toLowerCase() === 'prof';
  },

  isRealProfAccount() {
    return this.currentUser?.prenom?.trim().toLowerCase() === 'prof';
  },

  toggleTeacherAccess(enabled) {
    this.teacherUnlocked = Boolean(enabled);
    try { localStorage.setItem('archipel_teacher_unlocked', this.teacherUnlocked ? '1' : '0'); } catch (e) {}
    if (this.teacherUnlocked) this.godMode = true;
    else if (!this.isRealProfAccount()) this.godMode = false;
    this.updateHeaderStats();
    if (document.getElementById('viewMap').classList.contains('active')) this.renderMap();
    if (document.getElementById('logbookModalBackdrop').classList.contains('open')) this.openLogbookModal();
    this.showToast(this.teacherUnlocked
      ? '👑 Mode Enseignant débloqué ! Accès complet activé.'
      : '🔒 Mode Enseignant verrouillé.');
  },

  init() {
    this.loadLocalCache();
    this.fetchInitialData();
    this.setupKeyboardSupport();
    try {
      const remembered = localStorage.getItem('archipel_remembered_user');
      if (remembered) {
        const profRaw = localStorage.getItem('archipel_profile_' + remembered);
        if (profRaw) {
          this.currentUser = JSON.parse(profRaw);
          this.onLoggedIn();
        }
      }
    } catch (e) {}
  },

  showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(this._toastT);
    this._toastT = setTimeout(() => el.classList.remove('show'), 3600);
  },

  setSyncState(state, label) {
    const pill = document.getElementById('syncStatusPill');
    const dot = document.getElementById('syncDot');
    const txt = document.getElementById('syncText');
    pill.style.display = 'inline-flex';
    dot.className = 'sync-dot' + (state === 'pending' ? ' pending' : state === 'offline' ? ' offline' : '');
    txt.textContent = label;
  },

  loadLocalCache() {
    try {
      const sp = localStorage.getItem('archipel_pilotage');
      if (sp) this.pilotage = Object.assign(this.pilotage, JSON.parse(sp));
      const sr = localStorage.getItem('archipel_roster');
      if (sr) this.roster = JSON.parse(sr);
      const so = localStorage.getItem('archipel_outbox');
      if (so) this.syncQueue = JSON.parse(so);
    } catch (e) {}
  },

  async fetchInitialData() {
    if (!APPS_SCRIPT_URL) {
      if (!this.roster.length) {
        this.roster = [
          { prenom: 'Alice', hasPin: false, totalEtoiles: 0, autonomyStars: 0, doublons: 0 },
          { prenom: 'Bilal', hasPin: false, totalEtoiles: 0, autonomyStars: 0, doublons: 0 },
          { prenom: 'Chloé', hasPin: false, totalEtoiles: 0, autonomyStars: 0, doublons: 0 },
          { prenom: 'Élève Démo', hasPin: false, totalEtoiles: 0, autonomyStars: 0, doublons: 0 }
        ];
      }
      this.populateStudentSelect();
      this.setSyncState('offline', 'Mode autonome (local)');
      return;
    }
    try {
      const res = await fetch(APPS_SCRIPT_URL + '?action=init');
      const data = await res.json();
      if (data.ok) {
        this.pilotage = data.pilotage || this.pilotage;
        this.roster = data.roster || this.roster;
        localStorage.setItem('archipel_pilotage', JSON.stringify(this.pilotage));
        localStorage.setItem('archipel_roster', JSON.stringify(this.roster));
        this.populateStudentSelect();
        this.setSyncState('ok', 'Connecté ✓');
      }
    } catch (err) {
      this.populateStudentSelect();
      this.setSyncState('offline', 'Hors-ligne (sauvegarde locale)');
    }
  },

  populateStudentSelect() {
    const sel = document.getElementById('studentSelect');
    sel.innerHTML = '<option value="">-- Choisis ton prénom --</option>';
    this.roster.forEach(st => {
      const opt = document.createElement('option');
      opt.value = st.prenom;
      opt.textContent = st.prenom + (st.hasPin ? ' 🔒' : ' ✨ (1ère connexion)');
      sel.appendChild(opt);
    });
  },

  onSelectStudent() {
    this.clearPin();
    const prenom = document.getElementById('studentSelect').value;
    const st = this.roster.find(s => s.prenom === prenom);
    const lbl = document.getElementById('pinLabel');
    if (!st) lbl.textContent = '2. Ton code secret à 4 chiffres :';
    else if (!st.hasPin && !localStorage.getItem('archipel_pin_' + prenom)) {
      lbl.textContent = '2. Choisis un nouveau code PIN à 4 chiffres :';
    } else {
      lbl.textContent = '2. Saisis ton code PIN à 4 chiffres :';
    }
  },

  pressPin(digit) {
    if (this.pinBuffer.length >= 4) return;
    this.pinBuffer += digit;
    AudioFX.playTone(440 + this.pinBuffer.length * 60, 0.06, 'sine');
    this.renderPinDots();
  },

  clearPin() {
    this.pinBuffer = '';
    this.renderPinDots();
    document.getElementById('loginMessage').textContent = '';
  },

  renderPinDots() {
    document.querySelectorAll('#pinDisplay .pin-dot').forEach((d, idx) => {
      d.textContent = idx < this.pinBuffer.length ? '●' : '•';
    });
  },

  hashPin(prenom, pin) {
    const str = prenom.toLowerCase().trim() + ':' + pin;
    let h = 0x811c9dc5;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 0x01000193);
    }
    return ('00000000' + (h >>> 0).toString(16)).slice(-8);
  },

  async submitLogin() {
    const prenom = document.getElementById('studentSelect').value;
    const msgEl = document.getElementById('loginMessage');
    if (!prenom) { msgEl.textContent = 'Sélectionne d’abord ton prénom.'; return; }
    if (this.pinBuffer.length !== 4) { msgEl.textContent = 'Saisis exactement 4 chiffres.'; return; }

    const pinHash = this.hashPin(prenom, this.pinBuffer);
    msgEl.textContent = 'Ouverture du carnet de bord...';

    const localPin = localStorage.getItem('archipel_pin_' + prenom);
    const localProfileRaw = localStorage.getItem('archipel_profile_' + prenom);

    if (APPS_SCRIPT_URL) {
      try {
        const res = await fetch(APPS_SCRIPT_URL, {
          method: 'POST',
          body: JSON.stringify({ action: 'login', prenom, pinHash })
        });
        const data = await res.json();
        if (!data.ok) {
          msgEl.textContent = data.error || 'Code PIN incorrect.';
          AudioFX.wrong();
          return;
        }
        if (data.pilotage) {
          this.pilotage = data.pilotage;
          localStorage.setItem('archipel_pilotage', JSON.stringify(this.pilotage));
        }
        localStorage.setItem('archipel_pin_' + prenom, pinHash);
        const serverProfile = this.parseStudentProfile(prenom, pinHash, data.student);
        const localProfile = localProfileRaw ? JSON.parse(localProfileRaw) : null;
        this.currentUser = this.mergeProfiles(localProfile, serverProfile);
        this.saveUserLocal();
        this.setSyncState('ok', 'Synchronisé ✓');
      } catch (e) {
        if (localPin && localPin !== pinHash) {
          msgEl.textContent = 'Code PIN incorrect (hors-ligne).';
          AudioFX.wrong();
          return;
        }
        localStorage.setItem('archipel_pin_' + prenom, pinHash);
        this.currentUser = localProfileRaw ? JSON.parse(localProfileRaw) : this.createEmptyProfile(prenom, pinHash);
        this.setSyncState('offline', 'Mode hors-ligne');
      }
    } else {
      if (localPin && localPin !== pinHash) {
        msgEl.textContent = 'Code PIN incorrect.';
        AudioFX.wrong();
        return;
      }
      localStorage.setItem('archipel_pin_' + prenom, pinHash);
      this.currentUser = localProfileRaw ? JSON.parse(localProfileRaw) : this.createEmptyProfile(prenom, pinHash);
    }

    if (document.getElementById('rememberMeCheck').checked) {
      localStorage.setItem('archipel_remembered_user', prenom);
    } else {
      localStorage.removeItem('archipel_remembered_user');
    }

    AudioFX.success();
    this.onLoggedIn();
  },

  createEmptyProfile(prenom, pinHash) {
    return {
      prenom,
      pinHash,
      islands: {},
      pirate: {},
      failedSkills: {},
      activityLog: [],
      bonusDoublons: 0,
      spentDoublons: 0,
      unlockedShips: ['chaloupe'],
      equippedShip: 'chaloupe',
      trophies: [],
      regateRecord: { bestScore: 0, bestTimeSec: 120 },
      remediationCount: 0,
      skillPeaks: {},
      masteredSkills: {}
    };
  },

  parseStudentProfile(prenom, pinHash, st) {
    let parsed = {};
    try { parsed = JSON.parse(st.dataJson || '{}'); } catch (e) {}
    return {
      prenom,
      pinHash,
      islands: parsed.islands || {},
      pirate: parsed.pirate || {},
      failedSkills: parsed.failedSkills || {},
      activityLog: Array.isArray(parsed.activityLog) ? parsed.activityLog : [],
      bonusDoublons: Number(parsed.bonusDoublons || 0),
      spentDoublons: Number(parsed.spentDoublons || 0),
      unlockedShips: Array.isArray(parsed.unlockedShips) && parsed.unlockedShips.length ? parsed.unlockedShips : ['chaloupe'],
      equippedShip: parsed.equippedShip || 'chaloupe',
      trophies: Array.isArray(parsed.trophies) ? parsed.trophies : [],
      regateRecord: parsed.regateRecord || { bestScore: 0, bestTimeSec: 120 },
      remediationCount: Number(parsed.remediationCount || 0),
      skillPeaks: parsed.skillPeaks || {},
      masteredSkills: parsed.masteredSkills || {},
      classSettings: parsed.classSettings || null
    };
  },

  mergeProfiles(localP, serverP) {
    if (!localP) return serverP;
    const merged = this.createEmptyProfile(serverP.prenom, serverP.pinHash);
    const allIds = new Set([...Object.keys(localP.islands || {}), ...Object.keys(serverP.islands || {})]);
    allIds.forEach(id => {
      merged.islands[id] = { stages: {} };
      for (let s = 1; s <= 5; s++) {
        const ls = localP.islands?.[id]?.stages?.[s];
        const ss = serverP.islands?.[id]?.stages?.[s];
        if (ls || ss) {
          merged.islands[id].stages[s] = {
            validated: Boolean(ls?.validated || ss?.validated),
            bestScore: Math.max(ls?.bestScore || 0, ss?.bestScore || 0),
            total: ls?.total || ss?.total || 0,
            bestAutonomy: Math.max(ls?.bestAutonomy || 0, ss?.bestAutonomy || 0),
            maxAutonomy: Math.max(ls?.maxAutonomy || 0, ss?.maxAutonomy || 0),
            fastBadge: Boolean(ls?.fastBadge || ss?.fastBadge),
            doublons: Math.max(ls?.doublons || 0, ss?.doublons || 0),
            lastTimeSec: ls?.lastTimeSec || ss?.lastTimeSec || 0
          };
        }
      }
    });
    merged.pirate = Object.assign({}, serverP.pirate, localP.pirate);
    merged.failedSkills = Object.assign({}, serverP.failedSkills, localP.failedSkills);

    const logMap = new Map();
    [...(serverP.activityLog || []), ...(localP.activityLog || [])].forEach(entry => {
      const key = `${entry.timestamp || entry.date}|${entry.islandId}|${entry.stageNum}|${entry.score}`;
      logMap.set(key, entry);
    });
    merged.activityLog = Array.from(logMap.values()).slice(-40);

    merged.bonusDoublons = Math.max(Number(localP.bonusDoublons || 0), Number(serverP.bonusDoublons || 0));
    merged.spentDoublons = Math.max(Number(localP.spentDoublons || 0), Number(serverP.spentDoublons || 0));
    const shipsSet = new Set(['chaloupe', ...(serverP.unlockedShips || []), ...(localP.unlockedShips || [])]);
    merged.unlockedShips = Array.from(shipsSet);
    merged.equippedShip = localP.equippedShip || serverP.equippedShip || 'chaloupe';
    merged.trophies = Array.from(new Set([...(serverP.trophies || []), ...(localP.trophies || [])]));
    const lr = localP.regateRecord || { bestScore: 0, bestTimeSec: 120 };
    const sr = serverP.regateRecord || { bestScore: 0, bestTimeSec: 120 };
    merged.regateRecord = (lr.bestScore > sr.bestScore || (lr.bestScore === sr.bestScore && lr.bestTimeSec < sr.bestTimeSec)) ? lr : sr;
    merged.remediationCount = Math.max(Number(localP.remediationCount || 0), Number(serverP.remediationCount || 0));
    merged.skillPeaks = Object.assign({}, serverP.skillPeaks || {}, localP.skillPeaks || {});
    merged.masteredSkills = Object.assign({}, serverP.masteredSkills || {}, localP.masteredSkills || {});
    merged.classSettings = localP.classSettings || serverP.classSettings || null;
    return merged;
  },

  saveUserLocal() {
    if (!this.currentUser) return;
    localStorage.setItem('archipel_profile_' + this.currentUser.prenom, JSON.stringify(this.currentUser));
    this.updateHeaderStats();
  },

  getNavalRank(stars) {
    if (stars >= 76) return 'Amiral de l’Archipel';
    if (stars >= 56) return 'Capitaine';
    if (stars >= 36) return 'Lieutenant';
    if (stars >= 20) return 'Timonier';
    if (stars >= 8)  return 'Matelot';
    return 'Mousse';
  },

  getIslandProgressForUser(userObj, islandId) {
    const stg = userObj?.islands?.[islandId]?.stages || {};
    let done = 0;
    for (let s = 1; s <= 4; s++) {
      if (stg[s]?.validated) done++;
    }
    return done;
  },

  computeStatsForProfile(userObj) {
    let totalStars = 0, fastCount = 0, gameDoublons = 0, autonomyStars = 0;
    const completedIslands = [];
    for (let i = 1; i <= 19; i++) {
      const stg = userObj?.islands?.[i]?.stages || {};
      let count = 0;
      for (let s = 1; s <= 4; s++) {
        if (stg[s]?.validated) count++;
        if (s >= 2 && stg[s]?.bestAutonomy) {
          autonomyStars += Number(stg[s].bestAutonomy || 0);
        }
      }
      if (stg[1]?.fastBadge) fastCount++;
      totalStars += count;
      if (count === 4) {
        completedIslands.push(i);
        gameDoublons += 2;
      }
      const pDoub = Number(userObj?.pirate?.['p' + i] || stg[5]?.doublons || 0);
      gameDoublons += pDoub;
    }
    const bonusDoublons = Number(userObj?.bonusDoublons || 0);
    const earnedDoublons = gameDoublons + bonusDoublons;
    const spentDoublons = Number(userObj?.spentDoublons || 0);
    const availableDoublons = Math.max(0, earnedDoublons - spentDoublons);

    const weakSkills = Object.entries(userObj?.failedSkills || {})
      .filter(([, cnt]) => cnt > 0)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([k]) => k);

    return {
      totalStars,
      fastCount,
      autonomyStars,
      gameDoublons,
      bonusDoublons,
      earnedDoublons,
      spentDoublons,
      availableDoublons,
      rank: this.getNavalRank(totalStars),
      completedIslands,
      ilesValideesStr: completedIslands.length ? '|' + completedIslands.join('|') + '|' : '',
      notionsARevoirStr: weakSkills.join(', ')
    };
  },

  computeStats() {
    return this.computeStatsForProfile(this.currentUser);
  },

  updateHeaderStats() {
    if (!this.currentUser) return;
    const stats = this.computeStats();
    const isProf = this.isProfUser();
    const pill = document.getElementById('playerPill');
    pill.style.display = 'inline-flex';
    pill.classList.toggle('is-prof-pill', isProf);
    document.getElementById('btnLogout').style.display = 'inline-flex';
    document.getElementById('playerRankDisplay').textContent = isProf ? 'Enseignant' : stats.rank;
    document.getElementById('playerNameDisplay').textContent = this.currentUser.prenom;
    document.getElementById('playerStarsDisplay').textContent = stats.totalStars;
    document.getElementById('playerAutonomyDisplay').textContent = stats.autonomyStars;
    document.getElementById('playerDoublonsDisplay').textContent = stats.availableDoublons;

    const chip = document.getElementById('playerPillActionChip');
    if (chip) chip.textContent = isProf ? '👑 Classement & Suivi' : '⚓ Chantier';

    const mapSecBtn = document.getElementById('btnMapSecondary');
    if (mapSecBtn) mapSecBtn.textContent = isProf ? '👑 Classement & Suivi' : '⚓ Chantier Naval';
  },

  onLoggedIn() {
    if (this.isProfUser()) {
      this.godMode = true;
    }
    this.updateHeaderStats();
    this.flushOutbox();
    this.startBackgroundPolling();
    this.showMap();
  },

  logout() {
    this.Timer.stop();
    clearTimeout(this.pollTimer);
    localStorage.removeItem('archipel_remembered_user');
    this.currentUser = null;
    this.session = null;
    this.godMode = false;
    this.clearPin();
    document.getElementById('playerPill').style.display = 'none';
    document.getElementById('btnLogout').style.display = 'none';
    document.getElementById('syncStatusPill').style.display = 'none';
    this.switchView('viewLogin');
  },

  switchView(viewId) {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.getElementById(viewId).classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  enqueueSync(latestLogEntry = null) {
    if (!this.currentUser) return;
    const stats = this.computeStats();
    const payload = {
      action: 'sync',
      prenom: this.currentUser.prenom,
      pinHash: this.currentUser.pinHash,
      totalEtoiles: stats.totalStars,
      autonomyStars: stats.autonomyStars,
      ilesValidees: stats.ilesValideesStr,
      doublons: stats.gameDoublons,
      notionsARevoir: stats.notionsARevoirStr,
      latestLog: latestLogEntry,
      dataJson: JSON.stringify({
        islands: this.currentUser.islands,
        pirate: this.currentUser.pirate,
        failedSkills: this.currentUser.failedSkills,
        activityLog: (this.currentUser.activityLog || []).slice(-40),
        bonusDoublons: this.currentUser.bonusDoublons || 0,
        spentDoublons: this.currentUser.spentDoublons || 0,
        unlockedShips: this.currentUser.unlockedShips || ['chaloupe'],
        equippedShip: this.currentUser.equippedShip || 'chaloupe',
        trophies: this.currentUser.trophies || [],
        regateRecord: this.currentUser.regateRecord || { bestScore: 0, bestTimeSec: 120 },
        remediationCount: this.currentUser.remediationCount || 0,
        skillPeaks: this.currentUser.skillPeaks || {},
        masteredSkills: this.currentUser.masteredSkills || {},
        classSettings: this.currentUser.classSettings || undefined
      })
    };
    this.syncQueue = this.syncQueue.filter(item => item.prenom !== payload.prenom);
    this.syncQueue.push(payload);
    localStorage.setItem('archipel_outbox', JSON.stringify(this.syncQueue));
    this.setSyncState('pending', 'Envoi en cours...');
    this.flushOutbox();
  },

  async flushOutbox() {
    if (!APPS_SCRIPT_URL) {
      this.setSyncState('offline', 'Sauvegardé sur appareil ✓');
      return;
    }
    if (!this.syncQueue.length) {
      this.setSyncState('ok', 'Synchronisé ✓');
      return;
    }
    const nextItem = this.syncQueue[0];
    try {
      const res = await fetch(APPS_SCRIPT_URL, { method: 'POST', body: JSON.stringify(nextItem) });
      const data = await res.json();
      if (data.ok) {
        this.syncQueue.shift();
        localStorage.setItem('archipel_outbox', JSON.stringify(this.syncQueue));
        if (data.pilotage) {
          this.pilotage = data.pilotage;
          localStorage.setItem('archipel_pilotage', JSON.stringify(this.pilotage));
        }
        this.setSyncState('ok', 'Synchronisé ✓');
        if (this.syncQueue.length) this.flushOutbox();
      } else {
        this.setSyncState('pending', 'En attente de synchro');
      }
    } catch (err) {
      this.setSyncState('offline', 'Hors-ligne (file conservée)');
    }
  },

  startBackgroundPolling() {
    clearTimeout(this.pollTimer);
    const jitter = Math.floor(Math.random() * 8000);
    this.pollTimer = setTimeout(async () => {
      await this.refreshPilotage(false);
      if (this.currentUser) this.startBackgroundPolling();
    }, 75000 + jitter);
  },

  async refreshPilotage(manual = false) {
    if (!APPS_SCRIPT_URL) {
      if (manual) this.showToast('Carte actualisée (mode autonome).');
      return;
    }
    try {
      const res = await fetch(APPS_SCRIPT_URL + '?action=pilotage');
      const data = await res.json();
      if (data.ok && data.pilotage) {
        this.pilotage = data.pilotage;
        localStorage.setItem('archipel_pilotage', JSON.stringify(this.pilotage));
        if (document.getElementById('viewMap').classList.contains('active')) {
          this.renderMap();
        }
        if (manual) this.showToast('Carte de l’archipel actualisée ✓');
      }
    } catch (e) {
      if (manual) this.showToast('Impossible de joindre Google Sheets (hors-ligne).');
    }
  }
});
