/**
 * ============================================================================
 * ÎLE 16 — AIRES DE FIGURES USUELLES
 * Programme 6ème (Cycle 3, 2025-2026) — Cours Yvan Monka (Maths & Tiques) &
 * Cahier Sésamath 6e. Standard V3 : Pioche stratifiée, Fiche Méthode,
 * Coups de pouce progressifs (2 niveaux), Ponton 4 (Choisir / Écrire / Réaliser)
 * et Énigme du Pirate en 2 actes (Bancs de Sable -> Cadenas 4 chiffres).
 * ============================================================================
 */
window.ISLANDS_DATA[16] = {
  voyageTitle: "La Voilerie du Port et la Surface des Voiles",
  pirateTitle: "L'Arpenteur des Récifs : Acte I, identifie sur la carte la parcelle d'aire exactement égale à 24 m² (3 coups de pelle) ; Acte II, compose le code à 4 chiffres (3 essais).",

  methodSheet: `
    <div style="line-height:1.7;">
      <h4 style="color:#0E7490; margin:0 0 8px;">1. Aire ≠ Périmètre</h4>
      <p style="margin:0 0 10px;">• Le <strong>périmètre</strong> est la longueur du <strong>contour</strong> (en cm, m, km).<br>
      • L'<strong>aire</strong> est la mesure de la <strong>surface intérieure</strong> (en cm², dm², m², km²).<br>
      ⚠️ <strong>Conversions d'aires :</strong> chaque colonne possède <strong>2 chiffres</strong> ! <span class="math-inline">1 m² = 100 dm² = 10 000 cm²</span> ; <span class="math-inline">1 dm² = 100 cm²</span>.</p>

      <h4 style="color:#0E7490; margin:14px 0 8px;">2. Formules d'aires à connaître en 6ème</h4>
      <ul style="margin:0; padding-left:20px;">
        <li><strong>Carré de côté c :</strong> <span class="math-inline">A = c × c</span>.</li>
        <li><strong>Rectangle de longueur L et largeur l :</strong> <span class="math-inline">A = L × l</span>.</li>
        <li><strong>Triangle rectangle</strong> (côtés de l'angle droit <span class="math-inline">a</span> et <span class="math-inline">b</span>) : c'est la <strong>moitié d'un rectangle</strong> → <span class="math-inline"><strong>A = (a × b) ÷ 2</strong></span>.</li>
      </ul>
    </div>
  `,

  _buildRightTriangleSvg(a, b, hyp, unit = 'cm') {
    return `<svg viewBox="0 0 360 190" width="100%" style="max-width:360px;" xmlns="http://www.w3.org/2000/svg">
      <polygon points="80,150 270,150 80,45" fill="rgba(14,116,144,0.12)" stroke="#132A3E" stroke-width="2.6" stroke-linejoin="round"/>
      <rect x="80" y="136" width="14" height="14" fill="rgba(22,163,74,0.22)" stroke="#16A34A" stroke-width="1.8"/>
      <text x="175" y="172" text-anchor="middle" font-family="Lexend,sans-serif" font-size="14" font-weight="800" fill="#132A3E">${a} ${unit}</text>
      <text x="48" y="102" text-anchor="middle" font-family="Lexend,sans-serif" font-size="14" font-weight="800" fill="#0E7490">${b} ${unit}</text>
      ${hyp ? `<text x="200" y="88" text-anchor="middle" font-family="Lexend,sans-serif" font-size="13" font-weight="700" fill="#64748B">${hyp} ${unit}</text>` : ''}
    </svg>`;
  },

  _gen: {
    aireCarre() {
      const c = MathFmt.pick([3, 4, 5, 6, 7, 8, 9, 10, 12]);
      return {
        id: `I16_CAR_${c}`,
        skillId: 'I16_P1_CARRE',
        skillLabel: 'Calculer l’aire d’un carré',
        inputType: 'number',
        unitSuffix: 'cm²',
        prompt: `Quelle est l'<strong>aire</strong> d'un carré de côté <span class="math-inline">${c} cm</span> ?`,
        answer: String(c * c),
        hints: [
          'Aire d’un carré = côté × côté.',
          `Calcule ${c} × ${c}.`
        ],
        diagnose(userRaw) {
          const v = parseFloat(String(userRaw).replace(',', '.'));
          if (v === 4 * c && c !== 4) return `Attention : 4 × ${c} = ${4 * c} est le PÉRIMÈTRE, pas l'aire ! Pour l'aire, calcule ${c} × ${c}.`;
          return null;
        },
        explanation: `<span class="math-inline">A = ${c} × ${c} = <strong>${c * c} cm²</strong></span>.`
      };
    },

    aireRectangle() {
      const L = MathFmt.pick([7, 8, 9, 11, 12, 15]);
      const l = MathFmt.pick([3, 4, 5, 6]);
      return {
        id: `I16_REC_${L}_${l}`,
        skillId: 'I16_P1_RECT',
        skillLabel: 'Calculer l’aire d’un rectangle',
        inputType: 'number',
        unitSuffix: 'cm²',
        prompt: `Quelle est l'<strong>aire</strong> d'un rectangle de longueur <span class="math-inline">${L} cm</span> et de largeur <span class="math-inline">${l} cm</span> ?`,
        answer: String(L * l),
        hints: [
          'Aire d’un rectangle = Longueur × largeur.',
          `Calcule ${L} × ${l}.`
        ],
        diagnose(userRaw) {
          const v = parseFloat(String(userRaw).replace(',', '.'));
          if (v === 2 * (L + l)) return `Tu as calculé le PÉRIMÈTRE (2 × (${L} + ${l})) ! Pour l'aire, multiplie ${L} × ${l}.`;
          return null;
        },
        explanation: `<span class="math-inline">A = ${L} × ${l} = <strong>${L * l} cm²</strong></span>.`
      };
    },

    aireTriangleRectangleSimple() {
      const a = MathFmt.pick([6, 8, 10, 12]);
      const b = MathFmt.pick([3, 4, 5, 7]);
      const ans = (a * b) / 2;
      return {
        id: `I16_TRI_${a}_${b}`,
        skillId: 'I16_P1_TRI',
        skillLabel: 'Calculer l’aire d’un triangle rectangle',
        inputType: 'number',
        unitSuffix: 'cm²',
        prompt: `Calcule l'<strong>aire</strong> de ce triangle rectangle :`,
        svgHtml: window.ISLANDS_DATA[16]._buildRightTriangleSvg(a, b, null, 'cm'),
        answer: String(ans),
        hints: [
          'Un triangle rectangle est la moitié d’un rectangle.',
          `Calcule (${a} × ${b}) ÷ 2.`
        ],
        diagnose(userRaw) {
          const v = parseFloat(String(userRaw).replace(',', '.'));
          if (v === a * b) return `Tu as oublié de diviser par 2 ! ${a} × ${b} = ${a * b} est l'aire du rectangle complet.`;
          return null;
        },
        explanation: `<span class="math-inline">A = (${a} × ${b}) ÷ 2 = ${a * b} ÷ 2 = <strong>${ans} cm²</strong></span>.`
      };
    },

    distinctionAirePerimetre() {
      const bank = [
        { txt: 'La quantité de peinture nécessaire pour recouvrir un mur.', ans: 'AIRE' },
        { txt: 'La longueur de plinthe à poser tout autour d’une chambre.', ans: 'PERIM' },
        { txt: 'La surface de tissu nécessaire pour coudre une voile.', ans: 'AIRE' },
        { txt: 'La longueur de corde pour entourer un ring de boxe.', ans: 'PERIM' }
      ];
      const it = MathFmt.pick(bank);
      return {
        id: `I16_DIST_${it.txt.slice(0, 14)}`,
        skillId: 'I16_P1_DIST',
        skillLabel: 'Distinguer aire et périmètre',
        inputType: 'choice',
        prompt: `Pour déterminer cette grandeur, calcule-t-on une <strong>aire</strong> ou un <strong>périmètre</strong> ?<br>« ${it.txt} »`,
        choices: [
          { label: 'Une aire (surface intérieure)', value: 'AIRE' },
          { label: 'Un périmètre (longueur du contour)', value: 'PERIM' }
        ],
        answer: it.ans,
        hints: [
          'Demande-toi si on recouvre l’intérieur (aire) ou si on fait le tour du bord (périmètre).'
        ],
        explanation: it.ans === 'AIRE'
          ? `On recouvre une surface intérieure : il s'agit bien d'une <strong>aire</strong>.`
          : `On mesure la longueur du contour : il s'agit bien d'un <strong>périmètre</strong>.`
      };
    },

    conversionAireSimple() {
      const bank = [
        { q: '3 m² en dm²', ans: '300', u: 'dm²', exp: '1 m² = 100 dm², donc 3 m² = 300 dm².' },
        { q: '5 dm² en cm²', ans: '500', u: 'cm²', exp: '1 dm² = 100 cm², donc 5 dm² = 500 cm².' },
        { q: '400 cm² en dm²', ans: '4', u: 'dm²', exp: '400 ÷ 100 = 4 dm².' },
        { q: '2,5 m² en dm²', ans: '250', u: 'dm²', exp: '2,5 × 100 = 250 dm².' },
        { q: '1 m² en cm²', ans: '10000', u: 'cm²', exp: '1 m² = 100 dm² = 10 000 cm².' }
      ];
      const it = MathFmt.pick(bank);
      return {
        id: `I16_CONV_${it.ans}`,
        skillId: 'I16_P1_CONV',
        skillLabel: 'Convertir des unités d’aire (×100 / ÷100)',
        inputType: 'number',
        unitSuffix: it.u,
        prompt: `Convertis <span class="math-inline">${it.q}</span> :`,
        answer: it.ans,
        hints: [
          'Pour les aires, chaque changement d’unité multiplie ou divise par 100 (2 zéros par colonne) !',
          '1 m² = 100 dm² et 1 dm² = 100 cm².'
        ],
        explanation: it.exp
      };
    },

    retrouverCoteCarreAire() {
      const c = MathFmt.pick([4, 5, 6, 7, 8, 9, 10]);
      return {
        id: `I16_INVC_${c}`,
        skillId: 'I16_P1_INV_CAR',
        skillLabel: 'Retrouver le côté d’un carré à partir de son aire',
        inputType: 'number',
        unitSuffix: 'cm',
        prompt: `Un carré a une aire de <span class="math-inline">${c * c} cm²</span>. Quelle est la longueur d'un de ses côtés ?`,
        answer: String(c),
        hints: [
          `Cherche quel nombre multiplié par lui-même donne ${c * c}.`,
          `Vérifie avec tes tables de multiplication : ? × ? = ${c * c}.`
        ],
        explanation: `<span class="math-inline">${c} × ${c} = ${c * c}</span>, donc le côté mesure <strong>${c} cm</strong>.`
      };
    },

    // --- PONTON 2 ---
    triangleRectangleAvecPiegeHypotenuse() {
      const triplets = [
        [3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17]
      ];
      const [a, b, hyp] = MathFmt.pick(triplets);
      const ans = (a * b) / 2;
      return {
        id: `I16_P2_TRIH_${a}_${b}`,
        skillId: 'I16_P2_TRI_HYP',
        skillLabel: 'Aire d’un triangle rectangle (repérer les côtés de l’angle droit)',
        inputType: 'number',
        unitSuffix: 'cm²',
        prompt: `Calcule l'<strong>aire</strong> de ce triangle rectangle (attention aux données inutiles !) :`,
        svgHtml: window.ISLANDS_DATA[16]._buildRightTriangleSvg(b, a, hyp, 'cm'),
        answer: String(ans),
        hints: [
          `On n'utilise JAMAIS l'hypoténuse (${hyp} cm) dans la formule d'aire du triangle rectangle.`,
          `Utilise uniquement les deux côtés qui forment l'angle droit : (${a} × ${b}) ÷ 2.`
        ],
        explanation: `On multiplie les deux côtés de l'angle droit puis on divise par 2 : <span class="math-inline">(${a} × ${b}) ÷ 2 = <strong>${ans} cm²</strong></span>.`
      };
    },

    aireRectangleAvecDecimaux() {
      const L = MathFmt.pick([4.5, 5.5, 6.5, 7.5, 8.5]);
      const l = MathFmt.pick([2, 4, 6]);
      const ans = +(L * l).toFixed(1);
      return {
        id: `I16_P2_DEC_${L}_${l}`,
        skillId: 'I16_P2_RECT_DEC',
        skillLabel: 'Aire d’un rectangle à dimensions décimales',
        inputType: 'number',
        unitSuffix: 'm²',
        prompt: `Une cabine rectangulaire mesure <span class="math-inline">${MathFmt.formatDec(L)} m</span> de long sur <span class="math-inline">${l} m</span> de large. Quelle est son <strong>aire</strong> ?`,
        answer: MathFmt.formatDec(ans),
        hints: [
          `Calcule ${MathFmt.formatDec(L)} × ${l}.`,
          `Astuce : sépare la partie entière et le 0,5 !`
        ],
        explanation: `<span class="math-inline">${MathFmt.formatDec(L)} × ${l} = <strong>${MathFmt.formatDec(ans)} m²</strong></span>.`
      };
    },

    retrouverLargeurParAire() {
      const L = MathFmt.pick([8, 9, 11, 12, 15]);
      const l = MathFmt.pick([4, 5, 6, 7]);
      const A = L * l;
      return {
        id: `I16_P2_INVR_${L}_${l}`,
        skillId: 'I16_P2_INV_RECT',
        skillLabel: 'Retrouver une dimension d’un rectangle connaissant son aire',
        inputType: 'number',
        unitSuffix: 'm',
        prompt: `Un pont rectangulaire a une aire de <span class="math-inline">${A} m²</span> et une longueur de <span class="math-inline">${L} m</span>. Quelle est sa <strong>largeur</strong> ?`,
        answer: String(l),
        hints: [
          `Comme Aire = Longueur × largeur, on retrouve la largeur par une division.`,
          `Calcule ${A} ÷ ${L}.`
        ],
        explanation: `<span class="math-inline">l = ${A} ÷ ${L} = <strong>${l} m</strong></span>.`
      };
    },

    figureEnLDecoupage() {
      // Grand rect 10 x 6 = 60, moins un coin découpé de a x b
      const a = MathFmt.pick([3, 4]), b = MathFmt.pick([2, 3]);
      const ans = 60 - a * b;
      return {
        id: `I16_P2_L_${a}_${b}`,
        skillId: 'I16_P2_COMPOSE',
        skillLabel: 'Aire d’une figure composée par soustraction',
        inputType: 'number',
        unitSuffix: 'm²',
        prompt: `Dans un pont rectangulaire de <span class="math-inline">10 m × 6 m</span>, on découpe une trappe rectangulaire de <span class="math-inline">${a} m × ${b} m</span>. Quelle est l'<strong>aire restante</strong> du pont ?`,
        answer: String(ans),
        hints: [
          'Calcule d’abord l’aire du grand rectangle : 10 × 6 = 60 m².',
          `Retire ensuite l'aire de la trappe (${a} × ${b} = ${a * b} m²).`
        ],
        explanation: `<span class="math-inline">60 − (${a} × ${b}) = 60 − ${a * b} = <strong>${ans} m²</strong></span>.`
      };
    },

    aireEtPerimetrePiege() {
      return {
        id: 'I16_P2_PIEGE_AP',
        skillId: 'I16_P2_AP_REL',
        skillLabel: 'Comprendre que même périmètre ≠ même aire',
        inputType: 'choice',
        prompt: `Un carré de côté <span class="math-inline">5 cm</span> et un rectangle de <span class="math-inline">8 cm × 2 cm</span> ont tous les deux un périmètre de <span class="math-inline">20 cm</span>. Ont-ils la <strong>même aire</strong> ?`,
        choices: [
          { label: 'Non : le carré a une aire de 25 cm² et le rectangle de 16 cm²', value: 'NON' },
          { label: 'Oui : deux figures de même périmètre ont toujours la même aire', value: 'OUI' },
          { label: 'Non : le rectangle a une plus grande aire que le carré', value: 'INV' }
        ],
        answer: 'NON',
        hints: [
          'Calcule séparément l’aire du carré (5 × 5) et celle du rectangle (8 × 2).',
          'Compare 25 cm² et 16 cm² !'
        ],
        explanation: `Carré : <span class="math-inline">5 × 5 = 25 cm²</span> ; Rectangle : <span class="math-inline">8 × 2 = 16 cm²</span>. Deux figures de même périmètre peuvent avoir des aires différentes !`
      };
    },

    conversionUnitesMixtes() {
      const L = MathFmt.pick([2, 3, 4]); // en m
      const lDm = MathFmt.pick([5, 6, 8]); // en dm -> 0,5 / 0,6 / 0,8 m ou en dm²
      const ansDm2 = L * 10 * lDm;
      return {
        id: `I16_P2_MIX_${L}_${lDm}`,
        skillId: 'I16_P2_MIX_UNIT',
        skillLabel: 'Calculer une aire après conversion d’unités',
        inputType: 'number',
        unitSuffix: 'dm²',
        prompt: `Une planche rectangulaire mesure <span class="math-inline">${L} m</span> de long et <span class="math-inline">${lDm} dm</span> de large. Quelle est son aire en <strong>dm²</strong> ?`,
        answer: String(ansDm2),
        hints: [
          `Convertis d'abord ${L} m en décimètres : ${L} m = ${L * 10} dm.`,
          `Multiplie ensuite ${L * 10} × ${lDm}.`
        ],
        explanation: `<span class="math-inline">${L} m = ${L * 10} dm</span>, donc <span class="math-inline">A = ${L * 10} × ${lDm} = <strong>${ansDm2} dm²</strong></span>.`
      };
    }
  },

  generateStage1() {
    const g = this._gen;
    return [g.aireCarre, g.aireRectangle, g.aireTriangleRectangleSimple, g.distinctionAirePerimetre, g.conversionAireSimple, g.retrouverCoteCarreAire];
  },

  generateStage2() {
    const g = this._gen;
    return [g.triangleRectangleAvecPiegeHypotenuse, g.aireRectangleAvecDecimaux, g.retrouverLargeurParAire, g.figureEnLDecoupage, g.aireEtPerimetrePiege, g.conversionUnitesMixtes];
  },

  generateSpiralPool(n = 6) {
    const g = this._gen;
    return App.buildStratifiedDeck([g.aireRectangle, g.aireTriangleRectangleSimple, g.conversionAireSimple, g.triangleRectangleAvecPiegeHypotenuse, g.retrouverLargeurParAire, g.figureEnLDecoupage], n);
  },

  generateStage4() {
    const ctx = "Mission Voilerie : La grand-voile est composée d'un rectangle de base (6 m × 4 m) surmonté d'un foc en triangle rectangle (côtés de l'angle droit : 6 m et 3 m). La toile coûte 12 € le m².";
    return [
      {
        id: 'I16_V_1',
        skillId: 'I16_V_CHOISIR',
        skillLabel: 'Décomposer l’aire d’une voile complexe',
        storyContext: ctx,
        inputType: 'choice',
        prompt: `<strong>Palier 1 — Choisir :</strong> Comment calculer l'aire totale de cette voile composée d'un rectangle et d'un triangle rectangle ?`,
        choices: [
          { label: 'Additionner l’aire du rectangle et l’aire du triangle rectangle', value: 'OK' },
          { label: 'Additionner les périmètres des deux figures', value: 'PER' },
          { label: 'Multiplier toutes les longueurs entre elles', value: 'MUL' },
          { label: 'Soustraire l’aire du triangle à celle du rectangle', value: 'SUB' }
        ],
        answer: 'OK',
        hints: [
          'Les deux pièces de toile sont cousues côte à côte sans se chevaucher.',
          'On additionne donc leurs deux aires.'
        ],
        explanation: `L'aire totale est la <strong>somme</strong> de l'aire du rectangle et de celle du triangle rectangle.`
      },
      {
        id: 'I16_V_2',
        skillId: 'I16_V_RECT',
        skillLabel: 'Calculer l’aire de la partie rectangulaire',
        storyContext: ctx,
        inputType: 'number',
        unitSuffix: 'm²',
        prompt: `<strong>Palier 2 — Réaliser :</strong> Calcule l'aire de la partie rectangulaire (<span class="math-inline">6 m × 4 m</span>).`,
        answer: '24',
        hints: ['Calcule 6 × 4.'],
        explanation: `<span class="math-inline">6 × 4 = <strong>24 m²</strong></span>.`
      },
      {
        id: 'I16_V_3',
        skillId: 'I16_V_TRI',
        skillLabel: 'Calculer l’aire du foc triangulaire',
        storyContext: ctx,
        inputType: 'number',
        unitSuffix: 'm²',
        prompt: `<strong>Palier 3 — Réaliser :</strong> Calcule l'aire du triangle rectangle de côtés droits <span class="math-inline">6 m</span> et <span class="math-inline">3 m</span>.`,
        answer: '9',
        hints: [
          'N’oublie pas de diviser par 2 pour le triangle rectangle !',
          '(6 × 3) ÷ 2 = ?'
        ],
        explanation: `<span class="math-inline">(6 × 3) ÷ 2 = 18 ÷ 2 = <strong>9 m²</strong></span>.`
      },
      {
        id: 'I16_V_4',
        skillId: 'I16_V_ECRIRE',
        skillLabel: 'Écrire l’expression du prix total de la toile',
        storyContext: ctx,
        inputType: 'expression',
        prompt: `<strong>Palier 4 — Écrire :</strong> L'aire totale vaut <span class="math-inline">24 + 9 = 33 m²</span> et la toile coûte <span class="math-inline">12 €</span> par m². Écris l'expression du prix total (sans le signe =).`,
        answer: '33*12',
        hints: ['Multiplie l’aire totale (33) par le prix au m² (12), ou écris (24 + 9) × 12.'],
        explanation: `<span class="math-inline"><strong>33 × 12</strong></span> (ou <span class="math-inline">(24 + 9) × 12</span>).`
      },
      {
        id: 'I16_V_5',
        skillId: 'I16_V_CONC',
        skillLabel: 'Calculer le coût final de la voile',
        storyContext: ctx,
        inputType: 'number',
        unitSuffix: '€',
        prompt: `<strong>Palier 5 — Conclure :</strong> Quel est le coût total de la toile pour coudre cette grand-voile ?`,
        answer: '396',
        hints: [
          'Calcule 33 × 10 = 330, puis 33 × 2 = 66.',
          'Additionne 330 + 66.'
        ],
        explanation: `<span class="math-inline">33 × 12 = 330 + 66 = <strong>396 €</strong></span>.`
      }
    ];
  },

  generateStage5() {
    // 5 parcelles : une seule a une aire = 24 m²
    // P1 : carré c=5 -> 25 | P2 : rect 7×4 -> 28 | P3 : tri rect 8×6 -> 24 (BON) | P4 : rect 9×3 -> 27 | P5 : tri rect 10×4 -> 20
    const customSvg = `
      <rect x="65" y="62" width="54" height="54" fill="rgba(14,116,144,0.16)" stroke="#132A3E" stroke-width="2"/>
      <text x="92" y="55" text-anchor="middle" font-family="Lexend,sans-serif" font-size="11" font-weight="800" fill="#132A3E">Carré c=5m</text>

      <rect x="242" y="64" width="76" height="48" fill="rgba(14,116,144,0.16)" stroke="#132A3E" stroke-width="2"/>
      <text x="280" y="57" text-anchor="middle" font-family="Lexend,sans-serif" font-size="11" font-weight="800" fill="#132A3E">Rect 7m×4m</text>

      <polygon points="445,116 525,116 445,62" fill="rgba(14,116,144,0.16)" stroke="#132A3E" stroke-width="2"/>
      <text x="485" y="54" text-anchor="middle" font-family="Lexend,sans-serif" font-size="11" font-weight="800" fill="#132A3E">Tri.rect 8m×6m</text>

      <rect x="128" y="214" width="84" height="44" fill="rgba(14,116,144,0.16)" stroke="#132A3E" stroke-width="2"/>
      <text x="170" y="207" text-anchor="middle" font-family="Lexend,sans-serif" font-size="11" font-weight="800" fill="#132A3E">Rect 9m×3m</text>

      <polygon points="375,260 465,260 375,212" fill="rgba(14,116,144,0.16)" stroke="#132A3E" stroke-width="2"/>
      <text x="420" y="205" text-anchor="middle" font-family="Lexend,sans-serif" font-size="11" font-weight="800" fill="#132A3E">Tri.rect 10m×4m</text>
    `;
    const act1 = {
      id: 'I16_PIRATE_ACT1',
      skillId: 'I16_PIRATE_MAP',
      skillLabel: 'Énigme du Pirate — Identifier une aire exacte',
      storyContext: "🏴‍☠️ Acte I : Cinq parcelles sont tracées sur les Bancs de Sable. Le coffre est enfoui dans celle dont l'aire mesure exactement 24 m² !",
      inputType: 'interactive',
      prompt: `Calcule l'aire de chaque parcelle et clique sur celle qui mesure exactement <strong>24 m²</strong> :`,
      svgHtml: SVGTools.treasureMap({
        theme: 4,
        customSvg,
        targets: [
          { id: 'P1', label: 'Parcelle A', x: 92, y: 89 },
          { id: 'P2', label: 'Parcelle B', x: 280, y: 88 },
          { id: 'P3', label: 'Parcelle C', x: 472, y: 98 },
          { id: 'P4', label: 'Parcelle D', x: 170, y: 236 },
          { id: 'P5', label: 'Parcelle E', x: 408, y: 242 }
        ]
      }),
      answer: 'P3',
      explanation: `A = 25 m² · B = 28 m² · <strong>C = (8 × 6) ÷ 2 = 24 m²</strong> · D = 27 m² · E = 20 m². Le coffre est sur la <strong>Parcelle C</strong> !`
    };

    const c1 = 7; // côté d'un carré d'aire 49
    const c2 = 6; // aire d'un tri rect 3×4
    const c3 = 8; // largeur d'un rect 9×? = 72
    const c4 = 5; // 500 dm² en m²
    const code = `${c1}${c2}${c3}${c4}`;
    const act2 = {
      id: `I16_PIRATE_ACT2_${code}`,
      skillId: 'I16_PIRATE_CODE',
      skillLabel: 'Énigme du Pirate — Cadenas Aires',
      storyContext: "🔐 Acte II : Le cadenas des Bancs de Sable s'ouvre avec 4 calculs d'aires !",
      inputType: 'number',
      padlock: true,
      prompt: `Compose le code à <strong>4 chiffres</strong> :
        <ul style="margin:8px 0 0; padding-left:20px; line-height:1.7;">
          <li><strong>Chiffre 1 :</strong> Le côté (en cm) d'un carré d'aire <span class="math-inline">49 cm²</span>.</li>
          <li><strong>Chiffre 2 :</strong> L'aire (en cm²) d'un triangle rectangle de côtés droits <span class="math-inline">3 cm</span> et <span class="math-inline">4 cm</span>.</li>
          <li><strong>Chiffre 3 :</strong> La largeur (en m) d'un rectangle de longueur <span class="math-inline">9 m</span> et d'aire <span class="math-inline">72 m²</span>.</li>
          <li><strong>Chiffre 4 :</strong> La valeur en <strong>m²</strong> de <span class="math-inline">500 dm²</span>.</li>
        </ul>`,
      answer: code,
      explanation: `7×7=49 → <strong>7</strong> · (3×4)÷2 = <strong>6</strong> · 72÷9 = <strong>8</strong> · 500 dm² = <strong>5</strong> m² → Code : <strong>7685</strong>.`
    };
    return [act1, act2];
  }
};
