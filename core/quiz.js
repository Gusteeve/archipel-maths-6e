/**
 * ============================================================================
 * CORE/QUIZ.JS — Moteur d'Exercices, Pavé d'Expressions, Coups de Pouce & Bilan
 * ============================================================================
 */
Object.assign(window.App, {
  Timer: {
    intervalId: null,
    limitStage1Sec: 480,

    format(sec) {
      const s = Math.max(0, Math.floor(sec));
      return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
    },

    start() {
      this.stop();
      const s = App.session;
      if (!s) return;
      if (typeof s.elapsedSec !== 'number') s.elapsedSec = 0;
      if (typeof s.timeOver !== 'boolean') s.timeOver = false;
      this.render();

      this.intervalId = setInterval(() => {
        const cur = App.session;
        if (!cur || !document.getElementById('viewQuiz').classList.contains('active')) return;
        if (cur.answeredCurrent) return;
        cur.elapsedSec++;
        const limit1 = (window.ClassTools && ClassTools.isStudentAdapted(App.currentUser?.prenom)) ? 720 : this.limitStage1Sec;
        if (cur.isRegate) {
          if (cur.elapsedSec >= 120 && !cur.timeOver) {
            cur.timeOver = true;
            this.render();
            App.showToast('⏱ Temps écoulé ! Fin de la Régate Express !');
            App.finishStage();
            return;
          }
        } else if (cur.stageNum === 1 && cur.elapsedSec >= limit1 && !cur.timeOver) {
          cur.timeOver = true;
          AudioFX.playTone(392, 0.18, 'sine');
        }
        this.render();
      }, 1000);
    },

    stop() {
      if (this.intervalId) {
        clearInterval(this.intervalId);
        this.intervalId = null;
      }
    },

    render() {
      const badge = document.getElementById('quizTimerBadge');
      const banner = document.getElementById('timeUpBanner');
      const s = App.session;
      if (!badge || !s) return;

      if (s.isRegate) {
        const rem = Math.max(0, 120 - s.elapsedSec);
        badge.style.background = rem <= 25 ? '#FEE2E2' : '#E0F2FE';
        badge.style.color = rem <= 25 ? '#991B1B' : '#0C4A6E';
        badge.style.borderColor = rem <= 25 ? '#DC2626' : '#0284C7';
        badge.textContent = `⛵ ${this.format(rem)}`;
        if (banner) banner.style.display = 'none';
      } else if (s.stageNum === 1) {
        const limit1 = (window.ClassTools && ClassTools.isStudentAdapted(App.currentUser?.prenom)) ? 720 : this.limitStage1Sec;
        const rem = Math.max(0, limit1 - s.elapsedSec);
        if (s.timeOver) {
          badge.style.background = '#FEF3C7';
          badge.style.color = '#78350F';
          badge.style.borderColor = '#D97706';
          badge.textContent = `⏳ +${this.format(s.elapsedSec - this.limitStage1Sec)}`;
          if (banner) banner.style.display = 'block';
        } else {
          badge.style.background = rem <= 60 ? '#FEE2E2' : '#E0F2FE';
          badge.style.color = rem <= 60 ? '#991B1B' : '#0C4A6E';
          badge.style.borderColor = rem <= 60 ? '#DC2626' : '#0284C7';
          badge.textContent = `⏱ ${this.format(rem)}`;
          if (banner) banner.style.display = 'none';
        }
      } else {
        badge.style.background = '#F1F5F9';
        badge.style.color = '#132A3E';
        badge.style.borderColor = '#94A3B8';
        badge.textContent = `⏱ ${this.format(s.elapsedSec)}`;
        if (banner) banner.style.display = 'none';
      }
    }
  },

  buildStratifiedDeck(generatorsList, targetCount) {
    const deck = [];
    const seenSigs = new Set();
    const fns = generatorsList.map(fn => (typeof fn === 'function' ? fn : () => fn));

    for (let i = 0; i < targetCount; i++) {
      const genFn = fns[i % fns.length];
      let chosen = null;
      for (let attempt = 0; attempt < 25; attempt++) {
        const candidate = genFn();
        const sig = candidate.id || candidate.prompt.replace(/<[^>]+>/g, '').trim();
        if (!seenSigs.has(sig)) {
          seenSigs.add(sig);
          chosen = candidate;
          break;
        }
      }
      if (!chosen) chosen = genFn();
      deck.push(chosen);
    }
    return MathFmt.shuffle(deck);
  },

  buildSpiralStage3(islandId) {
    const currentMod = window.ISLANDS_DATA[islandId];
    const currentQs = currentMod.generateSpiralPool
      ? currentMod.generateSpiralPool(4)
      : this.buildStratifiedDeck(currentMod.generateStage1(), 4);

    const seenSigs = new Set(currentQs.map(q => q.id || q.prompt.replace(/<[^>]+>/g, '').trim()));
    const failedMap = this.currentUser?.failedSkills || {};
    let reviewPool = [];

    if (islandId === 1) {
      reviewPool = currentMod.generateSpiralPool
        ? currentMod.generateSpiralPool(16)
        : this.buildStratifiedDeck(currentMod.generateStage2(), 12);
    } else {
      for (let prevId = 1; prevId < islandId; prevId++) {
        const prevMod = window.ISLANDS_DATA[prevId];
        if (prevMod) {
          const pool = prevMod.generateSpiralPool
            ? prevMod.generateSpiralPool(8)
            : this.buildStratifiedDeck(prevMod.generateStage1(), 6);
          pool.forEach(q => { q.fromIsland = prevId; reviewPool.push(q); });
        }
      }
    }

    reviewPool.sort((a, b) => {
      const fa = failedMap[a.skillId] || 0;
      const fb = failedMap[b.skillId] || 0;
      if (fb !== fa) return fb - fa;
      return Math.random() - 0.5;
    });

    const chosenReview = [];
    for (const q of reviewPool) {
      if (chosenReview.length >= 6) break;
      const sig = q.id || q.prompt.replace(/<[^>]+>/g, '').trim();
      if (!seenSigs.has(sig)) {
        seenSigs.add(sig);
        chosenReview.push(q);
      }
    }
    return MathFmt.shuffle([...currentQs, ...chosenReview]);
  },

  startStage(islandId, stageNum) {
    const islandMod = window.ISLANDS_DATA[islandId];
    if (!islandMod) {
      this.showToast(`Fichier ile${islandId}.js introuvable ou invalide.`);
      return;
    }

    try {
      let questions = [];
      if (stageNum === 1) {
        questions = this.buildStratifiedDeck(islandMod.generateStage1(), 6);
      } else if (stageNum === 2) {
        questions = this.buildStratifiedDeck(islandMod.generateStage2(), 8);
      } else if (stageNum === 3) {
        questions = this.buildSpiralStage3(islandId);
      } else if (stageNum === 4) {
        questions = islandMod.generateStage4();
      } else if (stageNum === 5 && islandMod.generateStage5) {
        const acts = islandMod.generateStage5();
        questions = Array.isArray(acts) ? acts : [acts];
        questions.forEach(act => { act.attemptsLeft = 3; });
      }

      if (!questions || !questions.length) {
        throw new Error(`Aucune question générée pour l'Île ${islandId}, Ponton ${stageNum}.`);
      }

      this.session = {
        islandId,
        stageNum,
        questions,
        index: 0,
        score: 0,
        autonomyStars: 0,
        maxAutonomyStars: 0,
        doublons: 0,
        elapsedSec: 0,
        timeOver: false,
        answeredCurrent: false,
        questionRecords: []
      };

      this.switchView('viewQuiz');
      this.renderCurrentQuestion();
      this.Timer.start();
    } catch (err) {
      console.error('Erreur startStage:', err);
      this.showToast('Erreur de chargement : ' + err.message);
    }
  },

  startRegateStage() {
    if (!this.currentUser) return;
    const gens = [];
    for (let id = 1; id <= 19; id++) {
      const mod = window.ISLANDS_DATA[id];
      if (!mod || !mod.generateStage1) continue;
      const isOpen = Boolean(this.pilotage[id]) || this.godMode || (this.isIslandCustomOpen && this.isIslandCustomOpen(id));
      if (isOpen) {
        mod.generateStage1().forEach(fn => {
          if (typeof fn === 'function') gens.push({ fn, islandId: id });
        });
      }
    }
    if (!gens.length) {
      this.showToast('Aucune île ouverte pour la Régate Express.');
      return;
    }

    const picked = [];
    const seen = new Set();
    let guard = 0;
    while (picked.length < 10 && guard < 120) {
      guard++;
      const item = MathFmt.pick(gens);
      try {
        const q = item.fn();
        const sig = q.id || q.prompt;
        if (!seen.has(sig)) {
          seen.add(sig);
          q.fromIsland = item.islandId;
          picked.push(q);
        }
      } catch (e) {}
    }

    this.session = {
      islandId: picked[0]?.fromIsland || 1,
      stageNum: -1,
      isRegate: true,
      questions: picked,
      index: 0,
      score: 0,
      autonomyStars: 0,
      maxAutonomyStars: 0,
      doublons: 0,
      elapsedSec: 0,
      timeOver: false,
      answeredCurrent: false,
      questionRecords: []
    };

    this.switchView('viewQuiz');
    this.renderCurrentQuestion();
    this.Timer.start();
  },

  startRemediationStage() {
    if (!this.currentUser) return;
    const failed = this.currentUser.failedSkills || {};
    const rankedSkills = Object.entries(failed)
      .filter(([, count]) => count > 0)
      .sort((a, b) => b[1] - a[1]);

    if (!rankedSkills.length) {
      this.showToast('🎉 Aucune notion fragile détectée : ton carnet est impeccable !');
      return;
    }

    const targetSkillSet = new Set(rankedSkills.slice(0, 8).map(([sid]) => sid));
    const matched = [];
    const seenSigs = new Set();

    // Scanne les îles disponibles pour instancier des questions fraîches sur les compétences fragiles
    Object.keys(window.ISLANDS_DATA || {}).forEach(idKey => {
      const mod = window.ISLANDS_DATA[idKey];
      if (!mod) return;
      const gens = [
        ...(mod.generateStage1 ? mod.generateStage1() : []),
        ...(mod.generateStage2 ? mod.generateStage2() : [])
      ];
      gens.forEach(fn => {
        if (typeof fn !== 'function') return;
        try {
          const cand = fn();
          if (cand && targetSkillSet.has(cand.skillId)) {
            const sig = cand.id || cand.prompt;
            if (!seenSigs.has(sig)) {
              seenSigs.add(sig);
              cand.fromIsland = Number(idKey);
              cand._priority = failed[cand.skillId] || 1;
              matched.push(cand);
            }
          }
        } catch (e) {}
      });
    });

    matched.sort((a, b) => (b._priority || 0) - (a._priority || 0));
    let questions = matched.slice(0, 6);

    // Complète jusqu'à 6 questions si moins de 6 compétences fragiles uniques
    if (questions.length < 6 && matched.length > 0) {
      let guard = 0;
      while (questions.length < 6 && guard < 20) {
        guard++;
        const base = matched[guard % matched.length];
        const mod = window.ISLANDS_DATA[base.fromIsland];
        if (!mod) break;
        const gens = [...(mod.generateStage1 ? mod.generateStage1() : []), ...(mod.generateStage2 ? mod.generateStage2() : [])];
        for (const fn of gens) {
          if (questions.length >= 6) break;
          try {
            const c = fn();
            if (c && c.skillId === base.skillId) {
              c.fromIsland = base.fromIsland;
              questions.push(c);
            }
          } catch (e) {}
        }
      }
    }

    if (!questions.length) {
      this.showToast('Aucune question ciblée disponible pour le moment.');
      return;
    }

    this.session = {
      islandId: questions[0].fromIsland || 1,
      stageNum: 0,
      isRemediation: true,
      questions: MathFmt.shuffle(questions).slice(0, 6),
      index: 0,
      score: 0,
      autonomyStars: 0,
      maxAutonomyStars: 0,
      doublons: 0,
      elapsedSec: 0,
      timeOver: false,
      answeredCurrent: false,
      questionRecords: []
    };

    this.switchView('viewQuiz');
    this.renderCurrentQuestion();
    this.Timer.start();
  },

  renderCurrentQuestion() {
    try {
      const s = this.session;
      const q = s.questions[s.index];
      const total = s.questions.length;

      q.hintsRevealed = 0;
      this._selectedChoice = null;
      this._interactiveVal = null;
      this._pendingLifebuoyVerdict = null;
      this._questionStartMs = Date.now();
      this._fastClickWarned = false;
      this._padlockLen = 0;

      if (window.Tracer) Tracer.clearDrawings();
      if (window.DysComfort) DysComfort.stopSpeech();
      if (window.Scratchpad) Scratchpad.clear(true);

      const stageNames = {
        0: 'Entraînement ciblé sur mes erreurs',
        1: 'Ponton 1 — Automatismes',
        2: 'Ponton 2 — Réglage des voiles',
        3: 'Ponton 3 — Tracé de la route (Spiralaire)',
        4: 'Ponton 4 — Le Voyage (Mission)',
        5: 'Épreuve 5 — L’Énigme du Pirate'
      };

      document.getElementById('quizStageTitle').textContent = s.isRegate
        ? '⛵ Régate Express (Calcul mental · 2 min)'
        : (s.isRemediation ? `🎯 ${stageNames[0]}` : `Île ${s.islandId} · ${stageNames[s.stageNum]}`);
      if (s.stageNum === 5) {
        document.getElementById('quizCounter').textContent = `Acte ${s.index + 1}/${total} · Essais : ${q.attemptsLeft}/3`;
      } else {
        document.getElementById('quizCounter').textContent = s.stageNum === 4
          ? `Palier ${s.index + 1} / ${total}`
          : `Question ${s.index + 1} / ${total}`;
      }

      const pct = Math.round((s.index / total) * 100);
      document.getElementById('quizProgressFill').style.width = `${pct}%`;
      document.getElementById('quizHorizonBoat').style.left = `${pct}%`;

      const storyEl = document.getElementById('storyBanner');
      const capImg = `<img src="assets/capitaine.jpg" alt="Capitaine" class="captain-avatar-sm" onerror="this.style.display='none'" />`;
      if (q.storyContext) {
        storyEl.style.display = 'flex';
        storyEl.innerHTML = `${capImg}<div>${q.storyContext}</div>`;
      } else if (q.fromIsland) {
        storyEl.style.display = 'flex';
        storyEl.innerHTML = `${capImg}<div>🧭 <strong>Cap sur la mémoire (Rappel Île ${q.fromIsland}) :</strong> Mobilise tes acquis des chapitres précédents !</div>`;
      } else {
        storyEl.style.display = 'none';
      }

      const sceneBox = document.getElementById('sceneIllustrationBox');
      if (sceneBox) {
        const islandMod = window.ISLANDS_DATA[s.islandId];
        if (s.stageNum === 4) {
          const title = (islandMod && islandMod.voyageTitle) ? islandMod.voyageTitle : `Mission — Île ${s.islandId}`;
          sceneBox.className = 'scene-illustration-box is-voyage';
          sceneBox.style.display = 'block';
          sceneBox.innerHTML = `
            <img src="assets/voyage_ile${s.islandId}.jpg" alt="${title.replace(/"/g, '&quot;')}" loading="lazy"
              onerror="this.parentElement.style.display='none'" />
            <div class="scene-caption">🗺️ ${title}</div>
          `;
        } else if (s.stageNum === 5 && s.index >= 1) {
          sceneBox.className = 'scene-illustration-box is-pirate-chest';
          sceneBox.style.display = 'flex';
          sceneBox.innerHTML = `
            <img src="assets/coffre.jpg" alt="Coffre du Pirate" loading="lazy"
              onerror="this.parentElement.style.display='none'" />
            <div class="chest-caption">
              <strong>🔐 Coffre repêché — Cadenas secret</strong>
              <span>Utilise les indices du parchemin ci-dessous pour composer la combinaison et ouvrir le coffre !</span>
            </div>
          `;
        } else {
          sceneBox.style.display = 'none';
          sceneBox.innerHTML = '';
        }
      }

      document.getElementById('skillTagDisplay').textContent = q.skillLabel ? `Compétence : ${q.skillLabel}` : '';
      document.getElementById('questionPrompt').innerHTML = q.prompt;

      const svgBox = document.getElementById('questionSvgBox');
      const svgToolbar = document.getElementById('svgToolbarRow');
      if (q.svgHtml) {
        svgBox.style.display = 'flex';
        svgBox.innerHTML = q.svgHtml;
        if (svgToolbar) svgToolbar.style.display = 'flex';
      } else {
        svgBox.style.display = 'none';
        svgBox.innerHTML = '';
        if (svgToolbar) svgToolbar.style.display = 'none';
      }

      const hintBox = document.getElementById('hintBox');
      hintBox.classList.remove('visible');
      hintBox.innerHTML = '';

      const hintBtn = document.getElementById('btnShowHint');
      const autoBadge = document.getElementById('autonomyPreviewBadge');

      if ((s.stageNum >= 2 && s.stageNum <= 4) || s.isRemediation) {
        if (hintBtn) {
          hintBtn.style.display = 'inline-flex';
          hintBtn.disabled = false;
          hintBtn.textContent = '💡 Coup de pouce (1/2)';
        }
        if (autoBadge) {
          autoBadge.style.display = 'inline-block';
          autoBadge.textContent = '★★★ (3/3)';
        }
      } else {
        if (hintBtn) hintBtn.style.display = 'none';
        if (autoBadge) autoBadge.style.display = 'none';
      }

      const lbBox = document.getElementById('lifebuoyOfferBox');
      lbBox.style.display = 'none';
      lbBox.innerHTML = '';

      const fb = document.getElementById('logbookFeedback');
      fb.className = 'logbook-feedback';

      const primaryBtn = document.getElementById('btnPrimaryAction');
      primaryBtn.style.display = 'inline-flex';
      primaryBtn.disabled = false;
      primaryBtn.textContent = 'Valider ma réponse ✓';

      this.renderAnswerInput(q);
    } catch (err) {
      console.error('Erreur renderCurrentQuestion:', err);
      document.getElementById('questionPrompt').innerHTML = `<span style="color:#DC2626;">Erreur d'affichage : ${err.message}</span>`;
    }
  },

  revealNextHint() {
    const s = this.session;
    if (!s || s.answeredCurrent || (!s.isRemediation && (s.stageNum < 2 || s.stageNum > 4))) return;
    const q = s.questions[s.index];
    if ((q.hintsRevealed || 0) >= 2) return;

    q.hintsRevealed = (q.hintsRevealed || 0) + 1;
    AudioFX.playTone(580, 0.08, 'sine');

    const h1 = (Array.isArray(q.hints) && q.hints[0])
      ? q.hints[0]
      : (q.hint || 'Pose ton schéma ou tes calculs sur ton ardoise.');
    const h2 = (Array.isArray(q.hints) && q.hints[1])
      ? q.hints[1]
      : (q.hint2 || 'Ouvre la <strong>📖 Fiche Méthode</strong> en haut à droite pour revoir l’exemple type, puis vérifie chaque étape.');

    const hintBox = document.getElementById('hintBox');
    hintBox.classList.add('visible');
    let html = `<div class="hint-step"><strong>💡 Coup de pouce 1/2 :</strong> ${h1}</div>`;
    if (q.hintsRevealed >= 2) {
      html += `<div class="hint-step"><strong>💡 Coup de pouce 2/2 :</strong> ${h2}</div>`;
    }
    hintBox.innerHTML = html;

    const hintBtn = document.getElementById('btnShowHint');
    if (hintBtn) {
      if (q.hintsRevealed === 1) {
        hintBtn.textContent = '💡 Coup de pouce (2/2)';
      } else {
        hintBtn.textContent = '💡 Coups de pouce utilisés (2/2)';
        hintBtn.disabled = true;
      }
    }

    const autoBadge = document.getElementById('autonomyPreviewBadge');
    if (autoBadge) {
      autoBadge.textContent = q.hintsRevealed === 1 ? '★★☆ (2/3)' : '★☆☆ (1/3)';
    }
  },

  renderAnswerInput(q) {
    const area = document.getElementById('answerArea');
    const s = this.session;

    if (q.inputType === 'choice' || q.inputType === 'symbol') {
      area.innerHTML = `
        <div class="choices-grid">
          ${q.choices.map((ch, idx) => `
            <button type="button" class="choice-btn" data-idx="${idx}" onclick="App.selectChoice(this, ${idx})">
              ${ch.label ?? ch}
            </button>
          `).join('')}
        </div>
      `;
      return;
    }

    if (q.inputType === 'interactive') {
      area.innerHTML = `
        <div id="interactiveStatusDisplay" style="font-weight:700; color:var(--ink-muted); padding:10px 14px; background:#F8FAFC; border:2px dashed #94A3B8; border-radius:12px;">
          👆 Interagis directement avec la figure ci-dessus puis clique sur « Valider ma réponse ».
        </div>
      `;
      return;
    }

    const isPadlock = (s.stageNum === 5 && s.index === 1) || Boolean(q.padlock);
    if (isPadlock) {
      const rawAns = Array.isArray(q.answer) ? String(q.answer[0]) : String(q.answer);
      this._padlockLen = rawAns.length;
      const slotsHtml = Array.from({ length: rawAns.length }, (_, i) =>
        `<div class="padlock-slot ${i === 0 ? 'active-slot' : ''}" id="padlockSlot_${i}">_</div>`
      ).join('');

      area.innerHTML = `
        <div class="padlock-box" id="padlockBox">
          <svg id="padlockIconSvg" width="56" height="64" viewBox="0 0 64 74" xmlns="http://www.w3.org/2000/svg">
            <path id="padlockShackle" d="M 18 32 V 20 A 14 14 0 0 1 46 20 V 32" fill="none" stroke="#78350F" stroke-width="6" stroke-linecap="round"/>
            <rect x="10" y="30" width="44" height="36" rx="8" fill="#F59E0B" stroke="#78350F" stroke-width="2.5"/>
            <circle cx="32" cy="45" r="4.5" fill="#451A03"/>
            <path d="M 30 47 L 34 47 L 35 56 L 29 56 Z" fill="#451A03"/>
          </svg>
          <div>
            <div style="font-size:0.84rem; font-weight:800; color:#78350F; text-transform:uppercase; margin-bottom:6px;">
              🔐 Code du cadenas (${rawAns.length} caractères) :
            </div>
            <div class="padlock-slots-row">${slotsHtml}</div>
          </div>
          <input type="hidden" id="studentAnswerInput" value="" />
        </div>
        ${this.buildKeypadHtml(q.keypad || q.inputType)}
      `;
      return;
    }

    const placeholder = q.placeholder
      || (q.inputType === 'expression'
        ? 'Écris le calcul (ex : 4 × 6,50 + 12)...'
        : (q.inputType === 'fraction' ? 'Ex : 23/10' : 'Tape ta réponse avec le pavé...'));

    area.innerHTML = `
      <div class="math-input-row">
        <input type="text" id="studentAnswerInput" class="math-input" inputmode="none" autocomplete="off" placeholder="${placeholder}" />
        ${q.unitSuffix ? `<span style="font-size:1.15rem; font-weight:700;">${q.unitSuffix}</span>` : ''}
      </div>
      ${this.buildKeypadHtml(q.keypad || q.inputType)}
    `;
  },

  updatePadlockSlots(unlocked = false) {
    if (!this._padlockLen) return;
    const inp = document.getElementById('studentAnswerInput');
    const val = inp ? inp.value : '';
    for (let i = 0; i < this._padlockLen; i++) {
      const slot = document.getElementById(`padlockSlot_${i}`);
      if (!slot) continue;
      slot.textContent = val[i] || '_';
      slot.classList.remove('active-slot', 'unlocked-slot');
      if (unlocked) {
        slot.classList.add('unlocked-slot');
      } else if (i === val.length) {
        slot.classList.add('active-slot');
      }
    }
    if (unlocked) {
      const shackle = document.getElementById('padlockShackle');
      if (shackle) {
        shackle.setAttribute('transform', 'translate(0, -8)');
        shackle.setAttribute('stroke', '#16A34A');
      }
    }
  },

  // Pavé numérique uniforme 4x4 (ordre clavier d'ordinateur : 7-8-9 / 4-5-6 / 1-2-3 / 0)
  buildKeypadHtml(mode) {
    if (mode === 'expression') {
      const exprKeys = [
        { label: '7', val: '7' }, { label: '8', val: '8' }, { label: '9', val: '9' }, { label: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 4H8l-7 8 7 8h13a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z"/><line x1="18" y1="9" x2="12" y2="15"/><line x1="12" y1="9" x2="18" y2="15"/></svg>', action: 'del', cls: 'del' },
        { label: '4', val: '4' }, { label: '5', val: '5' }, { label: '6', val: '6' }, { label: 'Vider', action: 'clear', cls: 'del' },
        { label: '1', val: '1' }, { label: '2', val: '2' }, { label: '3', val: '3' }, { label: ',', val: ',', cls: 'sym' },
        { label: '0', val: '0' }, { label: '(', val: '(', cls: 'sym' }, { label: ')', val: ')', cls: 'sym' }, { label: '✓', action: 'submit', cls: 'sym' },
        { label: '+', val: ' + ', cls: 'sym' }, { label: '−', val: ' − ', cls: 'sym' }, { label: '×', val: ' × ', cls: 'sym' }, { label: '÷', val: ' ÷ ', cls: 'sym' }
      ];
      return `
        <div class="keypad-grid">
          ${exprKeys.map(k => {
            if (k.action === 'del') return `<button type="button" class="keypad-btn del" onclick="App.keypadBackspace()">${k.label}</button>`;
            if (k.action === 'clear') return `<button type="button" class="keypad-btn del" onclick="App.keypadClear()">${k.label}</button>`;
            if (k.action === 'submit') return `<button type="button" class="keypad-btn sym" onclick="App.handlePrimaryAction()" title="Valider">${k.label}</button>`;
            return `<button type="button" class="keypad-btn ${k.cls || ''}" onclick="App.keypadInsert('${k.val}')">${k.label}</button>`;
          }).join('')}
        </div>
      `;
    }

    const keys = [
      { label: '7', val: '7' }, { label: '8', val: '8' }, { label: '9', val: '9' }, { label: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 4H8l-7 8 7 8h13a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z"/><line x1="18" y1="9" x2="12" y2="15"/><line x1="12" y1="9" x2="18" y2="15"/></svg>', action: 'del', cls: 'del' },
      { label: '4', val: '4' }, { label: '5', val: '5' }, { label: '6', val: '6' }, { label: 'Vider', action: 'clear', cls: 'del' },
      { label: '1', val: '1' }, { label: '2', val: '2' }, { label: '3', val: '3' }, { label: ',', val: ',', cls: 'sym' },
      { label: '0', val: '0' }, { label: 'Espace', val: ' ', cls: 'sym' }, { label: '/', val: '/', cls: 'sym' }, { label: '✓', action: 'submit', cls: 'sym' }
    ];

    if (mode === 'measure') {
      keys.push(
        { label: '°', val: '°', cls: 'sym' },
        { label: 'cm', val: ' cm', cls: 'sym' },
        { label: 'cm²', val: ' cm²', cls: 'sym' },
        { label: 'cm³', val: ' cm³', cls: 'sym' }
      );
    }

    return `
      <div class="keypad-grid">
        ${keys.map(k => {
          if (k.action === 'del') return `<button type="button" class="keypad-btn del" onclick="App.keypadBackspace()">${k.label}</button>`;
          if (k.action === 'clear') return `<button type="button" class="keypad-btn del" onclick="App.keypadClear()">${k.label}</button>`;
          if (k.action === 'submit') return `<button type="button" class="keypad-btn sym" onclick="App.handlePrimaryAction()" title="Valider">${k.label}</button>`;
          return `<button type="button" class="keypad-btn ${k.cls || ''}" onclick="App.keypadInsert('${k.val}')">${k.label}</button>`;
        }).join('')}
      </div>
    `;
  },

  keypadInsert(str) {
    if (this.session?.answeredCurrent) return;
    const inp = document.getElementById('studentAnswerInput');
    if (!inp || inp.disabled) return;
    if (this._padlockLen && inp.value.length >= this._padlockLen) return;
    inp.value += str;
    this.updatePadlockSlots(false);
    AudioFX.playTone(580, 0.04, 'sine');
  },
  keypadBackspace() {
    if (this.session?.answeredCurrent) return;
    const inp = document.getElementById('studentAnswerInput');
    if (!inp || inp.disabled) return;
    inp.value = inp.value.replace(/\s[+−×÷]\s$/, '').length < inp.value.length
      ? inp.value.replace(/\s[+−×÷]\s$/, '')
      : inp.value.slice(0, -1);
    this.updatePadlockSlots(false);
  },
  keypadClear() {
    if (this.session?.answeredCurrent) return;
    const inp = document.getElementById('studentAnswerInput');
    if (!inp || inp.disabled) return;
    inp.value = '';
    this.updatePadlockSlots(false);
  },

  selectChoice(btn, idx) {
    if (this.session.answeredCurrent) return;
    document.querySelectorAll('.choice-btn').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    this._selectedChoice = idx;
    AudioFX.playTone(520, 0.05, 'sine');
  },

  setupKeyboardSupport() {
    document.addEventListener('keydown', (e) => {
      if (!document.getElementById('viewQuiz').classList.contains('active')) return;
      if (this.session?.answeredCurrent) {
        if (e.key === 'Enter') { e.preventDefault(); this.nextQuestion(); }
        return;
      }
      const inp = document.getElementById('studentAnswerInput');
      if (!inp) return;
      const q = this.session?.questions?.[this.session.index];
      const isExpr = q?.inputType === 'expression' || q?.keypad === 'expression';

      if (e.key === 'Enter') { e.preventDefault(); this.validateAnswer(); }
      else if (e.key === 'Backspace') { e.preventDefault(); this.keypadBackspace(); }
      else if (isExpr && /^[+\-*xX/:()]$/.test(e.key)) {
        e.preventDefault();
        const map = { '+': ' + ', '-': ' − ', '*': ' × ', 'x': ' × ', 'X': ' × ', '/': ' ÷ ', ':': ' ÷ ', '(': '(', ')': ')' };
        this.keypadInsert(map[e.key]);
      } else if (/^[0-9,./ ]$/.test(e.key)) {
        e.preventDefault();
        this.keypadInsert(e.key === '.' ? ',' : e.key);
      }
    });
  },

  handlePrimaryAction() {
    if (!this.session) return;
    if (this.session.answeredCurrent) {
      this.nextQuestion();
    } else {
      this.validateAnswer();
    }
  },

  // Normalise et évalue sans risque une expression numérique (+, -, *, /, parenthèses)
  _evalMathExpr(raw) {
    const cleaned = String(raw || '')
      .replace(/\s+/g, '')
      .replace(/,/g, '.')
      .replace(/[×xX]/g, '*')
      .replace(/[÷:]/g, '/')
      .replace(/[−–]/g, '-');

    if (!cleaned || !/^[0-9+\-*/().]+$/.test(cleaned)) return { valid: false, hasOp: false, value: NaN };
    const hasOp = /[+\-*/]/.test(cleaned);
    let pos = 0;

    const parseExpr = () => {
      let val = parseTerm();
      while (pos < cleaned.length && (cleaned[pos] === '+' || cleaned[pos] === '-')) {
        const op = cleaned[pos++];
        const right = parseTerm();
        val = op === '+' ? val + right : val - right;
      }
      return val;
    };

    const parseTerm = () => {
      let val = parseFactor();
      while (pos < cleaned.length && (cleaned[pos] === '*' || cleaned[pos] === '/')) {
        const op = cleaned[pos++];
        const right = parseFactor();
        if (op === '/' && Math.abs(right) < 1e-12) return NaN;
        val = op === '*' ? val * right : val / right;
      }
      return val;
    };

    const parseFactor = () => {
      if (cleaned[pos] === '+') { pos++; return parseFactor(); }
      if (cleaned[pos] === '-') { pos++; return -parseFactor(); }
      if (cleaned[pos] === '(') {
        pos++;
        const val = parseExpr();
        if (cleaned[pos] !== ')') return NaN;
        pos++;
        return val;
      }
      const start = pos;
      while (pos < cleaned.length && /[0-9.]/.test(cleaned[pos])) pos++;
      if (start === pos) return NaN;
      const numStr = cleaned.slice(start, pos);
      if ((numStr.match(/\./g) || []).length > 1) return NaN;
      return parseFloat(numStr);
    };

    const result = parseExpr();
    if (pos !== cleaned.length || isNaN(result) || !isFinite(result)) {
      return { valid: false, hasOp, value: NaN, cleaned };
    }
    return { valid: true, hasOp, value: result, cleaned };
  },

  checkAnswer(q, userRaw) {
    if (q.inputType === 'choice' || q.inputType === 'symbol') {
      if (this._selectedChoice === null) return { empty: true };
      const chosenObj = q.choices[this._selectedChoice];
      const chosenVal = chosenObj.value !== undefined ? chosenObj.value : chosenObj;
      return {
        empty: false,
        isCorrect: MathFmt.normalize(chosenVal) === MathFmt.normalize(q.answer),
        chosenIdx: this._selectedChoice,
        rawDisplay: String(chosenVal)
      };
    }

    const effectiveRaw = q.inputType === 'interactive' ? (this._interactiveVal || '') : userRaw;
    const normUser = MathFmt.normalize(effectiveRaw);
    if (!normUser) return { empty: true };

    // Vérification dédiée aux expressions écrites par l'élève
    if (q.inputType === 'expression') {
      const parsedUser = this._evalMathExpr(effectiveRaw);
      if (!parsedUser.valid) {
        return { empty: false, invalidSyntax: true, rawDisplay: effectiveRaw };
      }
      if (!parsedUser.hasOp) {
        return { empty: false, missingOperator: true, rawDisplay: effectiveRaw };
      }

      const acceptedList = Array.isArray(q.answer) ? q.answer : [q.answer];
      let targetVal = NaN;
      for (const acc of acceptedList) {
        const pAcc = this._evalMathExpr(acc);
        if (pAcc.valid) { targetVal = pAcc.value; break; }
      }

      let isCorrect = !isNaN(targetVal) && Math.abs(parsedUser.value - targetVal) <= (q.tolerance || 1e-4);

      // Vérifie que l'élève utilise bien les nombres de l'énoncé (et pas un calcul inventé donnant le même résultat)
      if (isCorrect && Array.isArray(q.mustContain)) {
        const userNums = (parsedUser.cleaned.match(/[0-9]+(?:\.[0-9]+)?/g) || []).map(n => parseFloat(n));
        for (const req of q.mustContain) {
          const reqNum = parseFloat(String(req).replace(',', '.'));
          if (!userNums.some(u => Math.abs(u - reqNum) < 1e-6)) {
            isCorrect = false;
            break;
          }
        }
      }

      return { empty: false, isCorrect, rawDisplay: effectiveRaw };
    }

    const acceptedList = Array.isArray(q.answer) ? q.answer : [q.answer];
    let isCorrect = false;
    for (const acc of acceptedList) {
      const normAcc = MathFmt.normalize(acc);
      if (normUser === normAcc) { isCorrect = true; break; }
      if (q.tolerance && q.tolerance > 0) {
        const uNum = parseFloat(normUser.replace(',', '.'));
        const aNum = parseFloat(normAcc.replace(',', '.'));
        if (!isNaN(uNum) && !isNaN(aNum) && Math.abs(uNum - aNum) <= q.tolerance) { isCorrect = true; break; }
      }
    }
    return { empty: false, isCorrect, rawDisplay: effectiveRaw };
  },

  validateAnswer() {
    const s = this.session;
    if (!s || s.answeredCurrent) return;
    const q = s.questions[s.index];
    const inp = document.getElementById('studentAnswerInput');
    const userRaw = inp ? inp.value : '';

    const verdict = this.checkAnswer(q, userRaw);
    if (verdict.empty) {
      this.showToast(q.inputType === 'interactive'
        ? 'Clique d’abord sur la figure avant de valider !'
        : 'Saisis ou sélectionne une réponse avant de valider !');
      return;
    }
    if (verdict.invalidSyntax) {
      AudioFX.wrong();
      this.showToast('⚠️ Parenthèse ou signe mal fermé dans ton expression. Vérifie ton écriture !');
      return;
    }
    if (verdict.missingOperator) {
      AudioFX.wrong();
      this.showToast('✏️ Écris le calcul à faire (avec +, −, × ou ÷), pas seulement le résultat !');
      return;
    }

    const elapsedOnQ = Date.now() - this._questionStartMs;
    if (!verdict.isCorrect && elapsedOnQ < 4000 && !this._fastClickWarned && s.stageNum !== 5) {
      this._fastClickWarned = true;
      this.showToast('⏳ Moins de 4 secondes ! Prends le temps de poser ta recherche sur ton ardoise.');
      return;
    }

    // Épreuve 5 : Énigme du Pirate en 3 essais par acte
    if (s.stageNum === 5) {
      if (verdict.isCorrect) {
        const actReward = Math.max(1, q.attemptsLeft - 1);
        s.score++;
        s.doublons += actReward;
        this.updatePadlockSlots(true);
      } else {
        q.attemptsLeft--;
        AudioFX.wrong();
        this.triggerShake();
        document.getElementById('quizCounter').textContent = `Acte ${s.index + 1}/${s.questions.length} · Essais : ${q.attemptsLeft}/3`;

        if (q.inputType === 'interactive' && verdict.rawDisplay) {
          const targetGrp = document.querySelector(`.treasure-target-group[data-target-id="${verdict.rawDisplay}"]`);
          if (targetGrp) {
            targetGrp.classList.remove('is-selected');
            targetGrp.classList.add('is-dug');
          }
          const targetRing = document.querySelector(`.geo-target-ring[data-target-id="${verdict.rawDisplay}"]`);
          if (targetRing) {
            targetRing.setAttribute('fill', 'rgba(220,38,38,0.2)');
            targetRing.setAttribute('stroke', '#DC2626');
            targetRing.style.pointerEvents = 'none';
          }
          this._interactiveVal = null;
          const statusEl = document.getElementById('interactiveStatusDisplay');
          if (statusEl) {
            statusEl.textContent = '❌ Rien ici ! Choisis un autre emplacement sur la carte.';
            statusEl.style.color = '#DC2626';
          }
        }

        if (q.attemptsLeft > 0) {
          const hintIdx = 3 - q.attemptsLeft - 1;
          const targetDiag = typeof q.diagnoseTarget === 'function' ? q.diagnoseTarget(verdict.rawDisplay) : null;
          const extraHint = (q.progressiveHints && q.progressiveHints[hintIdx]) || q.hint;
          const hintBox = document.getElementById('hintBox');
          hintBox.classList.add('visible');
          hintBox.innerHTML = `${targetDiag ? `<div style="margin-bottom:6px;"><strong>🧭 Analyse de ta fouille :</strong> ${targetDiag}</div>` : ''}<strong>🧭 Indice débloqué (${3 - q.attemptsLeft}/2) :</strong> ${extraHint}`;
          this.showToast(`Essai manqué ! Il te reste ${q.attemptsLeft} essai(s).`);
          if (inp) { inp.value = ''; this.updatePadlockSlots(false); }
          return;
        }
      }
      this.finalizeAnswerFeedback(q, verdict, inp);
      return;
    }

    // Joker "Bouée de sauvetage" (3 Doublons d'or) sur le Ponton 4 (Le Voyage) en cas d'erreur
    const stats = this.computeStats();
    if (s.stageNum === 4 && !verdict.isCorrect && !q.lifebuoyUsed && stats.availableDoublons >= 3) {
      this._pendingLifebuoyVerdict = verdict;
      AudioFX.wrong();
      this.triggerShake();
      document.getElementById('btnPrimaryAction').disabled = true;
      const lbBox = document.getElementById('lifebuoyOfferBox');
      lbBox.style.display = 'block';
      lbBox.innerHTML = `
        <div style="font-size:1.06rem; font-weight:800; margin-bottom:6px;">🛟 Voie d'eau détectée ! Utiliser une Bouée de sauvetage ?</div>
        <p style="margin:0 0 12px; font-size:0.94rem;">
          Cette réponse est incorrecte. Tu possèdes <strong>${coinSvg(16)} ${stats.availableDoublons} Doublon(s) d'or</strong> : tu peux dépenser <strong>3 ${coinSvg(15)}</strong> pour annuler cette erreur et retenter ce palier !
        </p>
        <div style="display:flex; flex-wrap:wrap; gap:10px;">
          <button type="button" class="btn-gold" onclick="App.useLifebuoy()">🛟 Utiliser ma Bouée (3 ${coinSvg(15)})</button>
          <button type="button" class="btn-outline" onclick="App.declineLifebuoy()">Continuer sans bouée →</button>
        </div>
      `;
      return;
    }

    if (verdict.isCorrect) s.score++;
    this.finalizeAnswerFeedback(q, verdict, inp);
  },

  useLifebuoy() {
    const s = this.session;
    if (!s || !this.currentUser) return;
    const q = s.questions[s.index];
    const verdict = this._pendingLifebuoyVerdict;

    this.currentUser.spentDoublons = (this.currentUser.spentDoublons || 0) + 3;
    q.lifebuoyUsed = true;
    this._pendingLifebuoyVerdict = null;
    this.saveUserLocal();
    this.enqueueSync();

    document.getElementById('lifebuoyOfferBox').style.display = 'none';
    const primaryBtn = document.getElementById('btnPrimaryAction');
    primaryBtn.disabled = false;
    primaryBtn.textContent = 'Valider ma réponse ✓';

    if (q.inputType === 'choice' || q.inputType === 'symbol') {
      document.querySelectorAll('.choice-btn').forEach((btn, idx) => {
        if (idx === verdict?.chosenIdx) {
          btn.classList.remove('selected');
          btn.classList.add('wrong-highlight');
          btn.disabled = true;
        }
      });
      this._selectedChoice = null;
    } else if (q.inputType === 'interactive') {
      this._interactiveVal = null;
    } else {
      const inp = document.getElementById('studentAnswerInput');
      if (inp) { inp.value = ''; inp.disabled = false; }
    }

    AudioFX.success();
    this.showToast('🛟 Bouée de sauvetage activée ! Retente ce palier.');
  },

  declineLifebuoy() {
    const s = this.session;
    if (!s || !this._pendingLifebuoyVerdict) return;
    const q = s.questions[s.index];
    const verdict = this._pendingLifebuoyVerdict;
    this._pendingLifebuoyVerdict = null;
    document.getElementById('lifebuoyOfferBox').style.display = 'none';
    const inp = document.getElementById('studentAnswerInput');
    this.finalizeAnswerFeedback(q, verdict, inp);
  },

  finalizeAnswerFeedback(q, verdict, inp) {
    const s = this.session;
    s.answeredCurrent = true;
    if (inp) inp.disabled = true;

    const hintBtn = document.getElementById('btnShowHint');
    if (hintBtn) hintBtn.disabled = true;

    const primaryBtn = document.getElementById('btnPrimaryAction');
    primaryBtn.disabled = false;
    primaryBtn.textContent = (s.index + 1 < s.questions.length)
      ? (s.stageNum === 5 ? 'Passer à l’Acte II (Le Coffre) →' : 'Question suivante →')
      : 'Voir le bilan ★';

    let starsEarned = 0;
    let starsBadgeHtml = '';
    if (s.stageNum >= 2 && s.stageNum <= 4) {
      const hintsUsed = q.hintsRevealed || 0;
      const isAdapted = window.ClassTools && ClassTools.isStudentAdapted(this.currentUser?.prenom);
      const effectiveHints = isAdapted ? Math.max(0, hintsUsed - 1) : hintsUsed;
      starsEarned = verdict.isCorrect ? Math.max(1, 3 - effectiveHints) : 0;
      s.autonomyStars += starsEarned;
      s.maxAutonomyStars += 3;
      const starVisual = '★'.repeat(starsEarned) + '☆'.repeat(3 - starsEarned);
      starsBadgeHtml = ` &nbsp;<span style="background:#FFFBEB; color:#B45309; border:1px solid #F59E0B; padding:2px 8px; border-radius:999px; font-size:0.84rem;">${starVisual} (${starsEarned}/3)</span>`;
    }

    s.questionRecords.push({
      skillId: q.skillId || '',
      skillLabel: q.skillLabel || '',
      correct: verdict.isCorrect,
      hintsUsed: q.hintsRevealed || 0,
      stars: starsEarned
    });

    if (!this.currentUser.failedSkills) this.currentUser.failedSkills = {};
    if (!this.currentUser.skillPeaks) this.currentUser.skillPeaks = {};
    if (!this.currentUser.masteredSkills) this.currentUser.masteredSkills = {};
    if (verdict.isCorrect) {
      AudioFX.success();
      if (q.skillId && this.currentUser.failedSkills[q.skillId] > 0) {
        this.currentUser.failedSkills[q.skillId]--;
        if (this.currentUser.failedSkills[q.skillId] === 0) {
          this.currentUser.masteredSkills[q.skillId] = (this.currentUser.masteredSkills[q.skillId] || 0) + 1;
        }
      }
    } else {
      AudioFX.wrong();
      this.triggerShake();
      if (q.skillId) {
        const nextErr = (this.currentUser.failedSkills[q.skillId] || 0) + 1;
        this.currentUser.failedSkills[q.skillId] = nextErr;
        this.currentUser.skillPeaks[q.skillId] = Math.max(this.currentUser.skillPeaks[q.skillId] || 0, nextErr);
      }
    }

    if (q.inputType === 'choice' || q.inputType === 'symbol') {
      document.querySelectorAll('.choice-btn').forEach((btn, idx) => {
        btn.disabled = true;
        const cVal = q.choices[idx].value !== undefined ? q.choices[idx].value : q.choices[idx];
        if (MathFmt.normalize(cVal) === MathFmt.normalize(q.answer)) btn.classList.add('correct-highlight');
        else if (idx === verdict.chosenIdx && !verdict.isCorrect) btn.classList.add('wrong-highlight');
      });
    }

    const fb = document.getElementById('logbookFeedback');
    fb.className = 'logbook-feedback visible ' + (verdict.isCorrect ? 'is-correct' : 'is-wrong');
    document.getElementById('logbookTitle').innerHTML = verdict.isCorrect
      ? `<span class="ink-stamp">Cap validé ✓</span> Excellent cap !${starsBadgeHtml}`
      : `<span class="ink-stamp">Cap à revoir 🧭</span> Lis attentivement le Journal de bord${starsBadgeHtml}`;
    const displayAns = q.displayAnswer || (Array.isArray(q.answer) ? q.answer[0] : q.answer);
    document.getElementById('logbookAnswerLine').innerHTML = `Réponse attendue : <span class="math-inline">${displayAns}</span>`;

    let diagHtml = '';
    if (!verdict.isCorrect && typeof q.diagnose === 'function') {
      const diagMsg = q.diagnose(verdict.rawDisplay);
      if (diagMsg) {
        diagHtml = `<div style="background:#FEF3C7; border-left:4px solid #D97706; padding:8px 10px; margin-bottom:8px; border-radius:6px;"><strong>🔍 Diagnostic de ton erreur :</strong> ${diagMsg}</div>`;
      }
    }
    document.getElementById('logbookExplanation').innerHTML = `${diagHtml}<strong>📖 Méthode du cours :</strong> ${q.explanation}`;
    this.saveUserLocal();
  },

  triggerShake() {
    const card = document.getElementById('questionCard');
    card.classList.remove('shake-anim');
    void card.offsetWidth;
    card.classList.add('shake-anim');
  },

  nextQuestion() {
    const s = this.session;
    if (!s) return;
    if (s.index + 1 < s.questions.length) {
      s.index++;
      s.answeredCurrent = false;
      this.renderCurrentQuestion();
    } else {
      this.finishStage();
    }
  },

  launchConfetti() {
    const colors = ['#F59E0B', '#0E7490', '#16A34A', '#38BDF8', '#FDE047'];
    for (let i = 0; i < 36; i++) {
      const el = document.createElement('div');
      el.className = 'confetti-piece';
      el.style.left = Math.random() * 100 + 'vw';
      el.style.background = colors[i % colors.length];
      el.style.animationDelay = (Math.random() * 0.5) + 's';
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 3000);
    }
  },

  finishStage() {
    this.Timer.stop();
    const s = this.session;
    const total = s.questions.length;
    const pct = Math.round((s.score / total) * 100);
    const passed = pct >= 70;
    const fastEarned = s.stageNum === 1 && passed && !s.timeOver;

    if (s.isRemediation) {
      const now = new Date();
      const dateStr = now.toLocaleDateString('fr-FR') + ' ' + now.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
      const logEntry = {
        timestamp: now.toISOString(),
        date: dateStr,
        prenom: this.currentUser.prenom,
        islandId: 0,
        stageNum: 0,
        stageLabel: 'Entraînement ciblé (Erreurs)',
        score: s.score,
        total,
        pct,
        passed,
        autonomyStars: 0,
        maxAutonomyStars: 0,
        doublonsEarned: 0,
        durationSec: s.elapsedSec || 0,
        details: s.questionRecords || []
      };
      if (!Array.isArray(this.currentUser.activityLog)) this.currentUser.activityLog = [];
      this.currentUser.activityLog.push(logEntry);
      if (this.currentUser.activityLog.length > 50) this.currentUser.activityLog = this.currentUser.activityLog.slice(-50);

      this.currentUser.remediationCount = (this.currentUser.remediationCount || 0) + 1;
      const newTrophiesR = window.ClassTools ? ClassTools.evaluateTrophies(this.currentUser) : [];
      newTrophiesR.forEach(t => this.showToast(`🏅 Trophée débloqué : ${t.icon} ${t.name} !`));
      this._lastFinishedStage = { islandId: 0, stageNum: 0, isRemediation: true };
      this.session = null;
      this.saveUserLocal();
      this.enqueueSync(logEntry);
      if (window.DysComfort) DysComfort.refreshRemediationBanner();
      if (passed) { AudioFX.fanfare(); this.launchConfetti(); }

      document.getElementById('summaryEmoji').innerHTML = passed ? '🎯🏆' : '🎯🧭';
      document.getElementById('summaryHeading').textContent = passed
        ? 'Entraînement ciblé réussi ! Tes notions fragiles reculent !'
        : 'Bon entraînement ! Continue sur tes notions à consolider.';
      const circle = document.getElementById('summaryScoreCircle');
      circle.className = 'score-circle' + (passed ? ' passed' : '');
      document.getElementById('summaryScoreText').textContent = `${s.score}/${total}`;
      document.getElementById('summaryPercentText').textContent = `${pct} %`;
      const remCount = Object.values(this.currentUser.failedSkills || {}).filter(v => v > 0).length;
      document.getElementById('summaryMessage').innerHTML = `
        <p>Chaque bonne réponse diminue ton compteur d'erreurs sur la compétence travaillée.</p>
        <p><strong>⏱ Temps réalisé :</strong> ${this.Timer.format(logEntry.durationSec)} · <strong>🎯 Notions encore à consolider :</strong> ${remCount}</p>
      `;
      this.switchView('viewSummary');
      return;
    }

    const prevIslandDone = this.getIslandProgress(s.islandId);

    if (!this.currentUser.islands[s.islandId]) {
      this.currentUser.islands[s.islandId] = { stages: {} };
    }
    const prev = this.currentUser.islands[s.islandId].stages[s.stageNum];
    this.currentUser.islands[s.islandId].stages[s.stageNum] = {
      validated: Boolean(prev?.validated || passed),
      bestScore: Math.max(prev?.bestScore || 0, s.score),
      total,
      bestAutonomy: Math.max(prev?.bestAutonomy || 0, s.autonomyStars || 0),
      maxAutonomy: Math.max(prev?.maxAutonomy || 0, s.maxAutonomyStars || 0),
      fastBadge: Boolean(prev?.fastBadge || fastEarned),
      doublons: Math.max(prev?.doublons || 0, s.doublons || 0),
      lastTimeSec: s.elapsedSec || 0
    };

    if (s.stageNum === 5 && s.doublons > 0) {
      if (!this.currentUser.pirate) this.currentUser.pirate = {};
      const key = 'p' + s.islandId;
      this.currentUser.pirate[key] = Math.max(Number(this.currentUser.pirate[key] || 0), s.doublons);
    }

    const newIslandDone = this.getIslandProgress(s.islandId);
    const lighthouseJustLit = prevIslandDone < 4 && newIslandDone === 4;
    const doublonsGained = (s.stageNum === 5 ? (s.doublons || 0) : 0) + (lighthouseJustLit ? 2 : 0);

    const stageShortNames = {
      1: 'Ponton 1 (Automatismes)',
      2: 'Ponton 2 (Voiles)',
      3: 'Ponton 3 (Spiralaire)',
      4: 'Ponton 4 (Le Voyage)',
      5: 'Épreuve 5 (Pirate)'
    };
    const now = new Date();
    const dateStr = now.toLocaleDateString('fr-FR') + ' ' + now.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
    const logEntry = {
      timestamp: now.toISOString(),
      date: dateStr,
      prenom: this.currentUser.prenom,
      islandId: s.islandId,
      stageNum: s.stageNum,
      stageLabel: stageShortNames[s.stageNum] || `Ponton ${s.stageNum}`,
      score: s.score,
      total: total,
      pct: pct,
      passed: passed,
      autonomyStars: s.autonomyStars || 0,
      maxAutonomyStars: s.maxAutonomyStars || 0,
      doublonsEarned: doublonsGained,
      durationSec: s.elapsedSec || 0,
      details: s.questionRecords || []
    };

    if (!Array.isArray(this.currentUser.activityLog)) this.currentUser.activityLog = [];
    this.currentUser.activityLog.push(logEntry);
    if (this.currentUser.activityLog.length > 50) {
      this.currentUser.activityLog = this.currentUser.activityLog.slice(-50);
    }

    const newTrophiesN = window.ClassTools ? ClassTools.evaluateTrophies(this.currentUser) : [];
    newTrophiesN.forEach(t => this.showToast(`🏅 Trophée débloqué : ${t.icon} ${t.name} !`));
    this._lastFinishedStage = { islandId: s.islandId, stageNum: s.stageNum };
    this.session = null;
    this.saveUserLocal();
    this.enqueueSync(logEntry);

    if (passed) {
      AudioFX.fanfare();
      this.launchConfetti();
    }

    const chestRewardHtml = (passed && s.stageNum === 5)
      ? `<img src="assets/coffre.jpg" alt="Trésor" style="width:92px; height:92px; border-radius:18px; border:3px solid #D97706; object-fit:cover; margin-bottom:6px;" onerror="this.outerHTML='💰'" />`
      : (passed ? '🏆⛵' : '⚓🧭');

    document.getElementById('summaryEmoji').innerHTML = chestRewardHtml;
    document.getElementById('summaryHeading').textContent = passed
      ? (s.stageNum === 5 ? 'Énigme du Pirate résolue !' : 'Ponton validé ! Cap sur la suite !')
      : 'Presque ! Il faut au moins 70 % pour valider cette épreuve.';
    const circle = document.getElementById('summaryScoreCircle');
    circle.className = 'score-circle' + (passed ? ' passed' : '');
    document.getElementById('summaryScoreText').textContent = `${s.score}/${total}`;
    document.getElementById('summaryPercentText').textContent = `${pct} %`;

    let msg = passed
      ? '<p>Bravo ! Ton avancement est enregistré et synchronisé.</p>'
      : '<p>Relis la <strong>Fiche Méthode</strong> et les explications du Journal de bord puis retente avec de nouvelles valeurs.</p>';
    msg += `<p><strong>⏱ Temps réalisé :</strong> ${this.Timer.format(logEntry.durationSec)}`;
    if (logEntry.maxAutonomyStars > 0) {
      msg += ` &nbsp;·&nbsp; <strong>★ Autonomie :</strong> ${logEntry.autonomyStars} / ${logEntry.maxAutonomyStars} ★`;
    }
    if (fastEarned) {
      msg += ` &nbsp;·&nbsp; <span style="background:#FEF3C7; color:#92400E; padding:3px 10px; border-radius:999px; font-weight:800;">⚡ Badge Éclair obtenu !</span>`;
    }
    if (lighthouseJustLit) {
      msg += `<br>🗼 <strong>Phare de l'Île ${logEntry.islandId} allumé (4/4) :</strong> +2 ${coinSvg(16)} Doublons d'or bonus !`;
    }
    if (logEntry.stageNum === 5 && logEntry.doublonsEarned > 0) {
      msg += `<br>${coinSvg(17)} <strong>Butin du Pirate :</strong> ${logEntry.doublonsEarned}/4 Doublons d'or`;
    }
    msg += `</p>`;

    document.getElementById('summaryMessage').innerHTML = msg;
    this.switchView('viewSummary');
  },

  retryStage() {
    if (this._lastFinishedStage?.isRegate) {
      this.startRegateStage();
    } else if (this._lastFinishedStage?.isRemediation) {
      this.startRemediationStage();
    } else if (this._lastFinishedStage) {
      this.startStage(this._lastFinishedStage.islandId, this._lastFinishedStage.stageNum);
    }
  },

  backToIsland() {
    if (this._lastFinishedStage && !this._lastFinishedStage.isRemediation && !this._lastFinishedStage.isRegate && this._lastFinishedStage.islandId) {
      this.openIsland(this._lastFinishedStage.islandId);
    } else {
      this.showMap();
    }
  },

  exitStage() {
    this.Timer.stop();
    if (window.DysComfort) DysComfort.stopSpeech();
    const wasRem = this.session?.isRemediation || this.session?.isRegate;
    const id = this.session?.islandId;
    this.session = null;
    if (wasRem || !id) this.showMap();
    else this.openIsland(id);
  }
});
