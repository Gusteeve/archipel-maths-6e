/**
 * ============================================================================
 * CORE/QUIZ.JS — Moteur d'Exercices, Pavé Clavier PC, Minuteur & Bilans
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
        if (cur.stageNum === 1 && cur.elapsedSec >= this.limitStage1Sec && !cur.timeOver) {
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

      if (s.stageNum === 1) {
        const rem = Math.max(0, this.limitStage1Sec - s.elapsedSec);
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
        doublons: 0,
        elapsedSec: 0,
        timeOver: false,
        answeredCurrent: false
      };

      this.switchView('viewQuiz');
      this.renderCurrentQuestion();
      this.Timer.start();
    } catch (err) {
      console.error('Erreur startStage:', err);
      this.showToast('Erreur de chargement : ' + err.message);
    }
  },

  renderCurrentQuestion() {
    try {
      const s = this.session;
      const q = s.questions[s.index];
      const total = s.questions.length;

      this._selectedChoice = null;
      this._interactiveVal = null;
      this._pendingLifebuoyVerdict = null;
      this._questionStartMs = Date.now();
      this._fastClickWarned = false;

      const stageNames = {
        1: 'Ponton 1 — Préparation de la coque',
        2: 'Ponton 2 — Réglage des voiles',
        3: 'Ponton 3 — Tracé de la route (Spiralaire)',
        4: 'Ponton 4 — Le Voyage (Mission)',
        5: 'Épreuve 5 — L’Énigme du Pirate'
      };

      document.getElementById('quizStageTitle').textContent = `Île ${s.islandId} · ${stageNames[s.stageNum]}`;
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

      document.getElementById('skillTagDisplay').textContent = q.skillLabel ? `Compétence : ${q.skillLabel}` : '';
      document.getElementById('questionPrompt').innerHTML = q.prompt;

      const svgBox = document.getElementById('questionSvgBox');
      if (q.svgHtml) {
        svgBox.style.display = 'flex';
        svgBox.innerHTML = q.svgHtml;
      } else {
        svgBox.style.display = 'none';
        svgBox.innerHTML = '';
      }

      const hintBox = document.getElementById('hintBox');
      hintBox.classList.remove('visible');
      hintBox.innerHTML = `<strong>💡 Coup de pouce :</strong> ${q.hint || 'Pose ton schéma ou tes calculs sur ton ardoise.'}`;

      const lbBox = document.getElementById('lifebuoyOfferBox');
      lbBox.style.display = 'none';
      lbBox.innerHTML = '';

      const fb = document.getElementById('logbookFeedback');
      fb.className = 'logbook-feedback';

      document.getElementById('btnValidateAnswer').style.display = 'inline-flex';
      document.getElementById('btnValidateAnswer').disabled = false;
      document.getElementById('btnNextQuestion').style.display = 'none';

      this.renderAnswerInput(q);
    } catch (err) {
      console.error('Erreur renderCurrentQuestion:', err);
      document.getElementById('questionPrompt').innerHTML = `<span style="color:#DC2626;">Erreur d'affichage : ${err.message}</span>`;
    }
  },

  renderAnswerInput(q) {
    const area = document.getElementById('answerArea');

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

    const placeholder = q.inputType === 'fraction' ? 'Ex : 23/10' : 'Tape ta réponse avec le pavé...';
    area.innerHTML = `
      <div class="math-input-row">
        <input type="text" id="studentAnswerInput" class="math-input" inputmode="none" autocomplete="off" placeholder="${placeholder}" />
        ${q.unitSuffix ? `<span style="font-size:1.15rem; font-weight:700;">${q.unitSuffix}</span>` : ''}
      </div>
      ${this.buildKeypadHtml(q.keypad || q.inputType)}
    `;
  },

  // Pavé numérique uniforme 4x4 (ordre clavier d'ordinateur : 7-8-9 / 4-5-6 / 1-2-3 / 0)
  buildKeypadHtml(mode) {
    const keys = [
      { label: '7', val: '7' }, { label: '8', val: '8' }, { label: '9', val: '9' }, { label: '⌫', action: 'del', cls: 'del' },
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
          if (k.action === 'submit') return `<button type="button" class="keypad-btn sym" onclick="App.validateAnswer()" title="Valider">${k.label}</button>`;
          return `<button type="button" class="keypad-btn ${k.cls || ''}" onclick="App.keypadInsert('${k.val}')">${k.label}</button>`;
        }).join('')}
      </div>
    `;
  },

  keypadInsert(str) {
    const inp = document.getElementById('studentAnswerInput');
    if (!inp || inp.disabled) return;
    inp.value += str;
    AudioFX.playTone(580, 0.04, 'sine');
  },
  keypadBackspace() {
    const inp = document.getElementById('studentAnswerInput');
    if (!inp || inp.disabled) return;
    inp.value = inp.value.slice(0, -1);
  },
  keypadClear() {
    const inp = document.getElementById('studentAnswerInput');
    if (!inp || inp.disabled) return;
    inp.value = '';
  },

  selectChoice(btn, idx) {
    if (this.session.answeredCurrent) return;
    document.querySelectorAll('.choice-btn').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    this._selectedChoice = idx;
    AudioFX.playTone(520, 0.05, 'sine');
  },

  toggleHint() {
    document.getElementById('hintBox').classList.toggle('visible');
  },

  setupKeyboardSupport() {
    document.addEventListener('keydown', (e) => {
      if (!document.getElementById('viewQuiz').classList.contains('active')) return;
      if (this.session?.answeredCurrent) {
        if (e.key === 'Enter') this.nextQuestion();
        return;
      }
      const inp = document.getElementById('studentAnswerInput');
      if (!inp) return;
      if (e.key === 'Enter') { e.preventDefault(); this.validateAnswer(); }
      else if (e.key === 'Backspace') { e.preventDefault(); this.keypadBackspace(); }
      else if (/^[0-9,./ ]$/.test(e.key)) { e.preventDefault(); this.keypadInsert(e.key === '.' ? ',' : e.key); }
    });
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
          this.showToast(`Coup de pelle dans le vide ! Il te reste ${q.attemptsLeft} essai(s).`);
          if (inp) { inp.value = ''; inp.focus(); }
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
      document.getElementById('btnValidateAnswer').style.display = 'none';
      const lbBox = document.getElementById('lifebuoyOfferBox');
      lbBox.style.display = 'block';
      lbBox.innerHTML = `
        <div style="font-size:1.06rem; font-weight:800; margin-bottom:6px;">🛟 Voie d'eau détectée ! Utiliser une Bouée de sauvetage ?</div>
        <p style="margin:0 0 12px; font-size:0.94rem;">
          Cette réponse est incorrecte. Tu possèdes <strong>${coinSvg(16)} ${stats.availableDoublons} Doublon(s) d'or</strong> : tu peux dépenser <strong>3 ${coinSvg(15)}</strong> pour annuler cette erreur, débloquer le coup de pouce et retenter ce palier !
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
    document.getElementById('btnValidateAnswer').style.display = 'inline-flex';

    const hintBox = document.getElementById('hintBox');
    hintBox.classList.add('visible');
    hintBox.innerHTML = `<strong>🛟 Bouée activée (−3 ${coinSvg(14)}) — Coup de pouce :</strong> ${q.hint || 'Vérifie ton calcul sur ton ardoise.'}`;

    if (q.inputType === 'choice' || q.inputType === 'symbol') {
      document.querySelectorAll('.choice-btn').forEach((btn, idx) => {
        if (idx === verdict?.chosenIdx) {
          btn.classList.remove('selected');
          btn.classList.add('wrong-highlight');
          btn.disabled = true;
        }
      });
      this._selectedChoice = null;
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
    document.getElementById('btnValidateAnswer').style.display = 'none';
    const nextBtn = document.getElementById('btnNextQuestion');
    nextBtn.style.display = 'inline-flex';
    nextBtn.textContent = (s.index + 1 < s.questions.length)
      ? (s.stageNum === 5 ? 'Passer à l’Acte II (Le Coffre) →' : 'Question suivante →')
      : 'Voir le bilan ★';

    if (!this.currentUser.failedSkills) this.currentUser.failedSkills = {};
    if (verdict.isCorrect) {
      AudioFX.success();
      if (this.currentUser.failedSkills[q.skillId] > 0) this.currentUser.failedSkills[q.skillId]--;
    } else {
      AudioFX.wrong();
      this.triggerShake();
      this.currentUser.failedSkills[q.skillId] = (this.currentUser.failedSkills[q.skillId] || 0) + 1;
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
      ? `<span class="ink-stamp">Cap validé ✓</span> Excellent cap ! Réponse enregistrée`
      : `<span class="ink-stamp">Cap à revoir 🧭</span> Lis attentivement le Journal de bord`;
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

    const prevIslandDone = this.getIslandProgress(s.islandId);

    if (!this.currentUser.islands[s.islandId]) {
      this.currentUser.islands[s.islandId] = { stages: {} };
    }
    const prev = this.currentUser.islands[s.islandId].stages[s.stageNum];
    this.currentUser.islands[s.islandId].stages[s.stageNum] = {
      validated: Boolean(prev?.validated || passed),
      bestScore: Math.max(prev?.bestScore || 0, s.score),
      total,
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

    this._lastFinishedStage = { islandId: s.islandId, stageNum: s.stageNum };
    this.session = null;
    this.saveUserLocal();
    this.enqueueSync();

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
    msg += `<p><strong>⏱ Temps réalisé :</strong> ${this.Timer.format(s.elapsedSec || 0)}`;
    if (fastEarned) {
      msg += ` &nbsp;·&nbsp; <span style="background:#FEF3C7; color:#92400E; padding:3px 10px; border-radius:999px; font-weight:800;">⚡ Badge Éclair obtenu !</span>`;
    }
    if (lighthouseJustLit) {
      msg += `<br>🗼 <strong>Phare de l'Île ${s.islandId} allumé (4/4) :</strong> +2 ${coinSvg(16)} Doublons d'or bonus !`;
    }
    if (s.stageNum === 5 && s.doublons > 0) {
      msg += `<br>${coinSvg(17)} <strong>Butin du Pirate :</strong> ${s.doublons}/4 Doublons d'or`;
    }
    msg += `</p>`;

    document.getElementById('summaryMessage').innerHTML = msg;
    this.switchView('viewSummary');
  },

  retryStage() {
    if (this._lastFinishedStage) {
      this.startStage(this._lastFinishedStage.islandId, this._lastFinishedStage.stageNum);
    }
  },

  backToIsland() {
    if (this._lastFinishedStage) this.openIsland(this._lastFinishedStage.islandId);
    else this.showMap();
  },

  exitStage() {
    this.Timer.stop();
    const id = this.session?.islandId;
    this.session = null;
    if (id) this.openIsland(id);
    else this.showMap();
  }
});
