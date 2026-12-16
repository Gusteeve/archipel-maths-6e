/**
 * ============================================================================
 * ÎLE 12 — PÉRIMÈTRES DE POLYGONES ET DU CERCLE
 * Programme 6ème (Cycle 3, 2025-2026) — Cours Yvan Monka (Maths & Tiques) &
 * Cahier Sésamath 6e. Standard V3 : Pioche stratifiée, Fiche Méthode,
 * Coups de pouce progressifs (2 niveaux), Ponton 4 (Choisir / Écrire / Réaliser)
 * et Énigme du Pirate en 2 actes (Bancs de Sable -> Cadenas 4 chiffres).
 * ============================================================================
 */
window.ISLANDS_DATA[12] = {
  voyageTitle: "La Clôture du Fortin et la Grande Roue du Gouvernail",
  pirateTitle: "Le Cercle du Gouvernail : Acte I, repère l'îlot au plus grand périmètre sur la carte (3 coups de pelle) ; Acte II, ouvre le cadenas à 4 chiffres (3 essais).",

  methodSheet: `
    <div style="line-height:1.7;">
      <h4 style="color:#0E7490; margin:0 0 8px;">1. Définition et unités de périmètre</h4>
      <p style="margin:0 0 10px;">Le <strong>périmètre</strong> d'une figure est la <strong>longueur totale de son contour</strong>.<br>
      ⚠️ Avant d'additionner des longueurs, il faut toujours les convertir dans la <strong>même unité</strong> (<span class="math-inline">1 m = 10 dm = 100 cm</span> ; <span class="math-inline">1 km = 1 000 m</span>).</p>

      <h4 style="color:#0E7490; margin:14px 0 8px;">2. Périmètres des polygones usuels</h4>
      <ul style="margin:0 0 10px; padding-left:20px;">
        <li><strong>Polygone quelconque :</strong> somme des longueurs de tous ses côtés.</li>
        <li><strong>Carré de côté c :</strong> <span class="math-inline">P = 4 × c</span>.</li>
        <li><strong>Losange de côté c :</strong> <span class="math-inline">P = 4 × c</span>.</li>
        <li><strong>Rectangle de longueur L et largeur l :</strong> <span class="math-inline">P = 2 × (L + l) = 2 × L + 2 × l</span>.</li>
        <li><strong>Triangle équilatéral de côté c :</strong> <span class="math-inline">P = 3 × c</span>.</li>
      </ul>

      <h4 style="color:#0E7490; margin:14px 0 8px;">3. Longueur (périmètre) d'un cercle</h4>
      <p style="margin:0;">La longueur d'un cercle est proportionnelle à son diamètre <span class="math-inline">D</span> (avec <span class="math-inline">D = 2 × R</span>) :<br>
      <span class="math-inline"><strong>P = π × D = 2 × π × R</strong></span>, avec la valeur approchée <span class="math-inline"><strong>π ≈ 3,14</strong></span>.<br>
      <em>Exemple :</em> Pour un cercle de diamètre <span class="math-inline">10 cm</span> : <span class="math-inline">P ≈ 3,14 × 10 = 31,4 cm</span>.</p>
    </div>
  `,

  _buildRectSvg(L, l, unit = 'cm') {
    return `<svg viewBox="0 0 360 175" width="100%" style="max-width:360px;" xmlns="http://www.w3.org/2000/svg">
      <rect x="70" y="42" width="220" height="96" fill="rgba(14,116,144,0.10)" stroke="#132A3E" stroke-width="2.6"/>
      <rect x="70" y="42" width="12" height="12" fill="rgba(22,163,74,0.22)" stroke="#16A34A" stroke-width="1.6"/>
      <rect x="278" y="42" width="12" height="12" fill="rgba(22,163,74,0.22)" stroke="#16A34A" stroke-width="1.6"/>
      <rect x="70" y="126" width="12" height="12" fill="rgba(22,163,74,0.22)" stroke="#16A34A" stroke-width="1.6"/>
      <rect x="278" y="126" width="12" height="12" fill="rgba(22,163,74,0.22)" stroke="#16A34A" stroke-width="1.6"/>
      <text x="180" y="30" text-anchor="middle" font-family="Lexend, sans-serif" font-size="15" font-weight="800" fill="#132A3E">${L} ${unit}</text>
      <text x="322" y="95" text-anchor="middle" font-family="Lexend, sans-serif" font-size="15" font-weight="800" fill="#0E7490">${l} ${unit}</text>
    </svg>`;
  },

  _buildCircleSvg(val, isDiameter = true, unit = 'cm') {
    const line = isDiameter
      ? `<line x1="100" y1="95" x2="260" y2="95" stroke="#DC2626" stroke-width="2.6"/><text x="180" y="83" text-anchor="middle" font-family="Lexend, sans-serif" font-size="15" font-weight="800" fill="#DC2626">D = ${val} ${unit}</text>`
      : `<line x1="180" y1="95" x2="260" y2="95" stroke="#0E7490" stroke-width="2.6"/><text x="220" y="83" text-anchor="middle" font-family="Lexend, sans-serif" font-size="15" font-weight="800" fill="#0E7490">R = ${val} ${unit}</text>`;
    return `<svg viewBox="0 0 360 190" width="100%" style="max-width:360px;" xmlns="http://www.w3.org/2000/svg">
      <circle cx="180" cy="95" r="80" fill="rgba(14,116,144,0.08)" stroke="#132A3E" stroke-width="2.8"/>
      ${line}
      <circle cx="180" cy="95" r="4" fill="#132A3E"/>
    </svg>`;
  },

  _gen: {
    perimetreCarre() {
      const c = MathFmt.pick([4, 5, 6, 7, 8, 9, 11, 12, 15]);
      return {
        id: `I12_CARRE_${c}`,
        skillId: 'I12_P1_CARRE',
        skillLabel: 'Calculer le périmètre d’un carré',
        inputType: 'number',
        unitSuffix: 'cm',
        prompt: `Quel est le périmètre d'un <strong>carré</strong> de côté <span class="math-inline">${c} cm</span> ?`,
        answer: String(4 * c),
        hints: [
          'Un carré possède 4 côtés de même longueur.',
          `Calcule 4 × ${c}.`
        ],
        explanation: `<span class="math-inline">P = 4 × ${c} = <strong>${4 * c} cm</strong></span>.`
      };
    },

    perimetreRectangle() {
      const L = MathFmt.pick([7, 8, 9, 11, 12, 14]);
      const l = MathFmt.pick([3, 4, 5, 6]);
      const ans = 2 * (L + l);
      return {
        id: `I12_RECT_${L}_${l}`,
        skillId: 'I12_P1_RECT',
        skillLabel: 'Calculer le périmètre d’un rectangle',
        inputType: 'number',
        unitSuffix: 'cm',
        prompt: `Calcule le périmètre de ce rectangle :`,
        svgHtml: window.ISLANDS_DATA[12]._buildRectSvg(L, l, 'cm'),
        answer: String(ans),
        hints: [
          'Un rectangle a 2 longueurs égales et 2 largeurs égales.',
          `Calcule 2 × (${L} + ${l}).`
        ],
        diagnose(userRaw) {
          const v = parseFloat(String(userRaw).replace(',', '.'));
          if (v === L + l) return `Tu n'as additionné qu'une longueur et une largeur (${L} + ${l} = ${L + l}) : c'est le demi-périmètre ! Pense à multiplier par 2.`;
          if (v === L * l) return `Attention : ${L} × ${l} calcule l'aire, pas le périmètre ! Pour le contour, on additionne les 4 côtés.`;
          return null;
        },
        explanation: `<span class="math-inline">P = 2 × (${L} + ${l}) = 2 × ${L + l} = <strong>${ans} cm</strong></span>.`
      };
    },

    perimetreTriangleEquilateral() {
      const c = MathFmt.pick([4.5, 5.5, 6, 7.5, 8, 9.5, 12]);
      const ans = +(3 * c).toFixed(1);
      return {
        id: `I12_TRI_${c}`,
        skillId: 'I12_P1_TRI',
        skillLabel: 'Périmètre d’un triangle équilatéral',
        inputType: 'number',
        unitSuffix: 'cm',
        prompt: `Quel est le périmètre d'un <strong>triangle équilatéral</strong> de côté <span class="math-inline">${MathFmt.formatDec(c)} cm</span> ?`,
        answer: MathFmt.formatDec(ans),
        hints: [
          'Un triangle équilatéral a 3 côtés de même longueur.',
          `Calcule 3 × ${MathFmt.formatDec(c)}.`
        ],
        explanation: `<span class="math-inline">P = 3 × ${MathFmt.formatDec(c)} = <strong>${MathFmt.formatDec(ans)} cm</strong></span>.`
      };
    },

    conversionLongueur() {
      const bank = [
        { q: '3,5 m en cm', ans: '350', u: 'cm', exp: '1 m = 100 cm, donc 3,5 × 100 = 350 cm.' },
        { q: '450 cm en m', ans: '4,5', u: 'm', exp: '450 ÷ 100 = 4,5 m.' },
        { q: '2,4 km en m', ans: '2400', u: 'm', exp: '1 km = 1 000 m, donc 2,4 × 1 000 = 2 400 m.' },
        { q: '68 mm en cm', ans: '6,8', u: 'cm', exp: '1 cm = 10 mm, donc 68 ÷ 10 = 6,8 cm.' },
        { q: '12,5 dm en cm', ans: '125', u: 'cm', exp: '1 dm = 10 cm, donc 12,5 × 10 = 125 cm.' }
      ];
      const it = MathFmt.pick(bank);
      return {
        id: `I12_CONV_${it.ans}`,
        skillId: 'I12_P1_CONV',
        skillLabel: 'Convertir des unités de longueur',
        inputType: 'number',
        unitSuffix: it.u,
        prompt: `Convertis <span class="math-inline">${it.q}</span> :`,
        answer: it.ans,
        hints: [
          'Utilise le tableau : km | hm | dam | m | dm | cm | mm.',
          'Chaque saut de colonne multiplie ou divise par 10.'
        ],
        explanation: it.exp
      };
    },

    cercleDiametreSimple() {
      const D = MathFmt.pick([10, 20, 100, 2, 5]);
      const ans = +(3.14 * D).toFixed(2);
      return {
        id: `I12_CERC_D_${D}`,
        skillId: 'I12_P1_CERCLE',
        skillLabel: 'Longueur d’un cercle (diamètre donné)',
        inputType: 'number',
        unitSuffix: 'cm',
        prompt: `Calcule la longueur approchée (avec <span class="math-inline">π ≈ 3,14</span>) de ce cercle de diamètre <span class="math-inline">${D} cm</span> :`,
        svgHtml: window.ISLANDS_DATA[12]._buildCircleSvg(D, true, 'cm'),
        answer: MathFmt.formatDec(ans),
        hints: [
          'La formule de la longueur d’un cercle à partir du diamètre est P = π × D.',
          `Calcule 3,14 × ${D}.`
        ],
        explanation: `<span class="math-inline">P ≈ 3,14 × ${D} = <strong>${MathFmt.formatDec(ans)} cm</strong></span>.`
      };
    },

    retrouverCoteCarre() {
      const c = MathFmt.pick([5, 6, 7, 8, 9, 11, 13]);
      const P = 4 * c;
      return {
        id: `I12_INV_CAR_${c}`,
        skillId: 'I12_P1_INV_CARRE',
        skillLabel: 'Retrouver le côté d’un carré à partir de son périmètre',
        inputType: 'number',
        unitSuffix: 'cm',
        prompt: `Un carré a un périmètre de <span class="math-inline">${P} cm</span>. Quelle est la longueur d'un de ses côtés ?`,
        answer: String(c),
        hints: [
          'Les 4 côtés du carré sont égaux.',
          `Divise le périmètre ${P} par 4.`
        ],
        explanation: `<span class="math-inline">c = ${P} ÷ 4 = <strong>${c} cm</strong></span>.`
      };
    },

    // --- PONTON 2 ---
    cercleRayon() {
      const R = MathFmt.pick([3, 4, 5, 6, 8, 10]);
      const D = 2 * R;
      const ans = +(3.14 * D).toFixed(2);
      return {
        id: `I12_P2_RAY_${R}`,
        skillId: 'I12_P2_CERC_RAYON',
        skillLabel: 'Longueur d’un cercle à partir du rayon',
        inputType: 'number',
        unitSuffix: 'cm',
        prompt: `Calcule la longueur approchée (avec <span class="math-inline">π ≈ 3,14</span>) de ce cercle de <strong>rayon ${R} cm</strong> :`,
        svgHtml: window.ISLANDS_DATA[12]._buildCircleSvg(R, false, 'cm'),
        answer: MathFmt.formatDec(ans),
        hints: [
          'Attention, on donne le RAYON R, pas le diamètre ! Commence par calculer D = 2 × R.',
          `D = ${D} cm, donc P ≈ 3,14 × ${D}.`
        ],
        diagnose(userRaw) {
          const v = parseFloat(String(userRaw).replace(',', '.'));
          if (Math.abs(v - 3.14 * R) < 0.05) return `Attention : tu as multiplié 3,14 par le rayon (${R}) au lieu du diamètre (2 × ${R} = ${D}) !`;
          return null;
        },
        explanation: `Diamètre <span class="math-inline">D = 2 × ${R} = ${D} cm</span>. Donc <span class="math-inline">P ≈ 3,14 × ${D} = <strong>${MathFmt.formatDec(ans)} cm</strong></span>.`
      };
    },

    polygoneUnitesMelangees() {
      const aCm = MathFmt.pick([45, 55, 65, 75]);
      const bDm = MathFmt.pick([3, 4, 5]);
      const cMm = MathFmt.pick([250, 350, 450]);
      const ans = aCm + bDm * 10 + cMm / 10;
      return {
        id: `I12_P2_MIX_${aCm}_${bDm}_${cMm}`,
        skillId: 'I12_P2_POLY_CONV',
        skillLabel: 'Périmètre avec conversions d’unités',
        inputType: 'number',
        unitSuffix: 'cm',
        prompt: `Un triangle a pour côtés <span class="math-inline">${aCm} cm</span>, <span class="math-inline">${bDm} dm</span> et <span class="math-inline">${cMm} mm</span>. Quel est son périmètre en <strong>centimètres</strong> ?`,
        answer: String(ans),
        hints: [
          'Convertis d’abord les trois longueurs en cm avant d’additionner.',
          `${bDm} dm = ${bDm * 10} cm et ${cMm} mm = ${cMm / 10} cm.`
        ],
        explanation: `<span class="math-inline">${aCm} cm + ${bDm * 10} cm + ${cMm / 10} cm = <strong>${ans} cm</strong></span>.`
      };
    },

    retrouverLargeurRectangle() {
      const L = MathFmt.pick([10, 12, 14, 15, 18]);
      const l = MathFmt.pick([4, 5, 6, 7, 8]);
      const P = 2 * (L + l);
      return {
        id: `I12_P2_LARG_${L}_${l}`,
        skillId: 'I12_P2_INV_RECT',
        skillLabel: 'Retrouver une dimension d’un rectangle',
        inputType: 'number',
        unitSuffix: 'cm',
        prompt: `Un rectangle a un périmètre de <span class="math-inline">${P} cm</span> et une longueur de <span class="math-inline">${L} cm</span>. Quelle est sa <strong>largeur</strong> ?`,
        answer: String(l),
        hints: [
          `Calcule d'abord le demi-périmètre (Longueur + largeur) : ${P} ÷ 2 = ${P / 2} cm.`,
          `Soustrais ensuite la longueur ${L} cm à ${P / 2} cm.`
        ],
        diagnose(userRaw) {
          const v = parseFloat(String(userRaw).replace(',', '.'));
          if (v === P - L) return `Tu as soustrait une seule longueur au périmètre complet. Pense à diviser le périmètre par 2 d'abord (demi-périmètre = ${P / 2} cm).`;
          if (v === 2 * l) return `Tu as trouvé la somme des DEUX largeurs (${2 * l} cm) : divise par 2 pour en avoir une seule !`;
          return null;
        },
        explanation: `Demi-périmètre : <span class="math-inline">${P} ÷ 2 = ${P / 2} cm</span>. Largeur : <span class="math-inline">${P / 2} − ${L} = <strong>${l} cm</strong></span>.`
      };
    },

    demiCercleContour() {
      const D = MathFmt.pick([4, 6, 8, 10]);
      const arc = +(3.14 * D / 2).toFixed(2);
      const ans = +(arc + D).toFixed(2);
      return {
        id: `I12_P2_DEMI_${D}`,
        skillId: 'I12_P2_DEMI_CERCLE',
        skillLabel: 'Périmètre d’un demi-disque (arc + diamètre)',
        inputType: 'number',
        unitSuffix: 'cm',
        prompt: `On découpe un <strong>demi-disque</strong> de diamètre <span class="math-inline">${D} cm</span> (avec <span class="math-inline">π ≈ 3,14</span>). Quel est son <strong>périmètre total</strong> (arc courbe + segment diamètre) ?`,
        svgHtml: `<svg viewBox="0 0 320 145" width="100%" style="max-width:320px;" xmlns="http://www.w3.org/2000/svg">
          <path d="M 70,110 A 90,90 0 0,1 250,110 Z" fill="rgba(14,116,144,0.12)" stroke="#132A3E" stroke-width="2.6"/>
          <text x="160" y="132" text-anchor="middle" font-family="Lexend, sans-serif" font-size="14" font-weight="800" fill="#DC2626">Diamètre = ${D} cm</text>
        </svg>`,
        answer: MathFmt.formatDec(ans),
        hints: [
          `Calcule la longueur du demi-cercle : (3,14 × ${D}) ÷ 2 = ${MathFmt.formatDec(arc)} cm.`,
          `N'oublie pas de fermer la figure en ajoutant le diamètre (${D} cm) !`
        ],
        diagnose(userRaw) {
          const v = parseFloat(String(userRaw).replace(',', '.'));
          if (Math.abs(v - arc) < 0.05) return `Tu as calculé uniquement l'arc courbe (${MathFmt.formatDec(arc)} cm) ! Pour le périmètre du demi-disque, il faut ajouter le segment diamètre (+ ${D} cm).`;
          return null;
        },
        explanation: `Arc : <span class="math-inline">(3,14 × ${D}) ÷ 2 = ${MathFmt.formatDec(arc)} cm</span>. Périmètre total : <span class="math-inline">${MathFmt.formatDec(arc)} + ${D} = <strong>${MathFmt.formatDec(ans)} cm</strong></span>.`
      };
    },

    comparerPerimetres() {
      const c = 8; // P = 32
      const L = 10, l = 7; // P = 34
      const D = 10; // P ≈ 31.4
      return {
        id: 'I12_P2_COMP_1',
        skillId: 'I12_P2_COMP',
        skillLabel: 'Comparer des périmètres de figures différentes',
        inputType: 'choice',
        prompt: `Laquelle de ces trois figures possède le <strong>plus grand périmètre</strong> ?`,
        choices: [
          { label: `Un carré de côté ${c} cm`, value: 'CAR' },
          { label: `Un rectangle de ${L} cm par ${l} cm`, value: 'REC' },
          { label: `Un cercle de diamètre ${D} cm (π ≈ 3,14)`, value: 'CER' }
        ],
        answer: 'REC',
        hints: [
          `Calcule chacun des 3 périmètres séparément.`,
          `Carré : 4 × 8 = 32 cm ; Rectangle : 2 × (10 + 7) = 34 cm ; Cercle : 3,14 × 10 = 31,4 cm.`
        ],
        explanation: `Carré = 32 cm, Cercle ≈ 31,4 cm, Rectangle = <strong>34 cm</strong> (le plus grand).`
      };
    },

    figureComposeeStade() {
      const L = MathFmt.pick([40, 50, 60]);
      const D = 20; // deux demi-cercles = 1 cercle de diam 20 -> 62,8
      const ans = +(2 * L + 3.14 * D).toFixed(1);
      return {
        id: `I12_P2_STADE_${L}`,
        skillId: 'I12_P2_COMPOSE',
        skillLabel: 'Périmètre d’une figure composée (piste de stade)',
        inputType: 'number',
        unitSuffix: 'm',
        prompt: `Une piste est formée d'un rectangle central de longueur <span class="math-inline">${L} m</span> et largeur <span class="math-inline">${D} m</span>, prolongé à ses deux extrémités par <strong>deux demi-cercles</strong> de diamètre <span class="math-inline">${D} m</span>. Calcule la longueur d'un tour complet (<span class="math-inline">π ≈ 3,14</span>).`,
        answer: MathFmt.formatDec(ans),
        hints: [
          'Les deux demi-cercles assemblés forment exactement 1 cercle complet de diamètre 20 m !',
          `Ajoute les deux longueurs droites (2 × ${L} m) à la longueur du cercle (3,14 × 20 = 62,8 m).`
        ],
        explanation: `Tour = <span class="math-inline">2 × ${L} + 3,14 × ${D} = ${2 * L} + 62,8 = <strong>${MathFmt.formatDec(ans)} m</strong></span>.`
      };
    }
  },

  generateStage1() {
    const g = this._gen;
    return [g.perimetreCarre, g.perimetreRectangle, g.perimetreTriangleEquilateral, g.conversionLongueur, g.cercleDiametreSimple, g.retrouverCoteCarre];
  },

  generateStage2() {
    const g = this._gen;
    return [g.cercleRayon, g.polygoneUnitesMelangees, g.retrouverLargeurRectangle, g.demiCercleContour, g.comparerPerimetres, g.figureComposeeStade];
  },

  generateSpiralPool(n = 6) {
    const g = this._gen;
    return App.buildStratifiedDeck([g.perimetreRectangle, g.cercleDiametreSimple, g.conversionLongueur, g.cercleRayon, g.retrouverLargeurRectangle, g.demiCercleContour], n);
  },

  generateStage4() {
    const ctx = "Mission Fortin : Le charpentier doit clôturer une cour rectangulaire de 18 m par 12 m (en laissant un portail de 3 m) et cercler de fer la grande roue du gouvernail de rayon 0,5 m.";
    return [
      {
        id: 'I12_V_1',
        skillId: 'I12_V_CHOISIR',
        skillLabel: 'Choisir le calcul de clôture avec ouverture',
        storyContext: ctx,
        inputType: 'choice',
        prompt: `<strong>Palier 1 — Choisir :</strong> Pour connaître la longueur de grillage autour de la cour (<span class="math-inline">18 m × 12 m</span>) sans clôturer le portail de <span class="math-inline">3 m</span>, que faut-il calculer ?`,
        choices: [
          { label: 'Le périmètre du rectangle moins 3 m', value: 'OK' },
          { label: 'Le périmètre du rectangle plus 3 m', value: 'PLUS' },
          { label: 'L’aire du rectangle moins 3 m', value: 'AIRE' },
          { label: '18 + 12 − 3', value: 'DEMI' }
        ],
        answer: 'OK',
        hints: [
          'La clôture suit le contour (périmètre) sauf à l’endroit du portail.',
          'On calcule donc le périmètre complet puis on retranche 3 m.'
        ],
        explanation: `On calcule le périmètre complet puis on retire la largeur du portail : <span class="math-inline">2 × (18 + 12) − 3</span>.`
      },
      {
        id: 'I12_V_2',
        skillId: 'I12_V_ECRIRE',
        skillLabel: 'Écrire l’expression de la longueur de grillage',
        storyContext: ctx,
        inputType: 'expression',
        prompt: `<strong>Palier 2 — Écrire :</strong> Écris l'expression numérique qui donne la longueur de grillage à poser (en mètres, sans le signe =).`,
        answer: '2*(18+12)-3',
        hints: [
          'Périmètre du rectangle : 2 × (18 + 12) ou 2 × 18 + 2 × 12.',
          'N’oublie pas de soustraire 3 à la fin.'
        ],
        explanation: `Expression : <span class="math-inline"><strong>2 × (18 + 12) − 3</strong></span>.`
      },
      {
        id: 'I12_V_3',
        skillId: 'I12_V_REAL1',
        skillLabel: 'Calculer la longueur de grillage',
        storyContext: ctx,
        inputType: 'number',
        unitSuffix: 'm',
        prompt: `<strong>Palier 3 — Réaliser :</strong> Calcule la longueur exacte de grillage nécessaire.`,
        answer: '57',
        hints: [
          '18 + 12 = 30 ; 2 × 30 = 60.',
          '60 − 3 = ?'
        ],
        explanation: `<span class="math-inline">2 × 30 − 3 = 60 − 3 = <strong>57 m</strong></span>.`
      },
      {
        id: 'I12_V_4',
        skillId: 'I12_V_ROUE',
        skillLabel: 'Calculer la longueur du cercle du gouvernail',
        storyContext: ctx,
        inputType: 'number',
        unitSuffix: 'm',
        prompt: `<strong>Palier 4 — Réaliser :</strong> La roue du gouvernail est un cercle de <strong>rayon 0,5 m</strong>. Quelle longueur de bande de fer faut-il pour en faire le tour complet (<span class="math-inline">π ≈ 3,14</span>) ?`,
        answer: '3,14',
        hints: [
          'Calcule d’abord le diamètre D = 2 × 0,5 m = 1 m.',
          'Applique ensuite P ≈ 3,14 × D.'
        ],
        explanation: `Diamètre <span class="math-inline">D = 2 × 0,5 = 1 m</span>, donc <span class="math-inline">P ≈ 3,14 × 1 = <strong>3,14 m</strong></span>.`
      },
      {
        id: 'I12_V_5',
        skillId: 'I12_V_CONC',
        skillLabel: 'Calculer le budget final de la clôture',
        storyContext: ctx,
        inputType: 'number',
        unitSuffix: '€',
        prompt: `<strong>Palier 5 — Conclure :</strong> Le grillage coûte <span class="math-inline">5 €</span> le mètre. Combien coûtent les <span class="math-inline">57 m</span> de grillage ?`,
        answer: '285',
        hints: [
          'Multiplie 57 par 5.',
          'Astuce : 57 × 10 = 570, puis prends la moitié !'
        ],
        explanation: `<span class="math-inline">57 × 5 = <strong>285 €</strong></span>.`
      }
    ];
  },

  generateStage5() {
    // Acte I : 4 îlots géométriques tracés sur la carte, un seul a un périmètre exactement égal à 32 m
    // B1 : carré c=7 -> 28 ; B2 : rect 10×6 -> 32 (BON) ; B3 : tri équil c=11 -> 33 ; B4 : cercle D=10 -> 31,4 ; B5 : losange c=9 -> 36
    const customSvg = `
      <rect x="62" y="64" width="52" height="52" fill="rgba(14,116,144,0.16)" stroke="#132A3E" stroke-width="2"/>
      <text x="88" y="57" text-anchor="middle" font-family="Lexend,sans-serif" font-size="11" font-weight="800" fill="#132A3E">Carré c=7m</text>

      <rect x="236" y="66" width="76" height="44" fill="rgba(14,116,144,0.16)" stroke="#132A3E" stroke-width="2"/>
      <text x="274" y="59" text-anchor="middle" font-family="Lexend,sans-serif" font-size="11" font-weight="800" fill="#132A3E">Rect 10m×6m</text>

      <polygon points="480,58 446,114 514,114" fill="rgba(14,116,144,0.16)" stroke="#132A3E" stroke-width="2"/>
      <text x="480" y="50" text-anchor="middle" font-family="Lexend,sans-serif" font-size="11" font-weight="800" fill="#132A3E">Équil c=11m</text>

      <circle cx="165" cy="238" r="28" fill="rgba(14,116,144,0.16)" stroke="#132A3E" stroke-width="2"/>
      <text x="165" y="203" text-anchor="middle" font-family="Lexend,sans-serif" font-size="11" font-weight="800" fill="#132A3E">Cercle D=10m</text>

      <polygon points="415,204 452,238 415,272 378,238" fill="rgba(14,116,144,0.16)" stroke="#132A3E" stroke-width="2"/>
      <text x="415" y="198" text-anchor="middle" font-family="Lexend,sans-serif" font-size="11" font-weight="800" fill="#132A3E">Losange c=9m</text>
    `;
    const act1 = {
      id: 'I12_PIRATE_ACT1',
      skillId: 'I12_PIRATE_MAP',
      skillLabel: 'Énigme du Pirate — Comparaison de périmètres',
      storyContext: "🏴‍☠️ Acte I : Cinq îlots sont dessinés sur la carte des Bancs de Sable. Le trésor est enfoui sur l'îlot dont le périmètre vaut exactement 32 m !",
      inputType: 'interactive',
      prompt: `Calcule mentalement le périmètre de chaque îlot et clique sur celui dont le périmètre est égal à <strong>32 m</strong> :`,
      svgHtml: SVGTools.treasureMap({
        theme: 4,
        customSvg,
        targets: [
          { id: 'I1', label: 'Îlot A', x: 88, y: 90 },
          { id: 'I2', label: 'Îlot B', x: 274, y: 88 },
          { id: 'I3', label: 'Îlot C', x: 480, y: 94 },
          { id: 'I4', label: 'Îlot D', x: 165, y: 238 },
          { id: 'I5', label: 'Îlot E', x: 415, y: 238 }
        ]
      }),
      answer: 'I2',
      explanation: `Îlot A = 28 m · <strong>Îlot B = 2 × (10 + 6) = 32 m</strong> · Îlot C = 33 m · Îlot D ≈ 31,4 m · Îlot E = 36 m. Le coffre est sur l'<strong>Îlot B</strong> !`
    };

    const c1 = MathFmt.pick([4, 5, 6, 7]);
    const c2 = 3; // partie entière de pi
    const c3 = MathFmt.pick([6, 7, 8, 9]);
    const c4 = MathFmt.pick([2, 3, 4, 5]);
    const code = `${c1}${c2}${c3}${c4}`;
    const act2 = {
      id: `I12_PIRATE_ACT2_${code}`,
      skillId: 'I12_PIRATE_CODE',
      skillLabel: 'Énigme du Pirate — Cadenas Périmètres',
      storyContext: "🔐 Acte II : Le coffre des Bancs de Sable attend son code à 4 chiffres !",
      inputType: 'number',
      padlock: true,
      prompt: `Trouve les <strong>4 chiffres</strong> du cadenas :
        <ul style="margin:8px 0 0; padding-left:20px; line-height:1.7;">
          <li><strong>Chiffre 1 :</strong> Le côté (en cm) d'un carré dont le périmètre mesure <span class="math-inline">${4 * c1} cm</span>.</li>
          <li><strong>Chiffre 2 :</strong> La partie entière du nombre <span class="math-inline">π</span>.</li>
          <li><strong>Chiffre 3 :</strong> Le côté (en cm) d'un triangle équilatéral de périmètre <span class="math-inline">${3 * c3} cm</span>.</li>
          <li><strong>Chiffre 4 :</strong> La largeur (en cm) d'un rectangle de longueur <span class="math-inline">10 cm</span> et de périmètre <span class="math-inline">${2 * (10 + c4)} cm</span>.</li>
        </ul>`,
      answer: code,
      explanation: `1er : ${4 * c1}÷4 = <strong>${c1}</strong> · 2e : <strong>3</strong> (π ≈ 3,14) · 3e : ${3 * c3}÷3 = <strong>${c3}</strong> · 4e : ${10 + c4}−10 = <strong>${c4}</strong> → Code : <strong>${code}</strong>.`
    };
    return [act1, act2];
  }
};
