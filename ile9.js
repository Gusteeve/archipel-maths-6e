/**
 * ============================================================================
 * ÎLE 9 — LES FRACTIONS (1/2) : PARTAGE, VOCABULAIRE ET REPÉRAGE
 * Programme 6ème (Cycle 3, 2025-2026) — Cours Yvan Monka (Maths & Tiques) &
 * Cahier Sésamath 6e. Standard V3 : Pioche stratifiée, Fiche Méthode,
 * Coups de pouce progressifs (2 niveaux), Ponton 4 (Choisir / Écrire / Réaliser)
 * et Énigme du Pirate en 2 actes (Lagon Corallien -> Cadenas 4 chiffres).
 * ============================================================================
 */
window.ISLANDS_DATA[9] = {
  voyageTitle: "Le Partage des Vivres et la Carte des Sondes",
  pirateTitle: "La Réserve de Barbe-Noire : Acte I, repère l'îlot de la bonne fraction sur la carte (3 coups de pelle) ; Acte II, compose le code à 4 chiffres (3 essais).",

  methodSheet: `
    <div style="line-height:1.7;">
      <h4 style="color:#0E7490; margin:0 0 8px;">1. Partage de l’unité et vocabulaire d’une fraction</h4>
      <p style="margin:0 0 10px;">Une fraction représente un partage en <strong>parts égales</strong>. Dans la fraction ${MathFmt.fracHtml(3, 4)} :</p>
      <ul style="margin:0 0 10px; padding-left:20px;">
        <li><strong>3</strong> est le <strong>numérateur</strong> (le nombre de parts prises, en haut).</li>
        <li><strong>4</strong> est le <strong>dénominateur</strong> (le nombre de parts égales dans <strong>une seule unité</strong>, en bas).</li>
        <li>Lecture usuelle : <span class="math-inline">/2</span> (demi), <span class="math-inline">/3</span> (tiers), <span class="math-inline">/4</span> (quart), <span class="math-inline">/5</span> (cinquième), etc.</li>
      </ul>

      <h4 style="color:#0E7490; margin:14px 0 8px;">2. Sens quotient et écritures décimales usuelles</h4>
      <p style="margin:0 0 10px;">La fraction ${MathFmt.fracHtml('a', 'b')} (avec <span class="math-inline">b ≠ 0</span>) est le <strong>quotient</strong> de <span class="math-inline">a</span> par <span class="math-inline">b</span> : c’est le nombre qui, multiplié par <span class="math-inline">b</span>, donne <span class="math-inline">a</span> (<span class="math-inline">${MathFmt.fracHtml('a', 'b')} × b = a</span>).<br>
      À connaître par cœur : <span class="math-inline">1/2 = 0,5</span> · <span class="math-inline">1/4 = 0,25</span> · <span class="math-inline">3/4 = 0,75</span> · <span class="math-inline">1/5 = 0,2</span> · <span class="math-inline">1/10 = 0,1</span>.<br>
      <em>Attention :</em> certaines fractions comme <span class="math-inline">1/3</span> ou <span class="math-inline">2/3</span> n’ont <strong>pas</strong> d’écriture décimale exacte.</p>

      <h4 style="color:#0E7490; margin:14px 0 8px;">3. Demi-droite graduée, comparaison à 1 et encadrement</h4>
      <ul style="margin:0; padding-left:20px;">
        <li>Pour placer ${MathFmt.fracHtml('a', 'b')}, on partage chaque unité (<span class="math-inline">[0 ; 1]</span>, <span class="math-inline">[1 ; 2]</span>…) en <strong>b parts égales</strong>, puis on reporte <strong>a graduations</strong> depuis 0.</li>
        <li>Si <span class="math-inline">numérateur &lt; dénominateur</span>, la fraction est <strong>inférieure à 1</strong> ; s’ils sont égaux, elle vaut <strong>1</strong> ; si <span class="math-inline">numérateur &gt; dénominateur</span>, elle est <strong>supérieure à 1</strong>.</li>
        <li><strong>Décomposition et encadrement :</strong> <span class="math-inline">11/4 = 8/4 + 3/4 = 2 + 3/4</span>, donc <span class="math-inline">2 &lt; 11/4 &lt; 3</span>.</li>
      </ul>
    </div>
  `,

  // Générateur interne de figure de partage (barre, disque ou plusieurs unités)
  _buildShareSvg(opts) {
    const type = opts.type || 'bar';
    const den = opts.den || 4;
    const num = opts.num || 1;
    const units = opts.units || 1;

    if (type === 'pie') {
      const cx = 150, cy = 95, r = 74;
      let svg = `<svg viewBox="0 0 300 190" width="100%" style="max-width:300px;" xmlns="http://www.w3.org/2000/svg">`;
      for (let i = 0; i < den; i++) {
        const a1 = -Math.PI / 2 + (i * 2 * Math.PI) / den;
        const a2 = -Math.PI / 2 + ((i + 1) * 2 * Math.PI) / den;
        const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
        const x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
        const largeArc = (a2 - a1) > Math.PI ? 1 : 0;
        const fill = i < num ? '#0284C7' : '#F8FAFC';
        svg += `<path d="M ${cx} ${cy} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${largeArc} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="${fill}" stroke="#132A3E" stroke-width="2.2"/>`;
      }
      svg += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#132A3E" stroke-width="2.6"/>`;
      svg += `</svg>`;
      return svg;
    }

    if (type === 'unequal') {
      // Piège Sésamath : rectangle coupé en parts visiblement inégales
      const w = 360, h = 105;
      const cuts = opts.cuts || [0, 0.16, 0.34, 0.62, 1];
      let svg = `<svg viewBox="0 0 ${w} ${h}" width="100%" style="max-width:${w}px;" xmlns="http://www.w3.org/2000/svg">`;
      const x0 = 24, y0 = 24, barW = 312, barH = 56;
      for (let i = 0; i < cuts.length - 1; i++) {
        const rx = x0 + cuts[i] * barW;
        const rw = (cuts[i + 1] - cuts[i]) * barW;
        const fill = i === 0 ? '#0284C7' : '#F8FAFC';
        svg += `<rect x="${rx.toFixed(1)}" y="${y0}" width="${rw.toFixed(1)}" height="${barH}" fill="${fill}" stroke="#132A3E" stroke-width="2.2"/>`;
      }
      svg += `</svg>`;
      return svg;
    }

    // Barre unique ou barres multiples (pour fractions > 1)
    const barW = units > 1 ? 156 : 360;
    const gap = 22;
    const totalW = units * barW + (units - 1) * gap + 40;
    const h = units > 1 ? 105 : 95;
    let svg = `<svg viewBox="0 0 ${totalW} ${h}" width="100%" style="max-width:${Math.min(560, totalW)}px;" xmlns="http://www.w3.org/2000/svg">`;
    let remaining = num;
    for (let u = 0; u < units; u++) {
      const x0 = 20 + u * (barW + gap);
      const y0 = 18;
      const barH = 48;
      const cellW = barW / den;
      for (let c = 0; c < den; c++) {
        const fill = remaining > 0 ? '#0284C7' : '#F8FAFC';
        if (remaining > 0) remaining--;
        svg += `<rect x="${(x0 + c * cellW).toFixed(1)}" y="${y0}" width="${cellW.toFixed(1)}" height="${barH}" fill="${fill}" stroke="#132A3E" stroke-width="2"/>`;
      }
      svg += `<rect x="${x0}" y="${y0}" width="${barW}" height="${barH}" fill="none" stroke="#132A3E" stroke-width="2.6"/>`;
      if (units > 1) {
        svg += `<text x="${x0 + barW / 2}" y="${y0 + barH + 20}" text-anchor="middle" font-family="Lexend, sans-serif" font-size="12" font-weight="700" fill="#475569">1 unité</text>`;
      }
    }
    svg += `</svg>`;
    return svg;
  },

  // Demi-droite graduée spécialisée fractions (lecture ou placement interactif)
  _buildFracLineSvg(opts) {
    const startInt = opts.startInt ?? 0;
    const endInt = opts.endInt ?? 3;
    const den = opts.den || 4;
    const width = 620, height = 118, padL = 42, padR = 46;
    const usableW = width - padL - padR;
    const totalInts = endInt - startInt;
    const totalTicks = totalInts * den;
    const tickPx = usableW / totalTicks;

    let svg = `<svg viewBox="0 0 ${width} ${height}" width="100%" style="max-width:620px;" xmlns="http://www.w3.org/2000/svg">`;
    svg += `<line x1="${padL - 10}" y1="64" x2="${width - 18}" y2="64" stroke="#132A3E" stroke-width="3"/>`;
    svg += `<polygon points="${width - 12},64 ${width - 24},57 ${width - 24},71" fill="#132A3E"/>`;

    for (let t = 0; t <= totalTicks; t++) {
      const x = padL + t * tickPx;
      const isMajor = t % den === 0;
      const numVal = startInt * den + t;
      svg += `<line x1="${x.toFixed(1)}" y1="${isMajor ? 48 : 54}" x2="${x.toFixed(1)}" y2="${isMajor ? 80 : 74}" stroke="${isMajor ? '#132A3E' : '#475569'}" stroke-width="${isMajor ? 2.6 : 1.6}"/>`;
      if (isMajor) {
        const intLbl = startInt + Math.round(t / den);
        svg += `<text x="${x.toFixed(1)}" y="102" text-anchor="middle" font-family="Lexend, sans-serif" font-size="15" font-weight="800" fill="#132A3E">${intLbl}</text>`;
      }
      if (opts.interactive) {
        svg += `<rect x="${(x - Math.min(11, tickPx / 2)).toFixed(1)}" y="34" width="${Math.min(22, tickPx).toFixed(1)}" height="52" fill="transparent" style="cursor:pointer"
          onclick="window.ISLANDS_DATA[9]._selectFracTick(${x.toFixed(1)}, '${numVal}/${den}')"/>`;
      }
    }

    (opts.points || []).forEach(pt => {
      const tPos = pt.num - startInt * den;
      const px = padL + tPos * tickPx;
      const col = pt.color || '#DC2626';
      svg += `<circle cx="${px.toFixed(1)}" cy="64" r="6.5" fill="${col}" stroke="#FFFFFF" stroke-width="2.2"/>`;
      svg += `<text x="${px.toFixed(1)}" y="34" text-anchor="middle" font-family="Lexend, sans-serif" font-size="16" font-weight="800" fill="${col}">${pt.label}</text>`;
    });

    if (opts.interactive) {
      svg += `<g id="i9FracMarker" transform="translate(-60, 64)">
        <circle cx="0" cy="0" r="7" fill="#DC2626" stroke="#FFFFFF" stroke-width="2.2"/>
        <polygon points="0,-10 -6,-22 6,-22" fill="#DC2626"/>
      </g>`;
    }

    svg += `</svg>`;
    return svg;
  },

  _selectFracTick(tx, fracStr) {
    const marker = document.getElementById('i9FracMarker');
    if (marker) marker.setAttribute('transform', `translate(${tx}, 64)`);
    App._interactiveVal = fracStr;
    const statusEl = document.getElementById('interactiveStatusDisplay');
    if (statusEl) {
      statusEl.textContent = '📍 Repère placé sur la demi-droite graduée ✓';
      statusEl.style.color = '#0E7490';
    }
    AudioFX.playTone(540, 0.05, 'sine');
  },

  generators: {
    // ========================================================================
    // PONTON 1 — AUTOMATISMES DIRECTS (Minuteur souple 08:00, sans coup de pouce)
    // ========================================================================

    vocabulaireFractionDirect() {
      const mode = MathFmt.randInt(0, 1);
      if (mode === 0) {
        const num = MathFmt.randInt(2, 13);
        let den = MathFmt.randInt(3, 12);
        while (den === num) den = MathFmt.randInt(3, 12);
        const askNum = MathFmt.randInt(0, 1) === 0;
        const ans = askNum ? String(num) : String(den);
        const word = askNum ? 'numérateur' : 'dénominateur';
        return {
          id: `I9_P1_VOC_${num}_${den}_${word}`,
          skillId: 'I9_VOCABULAIRE',
          skillLabel: 'Identifier le numérateur et le dénominateur d’une fraction',
          prompt: `Dans la fraction ${MathFmt.fracHtml(num, den)}, quel nombre est le <strong>${word}</strong> ?`,
          inputType: 'number',
          keypad: 'number',
          answer: ans,
          displayAnswer: ans,
          explanation: `Dans ${MathFmt.fracHtml(num, den)}, le <strong>numérateur</strong> est en haut (${num}) et le <strong>dénominateur</strong> est en bas (${den}).`
        };
      } else {
        const bank = [
          { num: 3, den: 4, txt: 'trois quarts', traps: ['quatre tiers', 'trois quatrièmes', 'trois demis'] },
          { num: 5, den: 3, txt: 'cinq tiers', traps: ['trois cinquièmes', 'cinq demis', 'cinq quarts'] },
          { num: 7, den: 2, txt: 'sept demis', traps: ['deux septièmes', 'sept tiers', 'sept quarts'] },
          { num: 2, den: 5, txt: 'deux cinquièmes', traps: ['cinq demis', 'deux quarts', 'cinq deuxièmes'] },
          { num: 4, den: 7, txt: 'quatre septièmes', traps: ['sept quarts', 'quatre sixièmes', 'sept quatrièmes'] }
        ];
        const item = MathFmt.pick(bank);
        return {
          id: `I9_P1_READ_${item.num}_${item.den}`,
          skillId: 'I9_VOCABULAIRE',
          skillLabel: 'Lire et écrire une fraction en toutes lettres',
          prompt: `Comment se lit la fraction ${MathFmt.fracHtml(item.num, item.den)} ?`,
          inputType: 'choice',
          choices: MathFmt.shuffle([item.txt, ...item.traps]),
          answer: item.txt,
          displayAnswer: item.txt,
          explanation: `On lit d’abord le numérateur (${item.num}), puis le dénominateur (${item.den}) : <strong>${item.txt}</strong>.`
        };
      }
    },

    lecturePartageDirect() {
      const type = MathFmt.pick(['bar', 'pie']);
      const den = type === 'pie' ? MathFmt.pick([4, 6, 8]) : MathFmt.pick([4, 5, 6, 7, 8]);
      const num = MathFmt.randInt(1, den - 1);
      const svg = window.ISLANDS_DATA[9]._buildShareSvg({ type, den, num });

      return {
        id: `I9_P1_PART_${type}_${num}_${den}`,
        skillId: 'I9_PARTAGE_UNITE',
        skillLabel: 'Lire une fraction sur une figure partagée en parts égales',
        prompt: `Quelle <strong>fraction</strong> de la figure ci-dessous est coloriée en bleu ?`,
        svgHtml: svg,
        inputType: 'fraction',
        keypad: 'fraction',
        answer: `${num}/${den}`,
        displayAnswer: `${num}/${den}`,
        explanation: `La figure est partagée en <strong>${den} parts égales</strong> (dénominateur) et <strong>${num} part${num > 1 ? 's sont coloriées' : ' est coloriée'}</strong> (numérateur) : ${MathFmt.fracHtml(num, den)} (<strong>${num}/${den}</strong>).`
      };
    },

    comparerAUnDirect() {
      const den = MathFmt.pick([3, 4, 5, 6, 7, 8, 9]);
      const mode = MathFmt.randInt(0, 2);
      const num = mode === 0 ? MathFmt.randInt(1, den - 1) : (mode === 1 ? den : MathFmt.randInt(den + 1, den + 6));
      const ans = mode === 0 ? 'Inférieure à 1' : (mode === 1 ? 'Égale à 1' : 'Supérieure à 1');
      const sign = mode === 0 ? '<' : (mode === 1 ? '=' : '>');

      return {
        id: `I9_P1_CMP1_${num}_${den}`,
        skillId: 'I9_COMPARER_UN',
        skillLabel: 'Comparer une fraction au nombre 1',
        prompt: `Compare la fraction ${MathFmt.fracHtml(num, den)} au nombre <strong>1</strong> :`,
        inputType: 'choice',
        choices: ['Inférieure à 1', 'Égale à 1', 'Supérieure à 1'],
        answer: ans,
        displayAnswer: `${ans} (${num}/${den} ${sign} 1)`,
        explanation: `Comme le numérateur <strong>${num}</strong> est ${mode === 0 ? 'inférieur' : (mode === 1 ? 'égal' : 'supérieur')} au dénominateur <strong>${den}</strong>, ${MathFmt.fracHtml(num, den)} est <strong>${ans.toLowerCase()}</strong>.`
      };
    },

    quotientDefinitionDirect() {
      const den = MathFmt.pick([3, 4, 5, 6, 7, 8, 9]);
      let num = MathFmt.randInt(2, 15);
      while (num % den === 0) num = MathFmt.randInt(2, 15);

      return {
        id: `I9_P1_QUOT_${num}_${den}`,
        skillId: 'I9_SENS_QUOTIENT',
        skillLabel: 'Utiliser la définition du quotient (a/b × b = a)',
        prompt: `Complète l’égalité suivante avec le nombre qui convient :<br><span class="math-inline">${MathFmt.fracHtml(num, den)} × ${den} = ?</span>`,
        inputType: 'number',
        keypad: 'number',
        answer: String(num),
        displayAnswer: String(num),
        explanation: `Par définition du quotient, ${MathFmt.fracHtml(num, den)} est le nombre qui, multiplié par <strong>${den}</strong>, donne <strong>${num}</strong>.`
      };
    },

    lectureAbscisseFracDirect() {
      const den = MathFmt.pick([2, 3, 4, 5]);
      const num = MathFmt.randInt(1, den * 3 - 1);
      const ptLbl = MathFmt.pick(['A', 'B', 'M', 'P']);
      const svg = window.ISLANDS_DATA[9]._buildFracLineSvg({
        startInt: 0,
        endInt: 3,
        den,
        points: [{ num, label: ptLbl }]
      });

      const accepted = [`${num}/${den}`];
      if (num % den === 0) accepted.push(String(num / den));

      return {
        id: `I9_P1_LINE_${num}_${den}`,
        skillId: 'I9_DEMI_DROITE',
        skillLabel: 'Lire l’abscisse fractionnaire d’un point sur une demi-droite graduée',
        prompt: `Quelle est l’abscisse (sous forme de fraction) du point <strong>${ptLbl}</strong> sur cette demi-droite graduée ?`,
        svgHtml: svg,
        inputType: 'fraction',
        keypad: 'fraction',
        answer: accepted,
        displayAnswer: `${num}/${den}`,
        explanation: `Chaque unité est partagée en <strong>${den} parts égales</strong> (dénominateur = ${den}). Le point ${ptLbl} est à la <strong>${num}<sup>e</sup> graduation</strong> après 0 : son abscisse est <strong>${num}/${den}</strong>.`
      };
    },

    fractionDecimaleUsuelleDirect() {
      const bank = [
        { num: 1, den: 2, dec: '0,5' },
        { num: 3, den: 2, dec: '1,5' },
        { num: 5, den: 2, dec: '2,5' },
        { num: 1, den: 4, dec: '0,25' },
        { num: 3, den: 4, dec: '0,75' },
        { num: 5, den: 4, dec: '1,25' },
        { num: 1, den: 5, dec: '0,2' },
        { num: 2, den: 5, dec: '0,4' },
        { num: 3, den: 5, dec: '0,6' },
        { num: 4, den: 5, dec: '0,8' }
      ];
      const item = MathFmt.pick(bank);

      return {
        id: `I9_P1_DEC_${item.num}_${item.den}`,
        skillId: 'I9_SENS_QUOTIENT',
        skillLabel: 'Connaître l’écriture décimale des fractions usuelles',
        prompt: `Quelle est l’<strong>écriture décimale</strong> exacte de la fraction ${MathFmt.fracHtml(item.num, item.den)} ?`,
        inputType: 'number',
        keypad: 'decimal',
        answer: item.dec,
        displayAnswer: item.dec,
        explanation: `<span class="math-inline">${item.num} ÷ ${item.den} = <strong>${item.dec}</strong></span>.`
      };
    },

    // ========================================================================
    // PONTON 2 — APPROFONDISSEMENT & PIÈGES (2 coups de pouce progressifs)
    // ========================================================================

    partagePiegeInegal() {
      const svg = window.ISLANDS_DATA[9]._buildShareSvg({
        type: 'unequal',
        cuts: [0, 0.15, 0.36, 0.68, 1]
      });
      const ans = 'Non, car les 4 parts n’ont pas la même aire';

      return {
        id: 'I9_P2_INEGAL_4',
        skillId: 'I9_PARTAGE_UNITE',
        skillLabel: 'Vérifier la condition d’égalité des parts (piège classique)',
        prompt: `Un élève affirme que la partie bleue représente ${MathFmt.fracHtml(1, 4)} du grand rectangle.<br>A-t-il raison ?`,
        svgHtml: svg,
        inputType: 'choice',
        choices: MathFmt.shuffle([
          ans,
          'Oui, car il y a 1 case coloriée sur 4 cases au total',
          'Non, cela représente 1/3 du rectangle',
          'Oui, car la partie bleue est à gauche'
        ]),
        answer: ans,
        displayAnswer: ans,
        hints: [
          'Compare la largeur de la case bleue avec celle des autres cases blanches.',
          'Une fraction exige toujours un partage en <strong>parts égales</strong> (même aire).'
        ],
        explanation: `Pour écrire ${MathFmt.fracHtml(1, 4)}, il faut partager l’unité en <strong>4 parts de même aire</strong>. Ici les 4 rectangles sont de tailles différentes : <strong>${ans}</strong>.`
      };
    },

    placerFractionInteractive() {
      const den = MathFmt.pick([3, 4, 5]);
      const num = MathFmt.randInt(den + 1, den * 3 - 1);
      const ent = Math.floor(num / den);
      const rem = num % den;
      const svg = window.ISLANDS_DATA[9]._buildFracLineSvg({
        startInt: 0,
        endInt: 3,
        den,
        interactive: true
      });

      return {
        id: `I9_P2_PLACE_${num}_${den}`,
        skillId: 'I9_DEMI_DROITE',
        skillLabel: 'Placer une fraction supérieure à 1 sur une demi-droite graduée',
        prompt: `Clique sur la graduation correspondant à la fraction ${MathFmt.fracHtml(num, den)} :`,
        svgHtml: svg,
        inputType: 'interactive',
        answer: `${num}/${den}`,
        displayAnswer: `${num}/${den}${rem ? ` (= ${ent} + ${rem}/${den})` : ` (= ${ent})`}`,
        hints: [
          `Vérifie d’abord en combien de parts égales est partagée chaque unité : il y a <strong>${den} graduations</strong> entre 0 et 1.`,
          `Compte <strong>${num} graduations</strong> à partir de 0 (ou pars de l’entier <strong>${ent}</strong>${rem ? ` et avance de <strong>${rem}</strong> graduation${rem > 1 ? 's' : ''}` : ''}).`
        ],
        explanation: `Chaque unité vaut ${MathFmt.fracHtml(den, den)}. En comptant <strong>${num} graduations</strong> depuis 0 (soit <span class="math-inline">${ent}${rem ? ` + ${rem}/${den}` : ''}</span>), on place exactement ${MathFmt.fracHtml(num, den)}.`
      };
    },

    decompositionEntierFraction() {
      const den = MathFmt.pick([3, 4, 5, 6]);
      const ent = MathFmt.randInt(2, 5);
      const rem = MathFmt.randInt(1, den - 1);
      const num = ent * den + rem;
      const ans = `${ent} + ${rem}/${den}`;
      const trap1 = `${ent - 1} + ${rem}/${den}`;
      const trap2 = `${ent} + ${den - rem}/${den}`;
      const trap3 = (rem === ent) ? `${ent} + ${rem}/${den + 1}` : `${rem} + ${ent}/${den}`;
      // Évite toute collision si den - rem === rem
      const finalTrap2 = (den - rem === rem) ? `${ent + 1} + ${rem}/${den}` : trap2;

      return {
        id: `I9_P2_DEC_${num}_${den}`,
        skillId: 'I9_ENCADRER_FRACTION',
        skillLabel: 'Décomposer une fraction en somme d’un entier et d’une fraction < 1',
        prompt: `Quelle écriture décompose correctement la fraction ${MathFmt.fracHtml(num, den)} comme somme d’un <strong>entier</strong> et d’une <strong>fraction inférieure à 1</strong> ?`,
        inputType: 'choice',
        choices: MathFmt.shuffle([ans, trap1, finalTrap2, trap3]),
        answer: ans,
        displayAnswer: ans,
        hints: [
          `Effectue la division euclidienne de <strong>${num}</strong> par <strong>${den}</strong> : combien de fois ${den} tient-il dans ${num} ?`,
          `<span class="math-inline">${num} = ${ent} × ${den} + ${rem}</span>, donc ${MathFmt.fracHtml(num, den)} contient <strong>${ent} unités</strong> et il reste ${MathFmt.fracHtml(rem, den)}.`
        ],
        explanation: `Comme <span class="math-inline">${num} = ${ent} × ${den} + ${rem}</span>, on obtient <span class="math-inline">${num}/${den} = <strong>${ans}</strong></span>.`,
        diagnose(raw) {
          if (raw === trap3) {
            return `Tu as inversé le quotient (${ent}) et le reste (${rem}) ! Dans ${num} ÷ ${den}, le quotient entier est <strong>${ent}</strong> et le reste est <strong>${rem}</strong>.`;
          }
          return null;
        }
      };
    },

    encadrerFractionEntiers() {
      const den = MathFmt.pick([3, 4, 5, 6, 7]);
      const ent = MathFmt.randInt(2, 6);
      const rem = MathFmt.randInt(1, den - 1);
      const num = ent * den + rem;
      const ans = `${ent} < ${num}/${den} < ${ent + 1}`;
      const trap1 = `${ent - 1} < ${num}/${den} < ${ent}`;
      const trap2 = `${ent + 1} < ${num}/${den} < ${ent + 2}`;
      const trap3 = `${num} < ${num}/${den} < ${num + 1}`;

      return {
        id: `I9_P2_ENC_${num}_${den}`,
        skillId: 'I9_ENCADRER_FRACTION',
        skillLabel: 'Encadrer une fraction entre deux entiers consécutifs',
        prompt: `Entre quels deux <strong>nombres entiers consécutifs</strong> la fraction ${MathFmt.fracHtml(num, den)} est-elle comprise ?`,
        inputType: 'choice',
        choices: MathFmt.shuffle([ans, trap1, trap2, trap3]),
        answer: ans,
        displayAnswer: ans,
        hints: [
          `Cherche les multiples de <strong>${den}</strong> qui encadrent le numérateur <strong>${num}</strong>.`,
          `<span class="math-inline">${ent} × ${den} = ${ent * den}</span> et <span class="math-inline">${ent + 1} × ${den} = ${(ent + 1) * den}</span> : la fraction est donc entre <strong>${ent}</strong> et <strong>${ent + 1}</strong>.`
        ],
        explanation: `<span class="math-inline">${ent * den}/${den} &lt; ${num}/${den} &lt; ${(ent + 1) * den}/${den}</span>, soit <span class="math-inline"><strong>${ans}</strong></span>.`,
        diagnose(raw) {
          if (raw === trap3) {
            return `Attention : ${num} est le numérateur, pas la valeur de la fraction ! Il faut diviser ${num} par ${den}.`;
          }
          return null;
        }
      };
    },

    fractionSuperieureUnPartage() {
      const den = MathFmt.pick([3, 4, 5]);
      const units = 2;
      const num = MathFmt.randInt(den + 1, den * 2 - 1);
      const svg = window.ISLANDS_DATA[9]._buildShareSvg({ type: 'bar', den, num, units });
      const wrongDen = den * units;

      return {
        id: `I9_P2_SUP1_${num}_${den}`,
        skillId: 'I9_PARTAGE_UNITE',
        skillLabel: 'Lire une fraction supérieure à 1 sur plusieurs unités',
        prompt: `Chaque barre ci-dessous représente <strong>1 unité</strong>.<br>Quelle <strong>fraction d’une unité</strong> correspond à l’ensemble des cases coloriées en bleu ?`,
        svgHtml: svg,
        inputType: 'fraction',
        keypad: 'fraction',
        answer: `${num}/${den}`,
        displayAnswer: `${num}/${den}`,
        hints: [
          `Attention au dénominateur : compte le nombre de parts égales dans <strong>une seule barre</strong> (1 unité), pas dans les deux barres réunies !`,
          `Une unité est partagée en <strong>${den} parts égales</strong>, et il y a <strong>${num} parts coloriées</strong> au total : écris <span class="math-inline">${num}/${den}</span>.`
        ],
        explanation: `Chaque unité est divisée en <strong>${den} parts</strong> (dénominateur = ${den}) et <strong>${num} parts</strong> sont coloriées : la fraction est <strong>${num}/${den}</strong> (soit <span class="math-inline">1 + ${num - den}/${den}</span>).`,
        diagnose(raw) {
          if (MathFmt.normalize(raw) === MathFmt.normalize(`${num}/${wrongDen}`)) {
            return `Piège classique ! Tu as compté les ${wrongDen} cases des 2 barres réunies, alors que le dénominateur est toujours le nombre de parts dans <strong>une seule unité</strong> (${den}) : la réponse est <strong>${num}/${den}</strong>.`;
          }
          return null;
        }
      };
    },

    abscisseDemidroiteDecalee() {
      const den = MathFmt.pick([3, 4, 5]);
      const startInt = MathFmt.randInt(2, 4);
      const offset = MathFmt.randInt(1, den * 2 - 1);
      const num = startInt * den + offset;
      const ptLbl = MathFmt.pick(['K', 'M', 'R', 'T']);
      const svg = window.ISLANDS_DATA[9]._buildFracLineSvg({
        startInt,
        endInt: startInt + 2,
        den,
        points: [{ num, label: ptLbl }]
      });
      const accepted = [`${num}/${den}`];
      if (num % den === 0) accepted.push(String(num / den));

      return {
        id: `I9_P2_SHIFT_${startInt}_${offset}_${den}`,
        skillId: 'I9_DEMI_DROITE',
        skillLabel: 'Lire une abscisse sur une demi-droite ne commençant pas à 0',
        prompt: `Attention : cette demi-droite graduée commence à <strong>${startInt}</strong> (et non à 0) !<br>Quelle est l’abscisse (sous forme d’une seule fraction) du point <strong>${ptLbl}</strong> ?`,
        svgHtml: svg,
        inputType: 'fraction',
        keypad: 'fraction',
        answer: accepted,
        displayAnswer: `${num}/${den}`,
        hints: [
          `Commence par écrire l’entier de départ <strong>${startInt}</strong> en ${den === 3 ? 'tiers' : (den === 4 ? 'quarts' : 'cinquièmes')} : <span class="math-inline">${startInt} = ${startInt * den}/${den}</span>.`,
          `Ajoute ensuite les <strong>${offset}</strong> graduation${offset > 1 ? 's' : ''} comptée${offset > 1 ? 's' : ''} après ${startInt} : <span class="math-inline">${startInt * den}/${den} + ${offset}/${den} = <strong>${num}/${den}</strong></span>.`
        ],
        explanation: `<span class="math-inline">${startInt} = ${startInt * den}/${den}</span>. En avançant de ${offset} graduation${offset > 1 ? 's' : ''}, on obtient <span class="math-inline"><strong>${num}/${den}</strong></span>.`,
        diagnose(raw) {
          if (MathFmt.normalize(raw) === MathFmt.normalize(`${offset}/${den}`)) {
            return `Tu as compté depuis le bord gauche comme s’il s’agissait de 0 ! Le repère de départ est <strong>${startInt} = ${startInt * den}/${den}</strong>, donc il faut ajouter ${offset}/${den} à ${startInt * den}/${den}.`;
          }
          return null;
        }
      };
    },

    proportionCollectionPiege() {
      const a = MathFmt.randInt(3, 7);
      const b = MathFmt.randInt(4, 9);
      const total = a + b;
      const items = MathFmt.pick([
        { obj: 'voiles', c1: 'blanches', c2: 'bleues' },
        { obj: 'tonneaux', c1: 'd’eau douce', c2: 'de biscuits' },
        { obj: 'pavillons', c1: 'rouges', c2: 'dorés' }
      ]);

      return {
        id: `I9_P2_PROP_${a}_${b}`,
        skillId: 'I9_PARTAGE_UNITE',
        skillLabel: 'Exprimer une proportion dans une collection (piège du dénominateur)',
        prompt: `Dans la cale du navire, on compte <strong>${a} ${items.obj} ${items.c1}</strong> et <strong>${b} ${items.obj} ${items.c2}</strong>.<br>Quelle <strong>fraction de l’ensemble</strong> des ${items.obj} représentent les ${items.obj} ${items.c1} ?`,
        inputType: 'fraction',
        keypad: 'fraction',
        answer: `${a}/${total}`,
        displayAnswer: `${a}/${total}`,
        hints: [
          `Le dénominateur doit correspondre au <strong>nombre total</strong> de ${items.obj} dans la cale.`,
          `Calcule d’abord le total : <span class="math-inline">${a} + ${b} = <strong>${total}</strong></span>, puis écris la fraction <span class="math-inline">${a}/${total}</span>.`
        ],
        explanation: `Il y a <span class="math-inline">${a} + ${b} = ${total}</span> ${items.obj} au total, dont ${a} ${items.c1} : la proportion est <strong>${a}/${total}</strong>.`,
        diagnose(raw) {
          if (MathFmt.normalize(raw) === MathFmt.normalize(`${a}/${b}`)) {
            return `Piège classique ! ${b} n’est que le nombre de ${items.obj} ${items.c2}. Le dénominateur doit être le <strong>total</strong> : <span class="math-inline">${a} + ${b} = ${total}</span> → <strong>${a}/${total}</strong>.`;
          }
          return null;
        }
      };
    },

    quotientDecimalOuNon() {
      const bank = [
        { num: 7, den: 4, ans: '1,75', expl: '7 ÷ 4 = 1,75 (écriture décimale exacte).' },
        { num: 9, den: 4, ans: '2,25', expl: '9 ÷ 4 = 2,25 (écriture décimale exacte).' },
        { num: 11, den: 4, ans: '2,75', expl: '11 ÷ 4 = 2,75 (écriture décimale exacte).' },
        { num: 7, den: 2, ans: '3,5', expl: '7 ÷ 2 = 3,5 (écriture décimale exacte).' },
        { num: 9, den: 2, ans: '4,5', expl: '9 ÷ 2 = 4,5 (écriture décimale exacte).' },
        { num: 6, den: 5, ans: '1,2', expl: '6 ÷ 5 = 1,2 (écriture décimale exacte).' },
        { num: 7, den: 5, ans: '1,4', expl: '7 ÷ 5 = 1,4 (écriture décimale exacte).' }
      ];
      const item = MathFmt.pick(bank);
      return {
        id: `I9_P2_QDEC_${item.num}_${item.den}`,
        skillId: 'I9_SENS_QUOTIENT',
        skillLabel: 'Calculer l’écriture décimale d’une fraction supérieure à 1',
        prompt: `Détermine l’<strong>écriture décimale exacte</strong> du quotient ${MathFmt.fracHtml(item.num, item.den)} :`,
        inputType: 'number',
        keypad: 'decimal',
        answer: item.ans,
        displayAnswer: item.ans,
        hints: [
          `Décompose ${MathFmt.fracHtml(item.num, item.den)} en entier + fraction inférieure à 1, ou pose la division décimale <span class="math-inline">${item.num} ÷ ${item.den}</span>.`,
          `Rappel : <span class="math-inline">1/4 = 0,25</span>, <span class="math-inline">3/4 = 0,75</span>, <span class="math-inline">1/2 = 0,5</span>, <span class="math-inline">1/5 = 0,2</span>.`
        ],
        explanation: `<span class="math-inline">${item.expl}</span>`
      };
    }
  },

  generateStage1() {
    const g = this.generators;
    return [
      g.vocabulaireFractionDirect.bind(g),
      g.lecturePartageDirect.bind(g),
      g.comparerAUnDirect.bind(g),
      g.quotientDefinitionDirect.bind(g),
      g.lectureAbscisseFracDirect.bind(g),
      g.fractionDecimaleUsuelleDirect.bind(g)
    ];
  },

  generateStage2() {
    const g = this.generators;
    return [
      g.partagePiegeInegal.bind(g),
      g.placerFractionInteractive.bind(g),
      g.decompositionEntierFraction.bind(g),
      g.encadrerFractionEntiers.bind(g),
      g.fractionSuperieureUnPartage.bind(g),
      g.abscisseDemidroiteDecalee.bind(g),
      g.proportionCollectionPiege.bind(g),
      g.quotientDecimalOuNon.bind(g)
    ];
  },

  generateSpiralPool(count) {
    const g = this.generators;
    const fns = [
      g.lecturePartageDirect, g.comparerAUnDirect, g.lectureAbscisseFracDirect,
      g.fractionDecimaleUsuelleDirect, g.decompositionEntierFraction,
      g.encadrerFractionEntiers, g.proportionCollectionPiege
    ];
    return App.buildStratifiedDeck(fns.map(fn => fn.bind(g)), count);
  },

  // ==========================================================================
  // PONTON 4 — LE VOYAGE : LE PARTAGE DES VIVRES ET LA CARTE DES SONDES
  // (Carte graduée unique + Choisir / Écrire / Réaliser le calcul)
  // ==========================================================================
  generateStage4() {
    const den = 4;
    const shipNum = MathFmt.pick([5, 7, 9, 11]); // quarts parcourus (entre 1 et 3)
    const shipEnt = Math.floor(shipNum / den);
    const shipRem = shipNum % den;
    const shipDec = MathFmt.formatDec(shipNum / den);
    const totalQuarts = 12; // 3 étapes = 12/4
    const remQuarts = totalQuarts - shipNum;

    const crewCount = MathFmt.pick([16, 20, 24]);
    const biscuitPacks = MathFmt.randInt(5, 8);
    const waterLiters = MathFmt.pick([28, 32, 36]);
    const extraLiters = MathFmt.randInt(6, 12);
    const totalRations = biscuitPacks * crewCount + waterLiters + extraLiters;

    // Données parasites du journal de bord
    const windKnots = MathFmt.randInt(14, 22);
    const waterTemp = MathFmt.randInt(19, 25);

    const routeSvg = window.ISLANDS_DATA[9]._buildFracLineSvg({
      startInt: 0,
      endInt: 3,
      den,
      points: [{ num: shipNum, label: '⛵ Navire', color: '#0E7490' }]
    });

    const logCard = `
      <div style="background:#FFFBEB; border:2px solid #D97706; border-radius:12px; padding:12px 14px; margin-bottom:12px; font-size:0.92rem; line-height:1.55;">
        <strong>📜 Carnet de ravitaillement (Vent : ${windKnots} nœuds · Mer : ${waterTemp} °C) :</strong><br>
        • La traversée complète mesure <strong>3 étapes</strong> (graduées en <strong>quarts</strong> ci-dessous).<br>
        • Équipage : <strong>${crewCount} marins</strong> · Biscuits : <strong>${biscuitPacks} caisses</strong> de ${crewCount} rations · Eau : <strong>${waterLiters} L</strong> en cale + <strong>${extraLiters} L</strong> de réserve.
      </div>
    `;

    const rightChoiceP2 = `${shipEnt} + ${shipRem}/4`;
    const trapP2a = `${shipEnt + 1} + ${shipRem}/4`;
    const trapP2b = (shipRem === shipEnt) ? `${shipEnt + 2} + ${shipRem}/4` : `${shipRem} + ${shipEnt}/4`;
    const trapP2c = `${shipEnt} + ${4 - shipRem}/4`;
    const safeTrapP2c = (4 - shipRem === shipRem) ? `${shipEnt - 1} + ${shipRem}/4` : trapP2c;

    return [
      // PALIER 1 : Lecture d'abscisse fractionnaire sur la carte des sondes
      {
        id: `I9_VOY_1_${shipNum}`,
        skillId: 'I9_DEMI_DROITE',
        skillLabel: 'Palier 1/5 — Lire la position fractionnaire du navire',
        storyContext: '⛵ <strong>Le Voyage — Partage des Vivres (Palier 1/5) :</strong> Le capitaine pointe la position du navire sur la route graduée.',
        prompt: `${logCard}Quelle <strong>fraction</strong> correspond à la position actuelle du <strong>⛵ Navire</strong> sur la demi-droite graduée ?`,
        svgHtml: routeSvg,
        inputType: 'fraction',
        keypad: 'fraction',
        answer: `${shipNum}/4`,
        displayAnswer: `${shipNum}/4`,
        hints: [
          'Compte en combien de parts égales est partagée chaque étape entre 0 et 1 : il y a 4 parts (des quarts).',
          `Compte le nombre total de graduations depuis 0 jusqu’au navire : tu trouves <strong>${shipNum}/4</strong>.`
        ],
        explanation: `Chaque unité est découpée en 4 quarts et le navire se trouve sur la ${shipNum}<sup>e</sup> graduation : <strong>${shipNum}/4</strong>.`
      },

      // PALIER 2 : Modalité A — CHOISIR LA BONNE DÉCOMPOSITION
      {
        id: `I9_VOY_2_${shipNum}`,
        skillId: 'I9_ENCADRER_FRACTION',
        skillLabel: 'Palier 2/5 — Décomposer la distance parcourue',
        storyContext: '🧭 <strong>Partage des Vivres (Palier 2/5) :</strong> Exprime cette fraction en étapes entières plus une fraction d’étape.',
        prompt: `Parmi ces quatre écritures, choisis celle qui est égale à ${MathFmt.fracHtml(shipNum, 4)} :`,
        svgHtml: routeSvg,
        inputType: 'choice',
        choices: MathFmt.shuffle([rightChoiceP2, trapP2a, trapP2b, safeTrapP2c]),
        answer: rightChoiceP2,
        displayAnswer: rightChoiceP2,
        hints: [
          `Regarde sur la demi-droite : le navire vient de dépasser l’entier <strong>${shipEnt}</strong>.`,
          `Il a parcouru <strong>${shipEnt} étape${shipEnt > 1 ? 's' : ''} entière${shipEnt > 1 ? 's' : ''}</strong> et <strong>${shipRem} quart${shipRem > 1 ? 's' : ''}</strong> : <span class="math-inline">${rightChoiceP2}</span>.`
        ],
        explanation: `<span class="math-inline">${shipNum}/4 = ${shipEnt * 4}/4 + ${shipRem}/4 = <strong>${rightChoiceP2}</strong></span>.`
      },

      // PALIER 3 : Modalité C — CONVERTIR EN ÉCRITURE DÉCIMALE
      {
        id: `I9_VOY_3_${shipNum}`,
        skillId: 'I9_SENS_QUOTIENT',
        skillLabel: 'Palier 3/5 — Écrire la distance parcourue sous forme décimale',
        storyContext: '📏 <strong>Partage des Vivres (Palier 3/5) :</strong> Le journal de bord numérique demande la distance en écriture décimale.',
        prompt: `Donne l’<strong>écriture décimale exacte</strong> de <span class="math-inline">${rightChoiceP2}</span> (soit ${MathFmt.fracHtml(shipNum, 4)}) :`,
        svgHtml: routeSvg,
        inputType: 'number',
        keypad: 'decimal',
        answer: shipDec,
        displayAnswer: shipDec,
        hints: [
          `Rappelle-toi que <span class="math-inline">1/4 = 0,25</span> et <span class="math-inline">3/4 = 0,75</span>.`,
          `<span class="math-inline">${shipEnt} + ${MathFmt.formatDec(shipRem / 4)} = <strong>${shipDec}</strong></span>.`
        ],
        explanation: `<span class="math-inline">${shipNum}/4 = ${shipEnt} + ${shipRem}/4 = <strong>${shipDec}</strong></span> (il reste encore ${MathFmt.fracHtml(remQuarts, 4)} avant l’étape 3).`
      },

      // PALIER 4 : Modalité B — ÉCRIRE LE CALCUL À FAIRE (tri des données parasites)
      {
        id: `I9_VOY_4_${biscuitPacks}_${crewCount}_${waterLiters}`,
        skillId: 'I9_SENS_QUOTIENT',
        skillLabel: 'Palier 4/5 — Écrire le calcul du stock total de vivres',
        storyContext: '📦 <strong>Partage des Vivres (Palier 4/5) :</strong> Avant la dernière étape, le quartier-maître fait l’inventaire du stock total (rations de biscuits + litres d’eau).',
        prompt: `${logCard}<strong>Écris le calcul à faire</strong> (avec les signes opératoires, sans le calculer) pour obtenir le total : <em>${biscuitPacks} caisses de ${crewCount} rations + ${waterLiters} L en cale + ${extraLiters} L de réserve</em> (ignore le vent et la température) :`,
        inputType: 'expression',
        keypad: 'expression',
        mustContain: [String(biscuitPacks), String(crewCount), String(waterLiters), String(extraLiters)],
        answer: `${biscuitPacks} × ${crewCount} + ${waterLiters} + ${extraLiters}`,
        displayAnswer: `${biscuitPacks} × ${crewCount} + ${waterLiters} + ${extraLiters}`,
        hints: [
          `Les ${biscuitPacks} caisses de ${crewCount} rations correspondent au produit <span class="math-inline">${biscuitPacks} × ${crewCount}</span>.`,
          `Ajoute ensuite les deux réserves d’eau : <span class="math-inline">${biscuitPacks} × ${crewCount} + ${waterLiters} + ${extraLiters}</span>.`
        ],
        explanation: `L’expression complète est <span class="math-inline"><strong>${biscuitPacks} × ${crewCount} + ${waterLiters} + ${extraLiters}</strong></span>.`
      },

      // PALIER 5 : Modalité C — RÉALISER LE CALCUL FINAL
      {
        id: `I9_VOY_5_${totalRations}`,
        skillId: 'I9_SENS_QUOTIENT',
        skillLabel: 'Palier 5/5 — Réaliser le calcul final d’inventaire',
        storyContext: '🏆 <strong>Partage des Vivres (Palier 5/5) :</strong> Calcule maintenant le résultat de l’expression affichée.',
        prompt: `Réalise le calcul affiché en respectant la priorité de la multiplication :<br><span class="math-inline">${biscuitPacks} × ${crewCount} + ${waterLiters} + ${extraLiters} = ?</span>`,
        inputType: 'number',
        keypad: 'number',
        answer: String(totalRations),
        displayAnswer: String(totalRations),
        hints: [
          `Effectue d’abord la multiplication : <span class="math-inline">${biscuitPacks} × ${crewCount} = ${biscuitPacks * crewCount}</span>.`,
          `Ajoute ensuite <span class="math-inline">${waterLiters} + ${extraLiters} = ${waterLiters + extraLiters}</span> pour obtenir <strong>${totalRations}</strong>.`
        ],
        explanation: `<span class="math-inline">${biscuitPacks} × ${crewCount} + ${waterLiters} + ${extraLiters} = ${biscuitPacks * crewCount} + ${waterLiters + extraLiters} = <strong>${totalRations}</strong></span>.`
      }
    ];
  },

  // ==========================================================================
  // ÉPREUVE 5 (BONUS) — L'ÉNIGME DU PIRATE EN 2 ACTES (Lagon Corallien -> Cadenas)
  // ==========================================================================
  generateStage5() {
    const den = 4;
    const ent = MathFmt.pick([2, 3]);
    const rem = MathFmt.pick([1, 3]);
    const num = ent * den + rem; // 9, 11, 13 ou 15
    const targetLabel = `${num}/${den}`;
    const decStr = MathFmt.formatDec(num / den); // ex. 2,75 ou 3,25
    const hundredVal = Math.round((num / den) * 100); // 225, 275, 325 ou 375 (3 chiffres)
    const code = `${hundredVal}${den}`; // 4 chiffres exacts (ex. 2754)

    const otherRem = rem === 1 ? 3 : 1;
    const traps = [
      { lbl: `${ent * den + otherRem}/${den}`, diag: `Cette fraction vaut ${ent} + ${otherRem}/${den} (= ${MathFmt.formatDec((ent * den + otherRem) / den)}), pas ${decStr} !` },
      { lbl: `${(ent - 1) * den + rem}/${den}`, diag: `Cette fraction est comprise entre ${ent - 1} et ${ent}, pas entre ${ent} et ${ent + 1} !` },
      { lbl: `${(ent + 1) * den + rem}/${den}`, diag: `Cette fraction est supérieure à ${ent + 1} !` },
      { lbl: `${ent * den}/${den}`, diag: `Cette fraction vaut exactement l’entier ${ent} (elle n’est pas strictement supérieure à ${ent}).` },
      { lbl: `${(ent + 1) * den}/${den}`, diag: `Cette fraction vaut exactement l’entier ${ent + 1}.` },
      { lbl: `${num}/3`, diag: `Regarde le dénominateur : ici c’est des tiers (/3), pas des quarts (/4) !` },
      { lbl: `${num}/5`, diag: `Regarde le dénominateur : ici c’est des cinquièmes (/5), pas des quarts (/4) !` },
      { lbl: `${den}/${num}`, diag: `Attention : tu as inversé le numérateur et le dénominateur ! Cette fraction est inférieure à 1.` },
      { lbl: `${ent * 3 + 1}/3`, diag: `Cette fraction a pour dénominateur 3, alors qu’on cherche des quarts (/4).` },
      { lbl: `${ent * 5 + 2}/5`, diag: `Cette fraction a pour dénominateur 5, alors qu’on cherche des quarts (/4).` },
      { lbl: `${ent * 2 + 1}/2`, diag: `Cette fraction vaut ${ent},5 (des demis), pas ${decStr} !` }
    ];

    const coords = [
      [85, 78],  [215, 72],  [355, 80],  [495, 74],
      [115, 168], [255, 162], [395, 170], [520, 165],
      [90, 260], [225, 256], [365, 262], [500, 255]
    ];

    const allItems = MathFmt.shuffle([
      { lbl: targetLabel, diag: null },
      ...traps.slice(0, 11)
    ]);

    const trapDiagMap = {};
    const targets = allItems.map((it, idx) => {
      if (it.diag) trapDiagMap[it.lbl] = it.diag;
      return {
        id: it.lbl,
        label: it.lbl,
        display: `Îlot ${it.lbl}`,
        x: coords[idx][0],
        y: coords[idx][1]
      };
    });

    const mapSvg = SVGTools.treasureMap({
      theme: 1,
      width: 600,
      height: 340,
      targets
    });

    return [
      // ACTE I : Repérer l'îlot de la bonne fraction (3 coups de pelle)
      {
        id: `I9_PIR_ACT1_${num}_${den}`,
        skillId: 'I9_ENCADRER_FRACTION',
        skillLabel: 'Énigme du Pirate · Acte I : Triangulation fractionnaire sur la carte',
        storyContext: '🏴‍☠️ <strong>La Réserve de Barbe-Noire — Acte I : La Carte (3 coups de pelle) :</strong> Douze îlots portent une fraction. Croise les 3 indices sur ton <strong>ardoise</strong> avant de creuser !',
        prompt: `Clique sur l’unique îlot dont la fraction <strong>F</strong> vérifie ces 3 indices :<br>
          <strong>• Indice 1 :</strong> Elle est strictement comprise entre <strong>${ent}</strong> et <strong>${ent + 1}</strong> (<span class="math-inline">${ent} &lt; F &lt; ${ent + 1}</span>).<br>
          <strong>• Indice 2 :</strong> Son <strong>dénominateur</strong> est égal à <strong>4</strong> (des quarts).<br>
          <strong>• Indice 3 :</strong> Son écriture décimale exacte vaut <span class="math-inline"><strong>${decStr}</strong></span>.`,
        svgHtml: mapSvg,
        inputType: 'interactive',
        answer: targetLabel,
        displayAnswer: `Îlot ${targetLabel}`,
        diagnoseTarget(clickedId) {
          return trapDiagMap[clickedId] || null;
        },
        hint: `Écris d’abord ${ent} en quarts (${ent * 4}/4), puis ajoute ${rem}/4 pour obtenir ${decStr}.`,
        progressiveHints: [
          `Comme <span class="math-inline">${rem}/4 = ${MathFmt.formatDec(rem / 4)}</span>, on cherche <span class="math-inline">${ent} + ${rem}/4</span>.`,
          `<span class="math-inline">${ent} + ${rem}/4 = ${ent * 4}/4 + ${rem}/4 = <strong>${targetLabel}</strong></span>. Clique sur l’îlot <strong>${targetLabel}</strong> !`
        ],
        explanation: `• <span class="math-inline">${ent} = ${ent * 4}/4</span> et <span class="math-inline">${MathFmt.formatDec(rem / 4)} = ${rem}/4</span>.<br>
          • Donc <span class="math-inline">F = ${ent * 4}/4 + ${rem}/4 = <strong>${targetLabel}</strong></span> !`
      },

      // ACTE II : Cadenas à 4 chiffres (3 essais)
      {
        id: `I9_PIR_ACT2_${code}`,
        skillId: 'I9_SENS_QUOTIENT',
        skillLabel: 'Énigme du Pirate · Acte II : Déverrouiller le cadenas à 4 chiffres',
        storyContext: `💰 <strong>La Réserve de Barbe-Noire — Acte II : Le Cadenas (3 essais) :</strong> Tu as déterré le coffre sur l’îlot <strong>${targetLabel}</strong> !`,
        prompt: `Utilise la fraction <strong>${targetLabel}</strong> (égale à <strong>${decStr}</strong>) pour composer le <strong>code à 4 chiffres</strong> du cadenas en accolant :<br>
          <strong>1.</strong> Le résultat de <span class="math-inline">${decStr} × 100</span> (3 chiffres) ;<br>
          <strong>2.</strong> Suivi du <strong>dénominateur</strong> de la fraction ${MathFmt.fracHtml(num, den)} (1 chiffre).`,
        inputType: 'number',
        keypad: 'number',
        answer: code,
        displayAnswer: `${code} (${decStr} × 100 = ${hundredVal} et dénominateur = ${den})`,
        hint: `Multiplier ${decStr} par 100 décale les chiffres de 2 rangs vers la gauche.`,
        progressiveHints: [
          `Calcule d’abord <span class="math-inline">${decStr} × 100 = <strong>${hundredVal}</strong></span>.`,
          `Le dénominateur de ${targetLabel} est <strong>${den}</strong>. Accole <strong>${hundredVal}</strong> et <strong>${den}</strong> pour ouvrir le coffre !`
        ],
        explanation: `• <span class="math-inline">${decStr} × 100 = <strong>${hundredVal}</strong></span>.<br>
          • Dénominateur de ${MathFmt.fracHtml(num, den)} : <strong>${den}</strong>.<br>
          En accolant les deux nombres, le code secret est <strong>${code}</strong> !`
      }
    ];
  }
};
