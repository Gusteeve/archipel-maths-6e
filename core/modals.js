/**
 * ============================================================================
 * CORE/MODALS.JS — Fiche Méthode, Carnet du Capitaine, Chantier Naval & God Mode
 * ============================================================================
 */
Object.assign(window.App, {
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

  openLogbookModal() {
    if (!this.currentUser) return;
    if (!Array.isArray(this.currentUser.unlockedShips)) this.currentUser.unlockedShips = ['chaloupe'];
    if (!this.currentUser.equippedShip) this.currentUser.equippedShip = 'chaloupe';

    const isProf = this.isProfUser();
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
          <button type="button" class="btn-outline" style="min-height:40px; padding:6px 12px; font-size:0.86rem;" onclick="App.resetProfWallet()">🔄 Réinitialiser pièces & achats</button>
        </div>
      </div>
    ` : '';

    const shipsHtml = window.SHIPS_CATALOG.map(ship => {
      const unlocked = this.currentUser.unlockedShips.includes(ship.id);
      const equipped = this.currentUser.equippedShip === ship.id;
      const canBuy = stats.availableDoublons >= ship.cost;

      let actionBtn = '';
      if (equipped) {
        actionBtn = `<span style="background:#DCFCE7; color:#14532D; font-weight:800; font-size:0.84rem; padding:6px 12px; border-radius:999px; border:1px solid #16A34A;">✓ En mer</span>`;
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
          <div>${actionBtn}</div>
        </div>
      `;
    }).join('');

    document.getElementById('logbookModalBody').innerHTML = `
      ${godPanelHtml}
      <div style="display:flex; align-items:center; gap:14px; background:#FEF3C7; padding:14px; border-radius:14px; border:2px solid #F59E0B; margin-bottom:14px;">
        <img src="assets/capitaine.jpg" alt="Capitaine" class="captain-avatar-sm" onerror="this.style.display='none'"/>
        <div>
          <div style="font-size:0.82rem; font-weight:800; color:#B45309; text-transform:uppercase;">Grade actuel</div>
          <div style="font-size:1.22rem; font-weight:800; color:#132A3E;">${this.currentUser.prenom} — ${stats.rank}</div>
        </div>
      </div>

      <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:10px; text-align:center; margin-bottom:16px;">
        <div style="background:#F8FAFC; padding:12px; border-radius:12px; border:1px solid #CBD5E1;">
          <div style="font-size:1.35rem; font-weight:800; color:#0E7490;">⭐ ${stats.totalStars}/76</div>
          <div style="font-size:0.8rem; color:#475569;">Pontons (${pct}%)</div>
        </div>
        <div style="background:#F8FAFC; padding:12px; border-radius:12px; border:1px solid #CBD5E1;">
          <div style="font-size:1.35rem; font-weight:800; color:#D97706;">⚡ ${stats.fastCount}</div>
          <div style="font-size:0.8rem; color:#475569;">Badges Éclair</div>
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
    document.getElementById('logbookModalBackdrop').classList.add('open');
  },

  addProfDoublons(amount) {
    if (!this.isProfUser() || !this.currentUser) return;
    this.currentUser.bonusDoublons = (this.currentUser.bonusDoublons || 0) + amount;
    AudioFX.success();
    this.saveUserLocal();
    this.enqueueSync();
    this.openLogbookModal();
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
    this.openLogbookModal();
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
    this.openLogbookModal();
    if (document.getElementById('viewMap').classList.contains('active')) this.renderMap();
    this.showToast(`⛵ ${ship.name} mis à l'eau !`);
  },

  equipShip(shipId) {
    if (!this.currentUser || !this.currentUser.unlockedShips.includes(shipId)) return;
    this.currentUser.equippedShip = shipId;
    AudioFX.playTone(620, 0.08, 'triangle');
    this.saveUserLocal();
    this.enqueueSync();
    this.openLogbookModal();
    if (document.getElementById('viewMap').classList.contains('active')) this.renderMap();
    this.showToast('Navire équipé sur la carte ✓');
  },

  closeLogbookModal() {
    document.getElementById('logbookModalBackdrop').classList.remove('open');
  }
});
