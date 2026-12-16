/**
 * ============================================================================
 * CORE/MODALS.JS — Fiche Méthode, Classement & Suivi Prof, Chantier Naval
 * ============================================================================
 */
Object.assign(window.App, {
  _profActiveTab: 'ranking',
  _profSelectedStudent: '',

  openMethodModal() {
    const id = this.currentIslandId || this.session?.islandId;
    const meta = window.ISLANDS_META.find(m => m.id === id);
    const data = window.ISLANDS_DATA[id];
    document.getElementById('methodModalTitle').textContent = `📖 Fiche Méthode — Île ${id} : ${meta?.title || ''}`;
    document.getElementById('methodModalBody').innerHTML = data?.methodSheet
      || `<p><strong>Objectifs du chapitre :</strong> ${meta?.desc || ''}</p>
          <p><strong>Conseil de méthode :</strong> Pose toujours tes recherches, schémas et calculs intermédiaires sur ton <strong>ardoise</strong> ou ton cahier avant de valider.</p>`;
    document.getElementById('methodModalBackdrop').classList.add('open');
  },

  closeMethodModal() {
    document.getElementById('methodModalBackdrop').classList.remove('open');
  },

  async openLogbookModal() {
    if (!this.currentUser) return;
    if (this.isProfUser()) {
      document.getElementById('logbookModalTitle').textContent = '👑 Tableau de Bord Professeur — Classement & Suivi';
      document.getElementById('logbookModalBackdrop').classList.add('open');
      this.renderProfModal();
      // Actualise silencieusement les dernières données Google Sheets si en ligne
      if (APPS_SCRIPT_URL) {
        this.fetchInitialData().then(() => {
          if (document.getElementById('logbookModalBackdrop').classList.contains('open')) {
            this.renderProfModal();
          }
        });
      }
      return;
    }

    document.getElementById('logbookModalTitle').textContent = '🎖️ Carnet de Bord & Chantier Naval';
    this.renderStudentLogbookModal();
    document.getElementById('logbookModalBackdrop').classList.add('open');
  },

  setProfTab(tabName, studentName = null) {
    this._profActiveTab = tabName;
    if (studentName) this._profSelectedStudent = studentName;
    this.renderProfModal();
  },

  getAllStudentsWithProfiles() {
    const list = [];
    this.roster.forEach(st => {
      if (!st.prenom || st.prenom.trim().toLowerCase() === 'prof') return;
      let parsedData = {};
      try {
        if (st.dataJson) parsedData = JSON.parse(st.dataJson);
      } catch (e) {}

      // Fusionne avec un éventuel cache local sur ce poste
      try {
        const localRaw = localStorage.getItem('archipel_profile_' + st.prenom);
        if (localRaw) {
          const localObj = JSON.parse(localRaw);
          parsedData = this.mergeProfiles(localObj, { prenom: st.prenom, pinHash: '', ...parsedData });
        }
      } catch (e) {}

      const stats = this.computeStatsForProfile(parsedData);
      list.push({
        prenom: st.prenom,
        hasPin: Boolean(st.hasPin),
        totalEtoiles: Math.max(Number(st.totalEtoiles || 0), stats.totalStars),
        autonomyStars: Math.max(Number(st.autonomyStars || 0), stats.autonomyStars),
        doublons: Math.max(Number(st.doublons || 0), stats.gameDoublons),
        fastCount: stats.fastCount,
        notionsARevoir: st.notionsARevoir || stats.notionsARevoirStr || '',
        derniereConnexion: st.derniereConnexion || 'Jamais connecté',
        activityLog: Array.isArray(parsedData.activityLog) ? parsedData.activityLog : [],
        failedSkills: parsedData.failedSkills || {}
      });
    });

    list.sort((a, b) => {
      if (b.totalEtoiles !== a.totalEtoiles) return b.totalEtoiles - a.totalEtoiles;
      if (b.autonomyStars !== a.autonomyStars) return b.autonomyStars - a.autonomyStars;
      return b.doublons - a.doublons;
    });
    return list;
  },

  renderProfModal() {
    const students = this.getAllStudentsWithProfiles();
    if (!this._profSelectedStudent && students.length) {
      this._profSelectedStudent = students[0].prenom;
    }

    const tabsHtml = `
      <div class="prof-tabs">
        <button type="button" class="prof-tab-btn ${this._profActiveTab === 'ranking' ? 'active' : ''}" onclick="App.setProfTab('ranking')">🏆 Classement &amp; Résultats (${students.length})</button>
        <button type="button" class="prof-tab-btn ${this._profActiveTab === 'detail' ? 'active' : ''}" onclick="App.setProfTab('detail')">📋 Suivi détaillé par élève</button>
        <button type="button" class="prof-tab-btn ${this._profActiveTab === 'skills' ? 'active' : ''}" onclick="App.setProfTab('skills')">🎯 Compétences &amp; CSV</button>
        <button type="button" class="prof-tab-btn ${this._profActiveTab === 'god' ? 'active' : ''}" onclick="App.setProfTab('god')">⚡ God Mode &amp; Chantier</button>
      </div>
    `;

    let contentHtml = '';

    if (this._profActiveTab === 'ranking') {
      const rowsHtml = students.map((st, idx) => {
        const medal = idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : `#${idx + 1}`;
        return `
          <tr>
            <td style="font-weight:800;">${medal}</td>
            <td style="font-weight:700; color:#132A3E;">${st.prenom}</td>
            <td><strong>⭐ ${st.totalEtoiles}</strong> / 76</td>
            <td><strong>★ ${st.autonomyStars}</strong></td>
            <td>${coinSvg(15)} ${st.doublons}</td>
            <td style="font-size:0.82rem; color:#475569;">${st.derniereConnexion}</td>
            <td>
              <button type="button" class="btn-outline" style="min-height:36px; padding:4px 10px; font-size:0.82rem;" onclick="App.setProfTab('detail', '${st.prenom.replace(/'/g, "\\'")}')">
                🔍 Détail
              </button>
            </td>
          </tr>
        `;
      }).join('');

      contentHtml = `
        <div style="overflow-x:auto;">
          <table class="leaderboard-table">
            <thead>
              <tr>
                <th>Rang</th>
                <th>Élève</th>
                <th>Pontons</th>
                <th>Autonomie</th>
                <th>Doublons</th>
                <th>Dernière activité</th>
                <th>Journal</th>
              </tr>
            </thead>
            <tbody>${rowsHtml || '<tr><td colspan="7">Aucun élève trouvé.</td></tr>'}</tbody>
          </table>
        </div>
      `;
    } else if (this._profActiveTab === 'detail') {
      const selected = students.find(s => s.prenom === this._profSelectedStudent) || students[0];
      const optionsHtml = students.map(s =>
        `<option value="${s.prenom}" ${selected && s.prenom === selected.prenom ? 'selected' : ''}>${s.prenom} (⭐ ${s.totalEtoiles}/76 · ★ ${s.autonomyStars})</option>`
      ).join('');

      let detailBody = '<p>Aucun élève sélectionné.</p>';
      if (selected) {
        const logs = selected.activityLog.slice().reverse();
        const logsHtml = logs.length ? logs.map(l => {
          const qLines = (l.details || []).map((d, i) =>
            `<span style="display:inline-block; margin:2px 6px 2px 0; padding:2px 7px; border-radius:6px; font-size:0.78rem; background:${d.correct ? '#DCFCE7' : '#FEE2E2'}; color:${d.correct ? '#14532D' : '#7F1D1D'};">
              Q${i + 1} ${d.correct ? '✓' : '×'} (${d.hintsUsed || 0} aide${(d.hintsUsed || 0) > 1 ? 's' : ''})
            </span>`
          ).join('');

          return `
            <div class="activity-log-item">
              <div style="display:flex; flex-wrap:wrap; justify-content:space-between; gap:8px; font-weight:700; color:#132A3E;">
                <span>🏝️ Île ${l.islandId} — ${l.stageLabel}</span>
                <span style="color:#0E7490;">📅 ${l.date || ''} · ⏱ ${this.Timer.format(l.durationSec || 0)}</span>
              </div>
              <div style="margin-top:4px; font-size:0.86rem;">
                Résultat : <strong>${l.score}/${l.total} (${l.pct}%)</strong> ${l.passed ? '✅' : '❌'}
                ${l.maxAutonomyStars ? ` · Autonomie : <strong>★ ${l.autonomyStars}/${l.maxAutonomyStars}</strong>` : ''}
                ${l.doublonsEarned ? ` · Butin : <strong>+${l.doublonsEarned} ${coinSvg(14)}</strong>` : ''}
              </div>
              ${qLines ? `<div style="margin-top:6px;">${qLines}</div>` : ''}
            </div>
          `;
        }).join('') : `<p style="color:#475569; font-style:italic;">Aucune session détaillée enregistrée pour ${selected.prenom} pour le moment.</p>`;

        detailBody = `
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(150px, 1fr)); gap:10px; margin-bottom:14px;">
            <div style="background:#F8FAFC; padding:10px; border-radius:10px; border:1px solid #CBD5E1; text-align:center;">
              <div style="font-weight:800; color:#0E7490; font-size:1.2rem;">⭐ ${selected.totalEtoiles} / 76</div>
              <div style="font-size:0.78rem; color:#475569;">Pontons validés</div>
            </div>
            <div style="background:#FFFBEB; padding:10px; border-radius:10px; border:1px solid #F59E0B; text-align:center;">
              <div style="font-weight:800; color:#B45309; font-size:1.2rem;">★ ${selected.autonomyStars}</div>
              <div style="font-size:0.78rem; color:#78350F;">Étoiles d'autonomie</div>
            </div>
            <div style="background:#F8FAFC; padding:10px; border-radius:10px; border:1px solid #CBD5E1; text-align:center;">
              <div style="font-weight:800; color:#132A3E; font-size:1.2rem;">${coinSvg(18)} ${selected.doublons}</div>
              <div style="font-size:0.78rem; color:#475569;">Doublons gagnés</div>
            </div>
          </div>
          <div style="background:#FEF2F2; border:1px solid #FECACA; padding:10px 14px; border-radius:10px; margin-bottom:14px; font-size:0.88rem; color:#7F1D1D;">
            <strong>🎯 Notions à retravailler :</strong> ${selected.notionsARevoir || 'Aucune notion fragile signalée ✓'}
          </div>
          <h4 style="margin:0 0 8px; color:#0E7490;">Historique chronologique (Qui · Quand · Quoi · Combien)</h4>
          ${logsHtml}
        `;
      }

      contentHtml = `
        <div style="margin-bottom:14px;">
          <label for="profStudentPicker" style="font-weight:700; display:block; margin-bottom:6px;">Sélectionner un élève :</label>
          <select id="profStudentPicker" class="student-select" onchange="App.setProfTab('detail', this.value)">
            ${optionsHtml}
          </select>
        </div>
        ${detailBody}
      `;
    } else if (this._profActiveTab === 'skills') {
      contentHtml = this.buildProfSkillsMatrixHtml(students);
    } else {
      contentHtml = this.buildShipyardHtml(true);
    }

    document.getElementById('logbookModalBody').innerHTML = tabsHtml + contentHtml;
  },

  renderStudentLogbookModal() {
    document.getElementById('logbookModalBody').innerHTML = this.buildShipyardHtml(false);
  },

  buildShipyardHtml(isProf) {
    if (!Array.isArray(this.currentUser.unlockedShips)) this.currentUser.unlockedShips = ['chaloupe'];
    if (!this.currentUser.equippedShip) this.currentUser.equippedShip = 'chaloupe';

    const stats = this.computeStats();
    const pct = Math.round((stats.totalStars / 76) * 100);

    const godPanelHtml = isProf ? `
      <div class="god-panel">
        <div style="font-weight:800; color:#5B21B6; margin-bottom:6px;">⚡ God Mode Enseignant — Outils de test</div>
        <div style="font-size:0.86rem; color:#4C1D95; margin-bottom:10px;">
          Ajoute des Doublons d'or fictifs pour tester l'achat des navires et la Bouée de sauvetage, ou réinitialise ton porte-monnaie.
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:8px;">
          <button type="button" class="btn-god" style="min-height:40px; padding:6px 12px; font-size:0.86rem;" onclick="App.addProfDoublons(10)">+10 ${coinSvg(15)}</button>
          <button type="button" class="btn-god" style="min-height:40px; padding:6px 12px; font-size:0.86rem;" onclick="App.addProfDoublons(50)">+50 ${coinSvg(15)}</button>
          <button type="button" class="btn-outline" style="min-height:40px; padding:6px 12px; font-size:0.86rem;" onclick="App.resetProfWallet()">🔄 Réinitialiser pièces &amp; achats</button>
        </div>
      </div>
    ` : '';

    const shipsHtml = window.SHIPS_CATALOG.map(ship => {
      const unlocked = this.currentUser.unlockedShips.includes(ship.id);
      const equipped = this.currentUser.equippedShip === ship.id;
      const canBuy = stats.availableDoublons >= ship.cost;

      let actionBtn = '';
      if (equipped) {
        actionBtn = `<span style="background:#DCFCE7; color:#14532D; font-weight:800; font-size:0.84rem; padding:6px 12px; border-radius:999px; border:1px solid #16A34A; white-space:nowrap; display:inline-block;">✓ En mer</span>`;
      } else if (unlocked) {
        actionBtn = `<button type="button" class="btn-outline" style="min-height:42px; padding:6px 12px; font-size:0.88rem;" onclick="App.equipShip('${ship.id}')">Équiper</button>`;
      } else {
        actionBtn = `<button type="button" class="btn-gold" style="min-height:42px; padding:6px 12px; font-size:0.88rem;" ${!canBuy ? 'disabled' : ''} onclick="App.buyShip('${ship.id}')">${coinSvg(16)} ${ship.cost}</button>`;
      }

      return `
        <div class="ship-item ${equipped ? 'equipped' : ''}">
          <div style="display:flex; align-items:center; gap:10px;">
            <svg width="52" height="44" viewBox="-30 -30 60 52" xmlns="http://www.w3.org/2000/svg">
              ${this.renderShipSvg(ship.id, 0, 2)}
            </svg>
            <div>
              <div style="font-weight:800; font-size:0.95rem; color:#132A3E;">${ship.name}</div>
              <div style="font-size:0.8rem; color:#475569; line-height:1.35;">${ship.desc}</div>
            </div>
          </div>
          <div style="flex-shrink:0;">${actionBtn}</div>
        </div>
      `;
    }).join('');

    let remediationCardHtml = '';
    if (!isProf) {
      const failed = this.currentUser.failedSkills || {};
      const topFailed = Object.entries(failed).filter(([, c]) => c > 0).sort((a, b) => b[1] - a[1]);
      if (topFailed.length > 0) {
        const badges = topFailed.slice(0, 5).map(([sid, c]) =>
          `<span style="display:inline-block; background:#FFFFFF; border:1px solid #F59E0B; color:#92400E; padding:2px 8px; border-radius:999px; font-size:0.78rem; font-weight:700; margin:2px 4px 2px 0;">${sid} (${c})</span>`
        ).join('');
        remediationCardHtml = `
          <div class="remediation-card">
            <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:10px;">
              <div>
                <div style="font-weight:800; color:#92400E; font-size:1rem;">🎯 Entraînement ciblé sur mes erreurs</div>
                <div style="font-size:0.84rem; color:#78350F; margin-top:3px;">
                  Tu as <strong>${topFailed.length} notion${topFailed.length > 1 ? 's' : ''}</strong> à consolider. Lance une séance sur-mesure de 6 questions !
                </div>
                <div style="margin-top:6px;">${badges}</div>
              </div>
              <button type="button" class="btn-gold" style="white-space:nowrap;" onclick="App.closeLogbookModal(); App.startRemediationStage();">
                Lancer la séance →
              </button>
            </div>
          </div>
        `;
      }
    }

    return `
      ${godPanelHtml}
      ${remediationCardHtml}
      <div style="display:flex; align-items:center; gap:14px; background:#FEF3C7; padding:14px; border-radius:14px; border:2px solid #F59E0B; margin-bottom:14px;">
        <img src="assets/capitaine.jpg" alt="Capitaine" class="captain-avatar-sm" onerror="this.style.display='none'"/>
        <div>
          <div style="font-size:0.82rem; font-weight:800; color:#B45309; text-transform:uppercase;">Grade actuel</div>
          <div style="font-size:1.22rem; font-weight:800; color:#132A3E;">${this.currentUser.prenom} — ${isProf ? 'Enseignant' : stats.rank}</div>
        </div>
      </div>

      <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:10px; text-align:center; margin-bottom:16px;">
        <div style="background:#F8FAFC; padding:12px; border-radius:12px; border:1px solid #CBD5E1;">
          <div style="font-size:1.35rem; font-weight:800; color:#0E7490;">⭐ ${stats.totalStars}/76</div>
          <div style="font-size:0.8rem; color:#475569;">Pontons (${pct}%)</div>
        </div>
        <div style="background:#F8FAFC; padding:12px; border-radius:12px; border:1px solid #CBD5E1;">
          <div style="font-size:1.35rem; font-weight:800; color:#D97706;">★ ${stats.autonomyStars}</div>
          <div style="font-size:0.8rem; color:#475569;">Étoiles d'autonomie</div>
        </div>
        <div style="background:#FFFBEB; padding:12px; border-radius:12px; border:1.5px solid #F59E0B;">
          <div style="font-size:1.35rem; font-weight:800; color:#B45309;">${coinSvg(20)} ${stats.availableDoublons}</div>
          <div style="font-size:0.8rem; color:#78350F;">Disponibles (${stats.earnedDoublons} gagnés)</div>
        </div>
      </div>

      <h4 style="margin:6px 0 4px; color:#0E7490;">⚓ Chantier Naval — Personnalise ton navire sur la carte</h4>
      <p style="margin:0 0 8px; font-size:0.86rem; color:#475569;">
        Gagne des <strong>${coinSvg(15)} Doublons d'or</strong> en allumant les phares (<strong>+2 ${coinSvg(15)}</strong> à 4/4) et en résolvant les Énigmes du Pirate (jusqu'à <strong>4 ${coinSvg(15)}</strong>), ou garde <strong>3 ${coinSvg(15)}</strong> pour activer une <strong>🛟 Bouée de sauvetage</strong> dans <em>Le Voyage</em>.
      </p>
      <div class="shipyard-grid">${shipsHtml}</div>
    `;
  },

  addProfDoublons(amount) {
    if (!this.isProfUser() || !this.currentUser) return;
    this.currentUser.bonusDoublons = (this.currentUser.bonusDoublons || 0) + amount;
    AudioFX.success();
    this.saveUserLocal();
    this.enqueueSync();
    this.renderProfModal();
    this.showToast(`⚡ +${amount} Doublons d'or ajoutés pour vos tests !`);
  },

  resetProfWallet() {
    if (!this.isProfUser() || !this.currentUser) return;
    this.currentUser.bonusDoublons = 0;
    this.currentUser.spentDoublons = 0;
    this.currentUser.unlockedShips = ['chaloupe'];
    this.currentUser.equippedShip = 'chaloupe';
    this.saveUserLocal();
    this.enqueueSync();
    this.renderProfModal();
    if (document.getElementById('viewMap').classList.contains('active')) this.renderMap();
    this.showToast('🔄 Porte-monnaie et navires Prof réinitialisés.');
  },

  buyShip(shipId) {
    const ship = window.SHIPS_CATALOG.find(s => s.id === shipId);
    if (!ship || !this.currentUser) return;
    const stats = this.computeStats();
    if (stats.availableDoublons < ship.cost) {
      this.showToast(`Il te manque ${ship.cost - stats.availableDoublons} Doublon(s) d'or !`);
      return;
    }
    this.currentUser.spentDoublons = (this.currentUser.spentDoublons || 0) + ship.cost;
    if (!this.currentUser.unlockedShips.includes(ship.id)) {
      this.currentUser.unlockedShips.push(ship.id);
    }
    this.currentUser.equippedShip = ship.id;
    AudioFX.fanfare();
    this.saveUserLocal();
    this.enqueueSync();
    if (this.isProfUser()) this.renderProfModal();
    else this.renderStudentLogbookModal();
    if (document.getElementById('viewMap').classList.contains('active')) this.renderMap();
    this.showToast(`⛵ ${ship.name} mis à l'eau !`);
  },

  equipShip(shipId) {
    if (!this.currentUser || !this.currentUser.unlockedShips.includes(shipId)) return;
    this.currentUser.equippedShip = shipId;
    AudioFX.playTone(620, 0.08, 'triangle');
    this.saveUserLocal();
    this.enqueueSync();
    if (this.isProfUser()) this.renderProfModal();
    else this.renderStudentLogbookModal();
    if (document.getElementById('viewMap').classList.contains('active')) this.renderMap();
    this.showToast('Navire équipé sur la carte ✓');
  },

  closeLogbookModal() {
    document.getElementById('logbookModalBackdrop').classList.remove('open');
  },

  buildProfSkillsMatrixHtml(students) {
    // Recense toutes les compétences fragiles (failedSkills > 0) + les libellés issus de activityLog
    const skillCounts = {};
    const skillLabels = {};
    students.forEach(st => {
      (st.activityLog || []).forEach(log => {
        (log.details || []).forEach(d => {
          if (d.skillId && d.skillLabel && !skillLabels[d.skillId]) {
            skillLabels[d.skillId] = d.skillLabel;
          }
        });
      });
      Object.entries(st.failedSkills || {}).forEach(([sid, cnt]) => {
        if (cnt > 0) {
          if (!skillCounts[sid]) skillCounts[sid] = { totalErr: 0, students: 0 };
          skillCounts[sid].totalErr += cnt;
          skillCounts[sid].students += 1;
        }
      });
    });

    const rankedSkills = Object.entries(skillCounts)
      .sort((a, b) => b[1].totalErr - a[1].totalErr || b[1].students - a[1].students);

    const topHtml = rankedSkills.length
      ? rankedSkills.slice(0, 8).map(([sid, info]) => `
          <div style="background:#FFF7ED; border:1px solid #FDBA74; border-radius:10px; padding:8px 11px; font-size:0.84rem;">
            <div style="font-weight:800; color:#9A3412;">${sid}</div>
            <div style="color:#7C2D12; font-size:0.78rem; margin:2px 0;">${skillLabels[sid] || 'Compétence du programme'}</div>
            <div style="font-weight:700; color:#DC2626; font-size:0.78rem;">${info.students} élève${info.students > 1 ? 's' : ''} · ${info.totalErr} erreur${info.totalErr > 1 ? 's' : ''}</div>
          </div>
        `).join('')
      : `<p style="color:#166534; font-weight:700; background:#F0FDF4; padding:10px 14px; border-radius:10px; border:1px solid #86EFAC;">✓ Aucune compétence fragile enregistrée pour la classe actuellement.</p>`;

    const cols = rankedSkills.slice(0, 12).map(([sid]) => sid);
    let matrixHtml = '';
    if (cols.length && students.length) {
      const ths = cols.map(sid => `<th title="${(skillLabels[sid] || sid).replace(/"/g, '&quot;')}">${sid}</th>`).join('');
      const trs = students.map(st => {
        const tds = cols.map(sid => {
          const val = (st.failedSkills && st.failedSkills[sid]) || 0;
          if (val <= 0) return `<td class="skill-cell-ok">✓</td>`;
          if (val === 1) return `<td class="skill-cell-warn">1</td>`;
          return `<td class="skill-cell-bad">${val}</td>`;
        }).join('');
        return `<tr><td>${st.prenom}</td>${tds}</tr>`;
      }).join('');
      matrixHtml = `
        <h4 style="margin:16px 0 8px; color:#0E7490;">Matrice Élève × Compétence (Top ${cols.length} notions fragiles)</h4>
        <div class="skills-matrix-wrap">
          <table class="skills-matrix-table">
            <thead><tr><th>Élève</th>${ths}</tr></thead>
            <tbody>${trs}</tbody>
          </table>
        </div>
      `;
    }

    return `
      <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:10px; margin-bottom:14px;">
        <div>
          <h4 style="margin:0; color:#0E7490;">🎯 Compétences fragiles de la classe</h4>
          <div style="font-size:0.84rem; color:#475569;">Agrégation en direct des erreurs non encore consolidées par les élèves.</div>
        </div>
        <button type="button" class="btn-primary" style="min-height:40px; padding:6px 14px; font-size:0.86rem;" onclick="App.exportProfCsv()">
          ⬇️ Exporter le bilan CSV (Excel)
        </button>
      </div>
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(210px, 1fr)); gap:8px;">
        ${topHtml}
      </div>
      ${matrixHtml}
    `;
  },

  exportProfCsv() {
    const students = this.getAllStudentsWithProfiles();
    const esc = v => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const headers = ['Eleve', 'Pontons_Valides_sur_76', 'Etoiles_Autonomie', 'Doublons', 'Badges_Eclair', 'Derniere_Connexion', 'Notions_a_Revoir'];
    const lines = [headers.join(';')];
    students.forEach(st => {
      const skillsStr = Object.entries(st.failedSkills || {})
        .filter(([, c]) => c > 0)
        .sort((a, b) => b[1] - a[1])
        .map(([sid, c]) => `${sid} (${c})`)
        .join(', ') || st.notionsARevoir || '';
      lines.push([
        esc(st.prenom),
        st.totalEtoiles,
        st.autonomyStars,
        st.doublons,
        st.fastCount || 0,
        esc(st.derniereConnexion),
        esc(skillsStr)
      ].join(';'));
    });

    const csvContent = '\uFEFF' + lines.join('\r\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const today = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `archipel-maths-6e-suivi-${today}.csv`;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 200);
    this.showToast('📊 Bilan CSV exporté (compatible Excel) !');
  }
});
