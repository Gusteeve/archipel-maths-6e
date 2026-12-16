/**
 * ============================================================================
 * ÎLE 13 — SYMÉTRIE AXIALE
 * Programme 6ème (Cycle 3, 2025-2026) — Cours Yvan Monka (Maths & Tiques) &
 * Cahier Sésamath 6e. Standard V3 : Pioche stratifiée, Fiche Méthode,
 * Coups de pouce progressifs (2 niveaux), Ponton 4 (Choisir / Écrire / Réaliser)
 * et Énigme du Pirate en 2 actes (Lagon -> Cadenas 4 chiffres).
 * ============================================================================
 */
window.ISLANDS_DATA[13] = {
  voyageTitle: "Le Miroir du Lagon et le Pavillon Symétrique",
  pirateTitle: "Le Reflet du Détroit : Acte I, localise le symétrique exact du phare par rapport à l'axe oblique (3 coups de pelle) ; Acte II, compose le code à 4 chiffres (3 essais).",

  methodSheet: `
    <div style="line-height:1.7;">
      <h4 style="color:#0E7490; margin:0 0 8px;">1. Figures symétriques par rapport à une droite (d)</h4>
      <p style="margin:0 0 10px;">Deux figures sont <strong>symétriques par rapport à une droite (d)</strong> (l'<em>axe de symétrie</em>) si elles se superposent parfaitement lorsqu'on <strong>plie la feuille</strong> le long de (d).</p>

      <h4 style="color:#0E7490; margin:14px 0 8px;">2. Symétrique d'un point (lien avec la médiatrice)</h4>
      <p style="margin:0 0 10px;">Le point <strong>A'</strong> est le symétrique du point <strong>A</strong> par rapport à la droite <strong>(d)</strong> lorsque <strong>(d) est la médiatrice du segment [AA']</strong>, c'est-à-dire :<br>
      • La droite <span class="math-inline">(AA')</span> est <strong>perpendiculaire</strong> à <span class="math-inline">(d)</span> ;<br>
      • <span class="math-inline">(d)</span> coupe <span class="math-inline">[AA']</span> en son <strong>milieu</strong> (même distance de chaque côté).<br>
      • Si un point M est situé <strong>sur l'axe (d)</strong>, son symétrique est <strong>lui-même</strong> (<span class="math-inline">M' = M</span>).</p>

      <h4 style="color:#0E7490; margin:14px 0 8px;">3. Propriétés de conservation &amp; axes usuels</h4>
      <ul style="margin:0; padding-left:20px;">
        <li>La symétrie axiale <strong>conserve</strong> : les <strong>longueurs</strong>, l'<strong>alignement</strong>, les <strong>angles</strong>, les <strong>périmètres</strong> et les <strong>aires</strong>.</li>
        <li><strong>Axes de symétrie :</strong> segment = 2 axes (lui-même + sa médiatrice) ; triangle isocèle = 1 ; triangle équilatéral = 3 ; rectangle = 2 ; losange = 2 ; carré = 4 ; cercle = une infinité.</li>
      </ul>
    </div>
  `,

  _gen: {
    axesFiguresUsuelles() {
      const bank = [
        { fig: 'un carré', ans: '4', why: 'Les 2 médiatrices des côtés et les 2 diagonales (4 axes).' },
        { fig: 'un rectangle (non carré)', ans: '2', why: 'Les 2 médiatrices de ses côtés (les diagonales ne sont PAS des axes de symétrie !).' },
        { fig: 'un triangle équilatéral', ans: '3', why: 'Les 3 médiatrices de ses côtés.' },
        { fig: 'un triangle isocèle (non équilatéral)', ans: '1', why: 'La médiatrice de sa base.' },
        { fig: 'un losange (non carré)', ans: '2', why: 'Ses 2 diagonales.' }
      ];
      const it = MathFmt.pick(bank);
      return {
        id: `I13_AXES_${it.ans}_${it.fig.slice(0, 8)}`,
        skillId: 'I13_P1_AXES',
        skillLabel: 'Nombre d’axes de symétrie des figures usuelles',
        inputType: 'number',
        prompt: `Combien d'<strong>axes de symétrie</strong> possède <strong>${it.fig}</strong> ?`,
        answer: it.ans,
        hints: [
          'Imagine que tu plies la figure en deux : dans combien de directions les deux moitiés se superposent-elles exactement ?',
          'Attention au rectangle : ses diagonales ne sont pas des axes de symétrie.'
        ],
        explanation: `${it.fig.charAt(0).toUpperCase() + it.fig.slice(1)} possède <strong>${it.ans}</strong> axe(s) de symétrie : ${it.why}`
      };
    },

    conservationLongueur() {
      const len = MathFmt.pick([4.5, 5.2, 6.8, 7.5, 9, 11.4]);
      return {
        id: `I13_CONSL_${len}`,
        skillId: 'I13_P1_CONS_LEN',
        skillLabel: 'Propriété de conservation des longueurs',
        inputType: 'number',
        unitSuffix: 'cm',
        prompt: `Le segment <span class="math-inline">[A'B']</span> est le symétrique du segment <span class="math-inline">[AB]</span> par rapport à une droite <span class="math-inline">(d)</span>. Sachant que <span class="math-inline">AB = ${MathFmt.formatDec(len)} cm</span>, quelle est la longueur <span class="math-inline">A'B'</span> ?`,
        answer: MathFmt.formatDec(len),
        hints: [
          'Rappelle-toi : la symétrie axiale conserve les longueurs.',
          'Le segment symétrique a exactement la même longueur que le segment de départ.'
        ],
        explanation: `La symétrie axiale conserve les longueurs, donc <span class="math-inline">A'B' = AB = <strong>${MathFmt.formatDec(len)} cm</strong></span>.`
      };
    },

    conservationAngle() {
      const ang = MathFmt.pick([35, 42, 58, 65, 90, 115, 130]);
      return {
        id: `I13_CONSA_${ang}`,
        skillId: 'I13_P1_CONS_ANG',
        skillLabel: 'Propriété de conservation des angles',
        inputType: 'number',
        unitSuffix: '°',
        prompt: `Le triangle <span class="math-inline">A'B'C'</span> est le symétrique du triangle <span class="math-inline">ABC</span> par rapport à <span class="math-inline">(d)</span>. Si <span class="math-inline">∠ABC = ${ang}°</span>, quelle est la mesure de <span class="math-inline">∠A'B'C'</span> ?`,
        answer: String(ang),
        hints: [
          'La symétrie axiale conserve les mesures des angles.',
          '∠A\'B\'C\' a donc exactement la même mesure que ∠ABC.'
        ],
        explanation: `La symétrie axiale conserve les angles, donc <span class="math-inline">∠A'B'C' = <strong>${ang}°</strong></span>.`
      };
    },

    pointSurAxe() {
      return {
        id: 'I13_SUR_AXE',
        skillId: 'I13_P1_SUR_AXE',
        skillLabel: 'Symétrique d’un point appartenant à l’axe',
        inputType: 'choice',
        prompt: `Un point <strong>M</strong> est placé <strong>sur l'axe de symétrie (d)</strong>. Où se situe son symétrique <strong>M'</strong> par rapport à (d) ?`,
        choices: [
          { label: 'M’ est confondu avec M (il ne bouge pas)', value: 'MEME' },
          { label: 'M’ est à 1 cm de l’autre côté de (d)', value: '1CM' },
          { label: 'M’ n’existe pas', value: 'NONE' },
          { label: 'M’ est à l’extrémité de la droite (d)', value: 'EXT' }
        ],
        answer: 'MEME',
        hints: [
          'Si tu plies la feuille exactement sur la droite (d), que fait un point posé sur le pli ?',
          'Un point sur le pli reste exactement au même endroit !'
        ],
        explanation: `Tout point situé sur l'axe de symétrie est son <strong>propre symétrique</strong> (<span class="math-inline">M' = M</span>).`
      };
    },

    symetrieQuadrillageSimple() {
      const patterns = [
        [[2, 2], [3, 2], [3, 3]],
        [[1, 3], [2, 3], [2, 4]],
        [[3, 1], [3, 2], [4, 2]],
        [[2, 4], [3, 4], [4, 3]]
      ];
      const given = MathFmt.pick(patterns);
      const axisCol = 5;
      const expected = given.map(([c, r]) => `${2 * axisCol - 1 - c},${r}`).sort().join(';');
      return {
        id: `I13_GRID_${expected}`,
        skillId: 'I13_P1_GRID',
        skillLabel: 'Construire le symétrique sur quadrillage (axe vertical)',
        inputType: 'interactive',
        prompt: `Clique sur les cases de droite pour colorier le <strong>symétrique</strong> de la figure bleue par rapport à l'axe rouge vertical :`,
        svgHtml: SVGTools.symmetryGrid({ cols: 10, rows: 7, axisCol, givenCells: given }),
        answer: expected,
        hints: [
          'Pour chaque case bleue, compte combien de carreaux la séparent de la ligne rouge.',
          'Reporte exactement le même nombre de carreaux de l’autre côté, sur la même ligne horizontale !'
        ],
        explanation: `Chaque case bleue à distance <span class="math-inline">d</span> de l'axe rouge a son image sur la même ligne horizontale, à la même distance <span class="math-inline">d</span> à droite.`
      };
    },

    lienMediatrice() {
      return {
        id: 'I13_MEDIATRICE_DEF',
        skillId: 'I13_P1_MED',
        skillLabel: 'Lien entre symétrie axiale et médiatrice',
        inputType: 'choice',
        prompt: `Si <strong>B</strong> est le symétrique de <strong>A</strong> par rapport à la droite <strong>(d)</strong>, alors la droite <strong>(d)</strong> est…`,
        choices: [
          { label: 'la médiatrice du segment [AB]', value: 'MED' },
          { label: 'parallèle au segment [AB]', value: 'PAR' },
          { label: 'confondue avec la droite (AB)', value: 'CONF' },
          { label: 'un rayon du cercle de diamètre [AB]', value: 'RAY' }
        ],
        answer: 'MED',
        hints: [
          'Comment est orientée la droite (d) par rapport au segment [AB], et où le coupe-t-elle ?',
          'Elle est perpendiculaire à [AB] et passe par son milieu : c’est la définition exacte de la médiatrice !'
        ],
        explanation: `(d) est perpendiculaire à <span class="math-inline">[AB]</span> et passe par son milieu : c'est la <strong>médiatrice</strong> de <span class="math-inline">[AB]</span>.`
      };
    },

    // --- PONTON 2 ---
    symetrieQuadrillageComplexe() {
      const patterns = [
        [[1, 1], [2, 1], [2, 2], [3, 2], [3, 3]],
        [[2, 1], [3, 1], [4, 2], [3, 3], [2, 3]],
        [[1, 2], [1, 3], [2, 3], [3, 4], [4, 4]],
        [[2, 2], [3, 1], [4, 1], [4, 3], [3, 4]]
      ];
      const given = MathFmt.pick(patterns);
      const axisCol = 5;
      const expected = given.map(([c, r]) => `${2 * axisCol - 1 - c},${r}`).sort().join(';');
      return {
        id: `I13_P2_GRID_${expected}`,
        skillId: 'I13_P2_GRID_CPLX',
        skillLabel: 'Construire une figure symétrique complexe sur quadrillage',
        inputType: 'interactive',
        prompt: `Reproduis le <strong>symétrique complet</strong> (5 cases) de ce pavillon bleu par rapport à l'axe rouge :`,
        svgHtml: SVGTools.symmetryGrid({ cols: 10, rows: 7, axisCol, givenCells: given }),
        answer: expected,
        hints: [
          'Procède ligne par ligne, en vérifiant que tu as bien colorié exactement 5 cases orange.',
          'Une case collée à gauche de l’axe rouge a son symétrique collé à droite de l’axe rouge.'
        ],
        explanation: `On symétrise chacune des 5 cases sur sa propre ligne horizontale en reportant la même distance à l'axe rouge.`
      };
    },

    distancePointAxe() {
      const d = MathFmt.pick([2.5, 3.5, 4, 5.5, 6, 7.5]);
      const ans = +(2 * d).toFixed(1);
      return {
        id: `I13_P2_DIST_${d}`,
        skillId: 'I13_P2_DIST',
        skillLabel: 'Calculer la distance AA’ connaissant la distance à l’axe',
        inputType: 'number',
        unitSuffix: 'cm',
        prompt: `Un point <strong>A</strong> est situé à <span class="math-inline">${MathFmt.formatDec(d)} cm</span> de la droite <span class="math-inline">(d)</span>. Le point <strong>A'</strong> est le symétrique de A par rapport à <span class="math-inline">(d)</span>. Quelle est la longueur <span class="math-inline">AA'</span> ?`,
        answer: MathFmt.formatDec(ans),
        hints: [
          'L’axe (d) coupe le segment [AA’] en son milieu.',
          `A est à ${MathFmt.formatDec(d)} cm de l'axe, et A' est aussi à ${MathFmt.formatDec(d)} cm de l'autre côté.`
        ],
        diagnose(userRaw) {
          const v = parseFloat(String(userRaw).replace(',', '.'));
          if (Math.abs(v - d) < 0.05) return `Attention : ${MathFmt.formatDec(d)} cm est la distance entre A et l'axe, pas entre A et A' ! Pense à multiplier par 2.`;
          return null;
        },
        explanation: `<span class="math-inline">AA' = 2 × ${MathFmt.formatDec(d)} = <strong>${MathFmt.formatDec(ans)} cm</strong></span>.`
      };
    },

    symetriqueCercle() {
      const r = MathFmt.pick([3, 4, 5, 6.5, 8]);
      return {
        id: `I13_P2_CERC_${r}`,
        skillId: 'I13_P2_CERC',
        skillLabel: 'Symétrique d’un cercle (centre et rayon)',
        inputType: 'number',
        unitSuffix: 'cm',
        prompt: `Un cercle de centre <strong>O</strong> et de rayon <span class="math-inline">${MathFmt.formatDec(r)} cm</span> a pour symétrique par rapport à <span class="math-inline">(d)</span> un cercle de centre <strong>O'</strong>. Quel est le <strong>diamètre</strong> du cercle symétrique ?`,
        answer: MathFmt.formatDec(+(2 * r).toFixed(1)),
        hints: [
          'Le cercle symétrique a le même rayon que le cercle de départ.',
          'Attention : la question demande le DIAMÈTRE (2 × rayon) !'
        ],
        diagnose(userRaw) {
          const v = parseFloat(String(userRaw).replace(',', '.'));
          if (Math.abs(v - r) < 0.05) return `Tu as donné le rayon (${MathFmt.formatDec(r)} cm), mais on te demande le DIAMÈTRE (× 2) !`;
          return null;
        },
        explanation: `La symétrie conserve le rayon (<span class="math-inline">${MathFmt.formatDec(r)} cm</span>), donc le diamètre vaut <span class="math-inline">2 × ${MathFmt.formatDec(r)} = <strong>${MathFmt.formatDec(+(2 * r).toFixed(1))} cm</strong></span>.`
      };
    },

    diagonaleRectanglePiege() {
      return {
        id: 'I13_P2_DIAG_RECT',
        skillId: 'I13_P2_PIEGE_RECT',
        skillLabel: 'Déjouer le piège de la diagonale du rectangle',
        inputType: 'choice',
        prompt: `Un élève affirme : <em>« Une diagonale d'un rectangle de 8 cm sur 4 cm est un axe de symétrie car elle le partage en deux triangles identiques. »</em> A-t-il raison ?`,
        choices: [
          { label: 'Non : en pliant le long de la diagonale, les sommets ne se superposent pas', value: 'NON' },
          { label: 'Oui : deux moitiés de même aire forment toujours une symétrie axiale', value: 'OUI' }
        ],
        answer: 'NON',
        hints: [
          'Prends une feuille A4 rectangulaire dans ta tête et plie-la suivant sa diagonale : les coins se touchent-ils ?',
          'Les deux triangles sont superposables par demi-tour, mais PAS par pliage !'
        ],
        explanation: `<strong>Faux !</strong> En pliant un rectangle (non carré) selon sa diagonale, les deux sommets opposés ne tombent pas l'un sur l'autre.`
      };
    },

    perimetreFigureSymetrique() {
      const a = MathFmt.pick([5, 6, 7]), b = MathFmt.pick([8, 9, 10]), c = MathFmt.pick([4, 5, 6]);
      const P = a + b + c;
      return {
        id: `I13_P2_PER_${a}_${b}_${c}`,
        skillId: 'I13_P2_PERIM',
        skillLabel: 'Conservation du périmètre par symétrie axiale',
        inputType: 'number',
        unitSuffix: 'cm',
        prompt: `Un triangle <span class="math-inline">EFG</span> a des côtés de <span class="math-inline">${a} cm</span>, <span class="math-inline">${b} cm</span> et <span class="math-inline">${c} cm</span>. Quel est le périmètre de son symétrique <span class="math-inline">E'F'G'</span> par rapport à <span class="math-inline">(d)</span> ?`,
        answer: String(P),
        hints: [
          'La symétrie axiale conserve toutes les longueurs, donc aussi le périmètre.',
          `Additionne ${a} + ${b} + ${c}.`
        ],
        explanation: `La symétrie conserve le périmètre : <span class="math-inline">P = ${a} + ${b} + ${c} = <strong>${P} cm</strong></span>.`
      };
    },

    droitePerpendiculaireAxe() {
      return {
        id: 'I13_P2_DROITE_PERP',
        skillId: 'I13_P2_CONSERV_ALIGN',
        skillLabel: 'Propriété de conservation de l’alignement et du parallélisme',
        inputType: 'choice',
        prompt: `Trois points <strong>A, B et C</strong> sont alignés. Que peut-on affirmer de leurs symétriques <strong>A', B' et C'</strong> par rapport à une droite (d) ?`,
        choices: [
          { label: 'A’, B’ et C’ sont forcément alignés', value: 'ALIGN' },
          { label: 'A’, B’ et C’ forment un triangle rectangle', value: 'TRI' },
          { label: 'Ils sont alignés seulement si (d) est horizontale', value: 'HOR' },
          { label: 'On ne peut pas savoir sans mesurer', value: 'UNK' }
        ],
        answer: 'ALIGN',
        hints: [
          'Le symétrique d’une droite par rapport à un axe est toujours une droite.',
          'La symétrie axiale conserve l’alignement quelle que soit l’orientation de l’axe.'
        ],
        explanation: `La symétrie axiale conserve l'alignement : <strong>A', B' et C' sont toujours alignés</strong>.`
      };
    }
  },

  generateStage1() {
    const g = this._gen;
    return [g.axesFiguresUsuelles, g.conservationLongueur, g.conservationAngle, g.pointSurAxe, g.symetrieQuadrillageSimple, g.lienMediatrice];
  },

  generateStage2() {
    const g = this._gen;
    return [g.symetrieQuadrillageComplexe, g.distancePointAxe, g.symetriqueCercle, g.diagonaleRectanglePiege, g.perimetreFigureSymetrique, g.droitePerpendiculaireAxe];
  },

  generateSpiralPool(n = 6) {
    const g = this._gen;
    return App.buildStratifiedDeck([g.axesFiguresUsuelles, g.conservationLongueur, g.lienMediatrice, g.distancePointAxe, g.symetriqueCercle, g.perimetreFigureSymetrique], n);
  },

  generateStage4() {
    const ctx = "Mission Pavillon : L'équipage doit coudre un grand pavillon symétrique par rapport à son mât vertical (d). Le côté gauche est un triangle ABC rectangle en B avec AB = 60 cm, BC = 80 cm et AC = 100 cm, avec B et C sur le mât (d).";
    return [
      {
        id: 'I13_V_1',
        skillId: 'I13_V_CHOISIR',
        skillLabel: 'Identifier les points invariants sur l’axe',
        storyContext: ctx,
        inputType: 'choice',
        prompt: `<strong>Palier 1 — Choisir :</strong> Comme les points <strong>B</strong> et <strong>C</strong> sont cousus directement sur l'axe <span class="math-inline">(d)</span>, quels sont leurs symétriques <span class="math-inline">B'</span> et <span class="math-inline">C'</span> ?`,
        choices: [
          { label: 'B’ = B et C’ = C (ils ne bougent pas)', value: 'OK' },
          { label: 'B’ est à 60 cm à droite de B', value: 'NO1' },
          { label: 'B’ = C et C’ = B', value: 'NO2' },
          { label: 'Ils n’ont pas de symétrique', value: 'NO3' }
        ],
        answer: 'OK',
        hints: [
          'Que se passe-t-il pour un point situé SUR l’axe de symétrie ?',
          'Il reste à la même place : B’ = B et C’ = C.'
        ],
        explanation: `Un point appartenant à l'axe de symétrie est son propre symétrique : <strong>B' = B</strong> et <strong>C' = C</strong>.`
      },
      {
        id: 'I13_V_2',
        skillId: 'I13_V_DIST',
        skillLabel: 'Calculer l’envergure totale AA’',
        storyContext: ctx,
        inputType: 'number',
        unitSuffix: 'cm',
        prompt: `<strong>Palier 2 — Réaliser :</strong> Sachant que <span class="math-inline">(AB) ⊥ (d)</span> et que <span class="math-inline">AB = 60 cm</span>, quelle est la largeur totale <span class="math-inline">AA'</span> du pavillon déplié ?`,
        answer: '120',
        hints: [
          'A est à 60 cm à gauche de l’axe, donc A’ est à 60 cm à droite.',
          'AA’ = 60 + 60.'
        ],
        explanation: `<span class="math-inline">AA' = 2 × 60 = <strong>120 cm</strong></span>.`
      },
      {
        id: 'I13_V_3',
        skillId: 'I13_V_CONS',
        skillLabel: 'Utiliser la conservation des longueurs',
        storyContext: ctx,
        inputType: 'number',
        unitSuffix: 'cm',
        prompt: `<strong>Palier 3 — Réaliser :</strong> Quelle est la longueur du bord oblique symétrique <span class="math-inline">A'C</span> (sachant que <span class="math-inline">AC = 100 cm</span>) ?`,
        answer: '100',
        hints: [
          'Le segment [A’C] est le symétrique du segment [AC].',
          'La symétrie axiale conserve les longueurs.'
        ],
        explanation: `La symétrie conserve les longueurs : <span class="math-inline">A'C = AC = <strong>100 cm</strong></span>.`
      },
      {
        id: 'I13_V_4',
        skillId: 'I13_V_ECRIRE',
        skillLabel: 'Écrire l’expression du périmètre du pavillon complet ACA’',
        storyContext: ctx,
        inputType: 'expression',
        prompt: `<strong>Palier 4 — Écrire :</strong> Le grand pavillon déplié est le triangle isocèle <span class="math-inline">CAA'</span> de côtés <span class="math-inline">100 cm</span>, <span class="math-inline">100 cm</span> et <span class="math-inline">120 cm</span>. Écris l'expression de son périmètre (sans le signe =).`,
        answer: '100+100+120',
        hints: [
          'Additionne les trois côtés extérieurs du grand triangle CAA’.',
          'Attention : le mât [BC] est à l’intérieur, il ne fait pas partie du contour extérieur !'
        ],
        explanation: `Périmètre extérieur : <span class="math-inline"><strong>100 + 100 + 120</strong></span> (ou <span class="math-inline">2 × 100 + 120</span>).`
      },
      {
        id: 'I13_V_5',
        skillId: 'I13_V_CONC',
        skillLabel: 'Conclure le périmètre en cm',
        storyContext: ctx,
        inputType: 'number',
        unitSuffix: 'cm',
        prompt: `<strong>Palier 5 — Conclure :</strong> Quelle longueur totale de ruban doré (en <strong>cm</strong>) faut-il pour border tout le tour du grand pavillon <span class="math-inline">CAA'</span> ?`,
        answer: '320',
        hints: [
          'Calcule 100 + 100 + 120.'
        ],
        explanation: `<span class="math-inline">100 + 100 + 120 = <strong>320 cm</strong></span> (soit <span class="math-inline">3,20 m</span>).`
      }
    ];
  },

  generateStage5() {
    // Acte I : Axe diagonal à 45° sur grille carrée (dx=dy=52) — pas de giveaway vertical trivial !
    // Grille 7x5 : col 0..6, row 0..4. Axe diagonal passant par (1,0) -> (5,4) (c - r = 1)
    // Phare P en (1,3) -> (c=1, r=3). Symétrique par rapport à c - r = 1 :
    // c' = r + 1 = 4, r' = c - 1 = 0 => (4,0) !
    // Vérif : milieu = (2.5, 1.5), 2.5 - 1.5 = 1 (sur l'axe!). Vecteur PP' = (+3, -3), orthogonal à (+1, +1) !
    const x0 = 110, y0 = 60, step = 56;
    const pt = (c, r) => ({ x: x0 + c * step, y: y0 + r * step });
    const ax1 = pt(1, 0), ax2 = pt(5, 4);
    const P = pt(1, 3); // B4
    const targets = [
      { id: 'E1', label: 'E1', ...pt(4, 0) }, // BONNE RÉPONSE (symétrique orthogonal!)
      { id: 'F4', label: 'F4', ...pt(5, 3) }, // Piège horizontal
      { id: 'B1', label: 'B1', ...pt(1, 0) }, // Piège sur l'axe
      { id: 'D2', label: 'D2', ...pt(3, 1) }, // Piège trop proche
      { id: 'F2', label: 'F2', ...pt(5, 1) }, // Piège décalé
      { id: 'E3', label: 'E3', ...pt(4, 2) }  // Piège milieu
    ];
    const act1 = {
      id: 'I13_PIRATE_ACT1',
      skillId: 'I13_PIRATE_MAP',
      skillLabel: 'Énigme du Pirate — Symétrique par axe oblique',
      storyContext: "🏴‍☠️ Acte I : L'axe de symétrie rouge est oblique (en diagonale des carreaux) ! Attention aux pièges horizontaux : plie la carte le long de la ligne rouge.",
      inputType: 'interactive',
      prompt: `Le coffre est placé au <strong>symétrique exact du Phare P</strong> par rapport à l'<strong>axe rouge oblique (d)</strong>. Clique sur la bonne balise (utilise l'outil Table à tracer si besoin) !`,
      svgHtml: SVGTools.treasureMap({
        theme: 1,
        grid: { cols: 7, rows: 5, x0, y0, dx: step, dy: step, colLabels: ['A','B','C','D','E','F','G'], rowLabels: ['1','2','3','4','5'] },
        lines: [{ x1: ax1.x - 24, y1: ax1.y - 24, x2: ax2.x + 24, y2: ax2.y + 24, color: '#DC2626', dashed: false }],
        landmarks: [{ x: P.x, y: P.y, label: 'Phare P', color: '#0E7490' }],
        targets
      }),
      answer: 'E1',
      explanation: `Pour un axe en diagonale à 45°, on trace la <strong>perpendiculaire</strong> (l'autre diagonale, vers le haut-droite) : on compte 1,5 diagonale jusqu'à l'axe puis 1,5 diagonale de l'autre côté → balise <strong>E1</strong> !`
    };

    const c1 = 4; // axes du carré
    const c2 = 2; // axes du rectangle non carré
    const c3 = 3; // axes du triangle équilatéral
    const c4 = MathFmt.pick([6, 8]); // distance AA' si A à c4/2 de l'axe
    const code = `${c1}${c2}${c3}${c4}`;
    const act2 = {
      id: `I13_PIRATE_ACT2_${code}`,
      skillId: 'I13_PIRATE_CODE',
      skillLabel: 'Énigme du Pirate — Cadenas Symétrie',
      storyContext: "🔐 Acte II : Le cadenas du Lagon demande les propriétés exactes de la symétrie axiale.",
      inputType: 'number',
      padlock: true,
      prompt: `Déverrouille le code à <strong>4 chiffres</strong> :
        <ul style="margin:8px 0 0; padding-left:20px; line-height:1.7;">
          <li><strong>Chiffre 1 :</strong> Le nombre d'axes de symétrie d'un <strong>carré</strong>.</li>
          <li><strong>Chiffre 2 :</strong> Le nombre d'axes de symétrie d'un <strong>rectangle</strong> (non carré).</li>
          <li><strong>Chiffre 3 :</strong> Le nombre d'axes de symétrie d'un <strong>triangle équilatéral</strong>.</li>
          <li><strong>Chiffre 4 :</strong> La distance <span class="math-inline">AA'</span> (en cm) si A est à <span class="math-inline">${c4 / 2} cm</span> de l'axe (d).</li>
        </ul>`,
      answer: code,
      explanation: `Carré = <strong>4</strong> · Rectangle = <strong>2</strong> · Triangle équilatéral = <strong>3</strong> · AA' = 2 × ${c4 / 2} = <strong>${c4}</strong> → Code : <strong>${code}</strong>.`
    };
    return [act1, act2];
  }
};
