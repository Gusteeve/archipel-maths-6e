/**
 * ============================================================================
 * ÎLE 4 — DISTANCES, CERCLES ET DISQUES
 * Programme 6ème (Cycle 3) — Standard V3 : Pioche stratifiée, Fiche Méthode,
 * Coups de pouce progressifs (2 niveaux), Ponton 4 (Choisir / Écrire / Réaliser)
 * et Énigme du Pirate en 2 actes (Carte Bancs de Sable -> Cadenas 4 chiffres).
 * ============================================================================
 */
window.ISLANDS_DATA[4] = {
  voyageTitle: "La Balise d'Alexandrie et le Chenal des Récifs",
  pirateTitle: "Les Cercles des Bancs de Sable : Acte I, localise la bouée M à l'intersection (3 coups de pelle) ; Acte II, déchiffre le code à 4 chiffres (3 essais).",

  methodSheet: `
    <div style="line-height:1.7;">
      <h4 style="color:#0E7490; margin:0 0 8px;">1. Vocabulaire du cercle</h4>
      <ul style="margin:0 0 10px; padding-left:20px;">
        <li>Le <strong>cercle</strong> de centre <span class="math-inline">O</span> et de rayon <span class="math-inline">R</span> est formé de <strong>tous les points situés exactement à la distance R du point O</strong> (<span class="math-inline">OM = R</span>).</li>
        <li>Un <strong>rayon</strong> est un segment reliant le centre <span class="math-inline">O</span> à un point du cercle (ex. <span class="math-inline">[OA]</span>).</li>
        <li>Une <strong>corde</strong> est un segment reliant deux points du cercle (ex. <span class="math-inline">[MN]</span>).</li>
        <li>Un <strong>diamètre</strong> est une corde qui passe par le <strong>centre O</strong> : c’est la plus longue corde du cercle.</li>
      </ul>

      <h4 style="color:#0E7490; margin:14px 0 8px;">2. Relation entre rayon (R) et diamètre (D)</h4>
      <p style="margin:0 0 10px;">Le diamètre vaut toujours le double du rayon, et le rayon vaut la moitié du diamètre :<br>
      <span class="math-inline">D = 2 × R</span> &nbsp;&nbsp;et&nbsp;&nbsp; <span class="math-inline">R = D ÷ 2</span>.<br>
      <em>Exemple :</em> si le diamètre vaut <span class="math-inline">9 cm</span>, alors le rayon vaut <span class="math-inline">9 ÷ 2 = 4,5 cm</span>.</p>

      <h4 style="color:#0E7490; margin:14px 0 8px;">3. Ne pas confondre « cercle » et « disque »</h4>
      <ul style="margin:0; padding-left:20px;">
        <li>Le <strong>cercle</strong> est uniquement le <strong>contour</strong> (points M tels que <span class="math-inline">OM = R</span>).</li>
        <li>Le <strong>disque</strong> est la surface pleine : il contient le contour <strong>et</strong> tout l’intérieur (points M tels que <span class="math-inline">OM ≤ R</span>).</li>
        <li><em>Attention :</em> un point situé sur le contour (<span class="math-inline">OM = R</span>) appartient <strong>à la fois</strong> au cercle et au disque !</li>
      </ul>
    </div>
  `,

  generators: {
    // ========================================================================
    // PONTON 1 — AUTOMATISMES DIRECTS (Minuteur souple 08:00, sans coup de pouce)
    // ========================================================================

    vocabulaireCercleDirect() {
      const svg = SVGTools.geometryFigure({
        width: 420, height: 240,
        circles: [{ cx: 210, cy: 120, r: 85, color: '#0E7490' }],
        segments: [
          { x1: 210, y1: 120, x2: 295, y2: 120, color: '#0284C7', noEndTicks: true },
          { x1: 125, y1: 120, x2: 295, y2: 120, color: '#132A3E', noEndTicks: true, dashed: true },
          { x1: 150, y1: 60, x2: 270, y2: 60, color: '#D97706', noEndTicks: true }
        ],
        points: [
          { x: 210, y: 120, label: 'O', dy: 20, color: '#0E7490' },
          { x: 125, y: 120, label: 'A', dx: -14, dy: 5 },
          { x: 295, y: 120, label: 'B', dx: 14, dy: 5 },
          { x: 150, y: 60, label: 'M', dx: -14, dy: -4, color: '#D97706' },
          { x: 270, y: 60, label: 'N', dx: 14, dy: -4, color: '#D97706' }
        ]
      });

      const bank = [
        {
          seg: '[MN]',
          ans: 'Une corde du cercle (qui n’est pas un diamètre)',
          distractors: [
            'Un diamètre du cercle',
            'Un rayon du cercle',
            'Le centre du cercle'
          ],
          expl: `Les points M et N sont sur le cercle, mais le segment [MN] ne passe pas par le centre O : c’est une <strong>corde</strong>.`
        },
        {
          seg: '[OB]',
          ans: 'Un rayon du cercle',
          distractors: [
            'Un diamètre du cercle',
            'Une corde du cercle',
            'Un arc de cercle'
          ],
          expl: `Le segment [OB] relie le centre O à un point B du cercle : c’est un <strong>rayon</strong>.`
        },
        {
          seg: '[AB]',
          ans: 'Un diamètre du cercle',
          distractors: [
            'Un rayon du cercle',
            'Une corde qui ne passe pas par le centre',
            'La médiatrice du cercle'
          ],
          expl: `Le segment [AB] relie deux points du cercle en passant par le centre O : c’est un <strong>diamètre</strong>.`
        }
      ];
      const item = MathFmt.pick(bank);

      return {
        id: `I4_P1_VOC_${item.seg}`,
        skillId: 'I4_VOCABULAIRE_CERCLE',
        skillLabel: 'Identifier rayon, diamètre et corde sur un cercle',
        prompt: `Observe le cercle de centre <strong>O</strong> ci-dessous. Que représente le segment <span class="math-inline">${item.seg}</span> ?`,
        svgHtml: svg,
        inputType: 'choice',
        choices: MathFmt.shuffle([item.ans, ...item.distractors]),
        answer: item.ans,
        displayAnswer: item.ans,
        explanation: item.expl
      };
    },

    rayonDiametreDirect() {
      const findDiam = MathFmt.randInt(0, 1) === 0;
      if (findDiam) {
        const r = MathFmt.randInt(3, 14);
        const d = r * 2;
        return {
          id: `I4_P1_RD_D_${r}`,
          skillId: 'I4_RAYON_DIAMETRE',
          skillLabel: 'Calculer le diamètre d’un cercle connaissant son rayon',
          prompt: `Un cercle a pour <strong>rayon</strong> <span class="math-inline">R = ${r} cm</span>.<br>Quelle est la longueur de son <strong>diamètre</strong> (en cm) ?`,
          inputType: 'number',
          keypad: 'number',
          unitSuffix: 'cm',
          answer: String(d),
          displayAnswer: `${d} cm`,
          explanation: `Le diamètre est le double du rayon : <span class="math-inline">D = 2 × ${r} = <strong>${d} cm</strong></span>.`
        };
      } else {
        const r = MathFmt.randInt(4, 15);
        const d = r * 2;
        return {
          id: `I4_P1_RD_R_${d}`,
          skillId: 'I4_RAYON_DIAMETRE',
          skillLabel: 'Calculer le rayon d’un cercle connaissant son diamètre',
          prompt: `Un cercle a pour <strong>diamètre</strong> <span class="math-inline">D = ${d} cm</span>.<br>Quelle est la longueur de son <strong>rayon</strong> (en cm) ?`,
          inputType: 'number',
          keypad: 'number',
          unitSuffix: 'cm',
          answer: String(r),
          displayAnswer: `${r} cm`,
          explanation: `Le rayon est la moitié du diamètre : <span class="math-inline">R = ${d} ÷ 2 = <strong>${r} cm</strong></span>.`
        };
      }
    },

    comparaisonDistanceRayonDirect() {
      const r = MathFmt.randInt(5, 9);
      const mode = MathFmt.randInt(0, 2);
      if (mode === 0) {
        return {
          id: `I4_P1_COMP_ON_${r}`,
          skillId: 'I4_CERCLE_DISQUE',
          skillLabel: 'Situer un point par rapport à un cercle et un disque',
          prompt: `Soit <span class="math-inline">(C)</span> le cercle de centre <strong>O</strong> et de rayon <span class="math-inline">${r} cm</span>.<br>Sachant que <span class="math-inline">OA = ${r} cm</span>, où se situe le point <strong>A</strong> ?`,
          inputType: 'choice',
          choices: MathFmt.shuffle([
            'Sur le cercle (C) (et donc aussi dans le disque)',
            'Strictement à l’intérieur du cercle (C)',
            'À l’extérieur du disque de centre O',
            'Au centre O du cercle'
          ]),
          answer: 'Sur le cercle (C) (et donc aussi dans le disque)',
          displayAnswer: 'Sur le cercle (C)',
          explanation: `Comme <span class="math-inline">OA = ${r} cm = R</span>, le point A est situé exactement <strong>sur le cercle (C)</strong>.`
        };
      } else if (mode === 1) {
        const oa = r - 2;
        return {
          id: `I4_P1_COMP_IN_${r}_${oa}`,
          skillId: 'I4_CERCLE_DISQUE',
          skillLabel: 'Situer un point à l’intérieur d’un disque',
          prompt: `Soit <span class="math-inline">(D)</span> le disque de centre <strong>O</strong> et de rayon <span class="math-inline">${r} cm</span>.<br>Sachant que <span class="math-inline">OB = ${oa} cm</span>, quelle affirmation est exacte ?`,
          inputType: 'choice',
          choices: MathFmt.shuffle([
            'B appartient au disque (D), strictement à l’intérieur du cercle',
            'B appartient au cercle de centre O et de rayon ' + r + ' cm',
            'B n’appartient pas au disque (D)',
            'B est un diamètre du disque (D)'
          ]),
          answer: 'B appartient au disque (D), strictement à l’intérieur du cercle',
          displayAnswer: 'B est à l’intérieur du disque (D)',
          explanation: `Comme <span class="math-inline">OB = ${oa} cm &lt; ${r} cm</span>, le point B est <strong>à l’intérieur du disque (D)</strong> (mais pas sur le cercle).`
        };
      } else {
        const oc = r + 2;
        return {
          id: `I4_P1_COMP_OUT_${r}_${oc}`,
          skillId: 'I4_CERCLE_DISQUE',
          skillLabel: 'Identifier un point extérieur à un disque',
          prompt: `Soit <span class="math-inline">(D)</span> le disque de centre <strong>O</strong> et de rayon <span class="math-inline">${r} cm</span>.<br>Sachant que <span class="math-inline">OC = ${oc} cm</span>, quelle affirmation est exacte ?`,
          inputType: 'choice',
          choices: MathFmt.shuffle([
            'C est à l’extérieur du disque (D) (C ∉ (D))',
            'C appartient au disque (D)',
            'C appartient au cercle de centre O et de rayon ' + r + ' cm',
            'C est le milieu d’un rayon'
          ]),
          answer: 'C est à l’extérieur du disque (D) (C ∉ (D))',
          displayAnswer: 'C est à l’extérieur du disque (D)',
          explanation: `Comme <span class="math-inline">OC = ${oc} cm &gt; ${r} cm</span>, le point C est situé <strong>à l’extérieur du disque (D)</strong>.`
        };
      }
    },

    plusLongueCordeDirect() {
      const r = MathFmt.randInt(4, 9);
      const d = r * 2;
      return {
        id: `I4_P1_MAXCORDE_${r}`,
        skillId: 'I4_VOCABULAIRE_CERCLE',
        skillLabel: 'Connaître la longueur maximale d’une corde d’un cercle',
        prompt: `Un cercle a pour rayon <span class="math-inline">${r} cm</span>.<br>Quelle est la longueur maximale possible (en cm) pour une <strong>corde</strong> tracée dans ce cercle ?`,
        inputType: 'number',
        keypad: 'number',
        unitSuffix: 'cm',
        answer: String(d),
        displayAnswer: `${d} cm`,
        explanation: `La plus longue corde d’un cercle est un <strong>diamètre</strong> : elle mesure donc <span class="math-inline">2 × ${r} = <strong>${d} cm</strong></span>.`
      };
    },

    lectureFigureCercleDisqueDirect() {
      const svg = SVGTools.geometryFigure({
        width: 420, height: 240,
        circles: [{ cx: 210, cy: 120, r: 80, fill: 'rgba(14, 116, 144, 0.12)', color: '#0E7490' }],
        points: [
          { x: 210, y: 120, label: 'O', dy: 20, color: '#0E7490' },
          { x: 175, y: 95, label: 'E', dy: -12, color: '#16A34A' },
          { x: 290, y: 120, label: 'F', dx: 14, dy: 5, color: '#0284C7' },
          { x: 330, y: 75, label: 'G', dx: 14, dy: 5, color: '#DC2626' }
        ]
      });

      return {
        id: 'I4_P1_FIG_CD',
        skillId: 'I4_CERCLE_DISQUE',
        skillLabel: 'Lire l’appartenance au cercle et au disque sur une figure',
        prompt: `Sur la figure ci-dessous, le cercle <span class="math-inline">(C)</span> a pour centre <strong>O</strong>. Quel point appartient <strong>au cercle (C)</strong> ?`,
        svgHtml: svg,
        inputType: 'choice',
        choices: MathFmt.shuffle(['Le point F', 'Le point E', 'Le point G', 'Le point O']),
        answer: 'Le point F',
        displayAnswer: 'Le point F',
        explanation: `Seul le point <strong>F</strong> est situé sur le contour bleu du cercle <span class="math-inline">(C)</span> (E est à l’intérieur, G est à l’extérieur, et O est le centre).`
      };
    },

    // ========================================================================
    // PONTON 2 — APPROFONDISSEMENT & PIÈGES (2 coups de pouce progressifs)
    // ========================================================================

    cercleVsDisqueBordPiege() {
      const r = MathFmt.randInt(4, 11);
      const ans = 'Vrai : le disque contient aussi tous les points du cercle (son bord)';
      const trap = 'Faux : un point du cercle est sur le bord, donc il n’est pas dans le disque';

      return {
        id: `I4_P2_BORD_${r}`,
        skillId: 'I4_CERCLE_DISQUE',
        skillLabel: 'Comprendre que tout point du cercle appartient aussi au disque',
        prompt: `Un point <strong>M</strong> appartient au <strong>cercle</strong> de centre O et de rayon <span class="math-inline">${r} cm</span>.<br>Affirmation : <em>« Le point M appartient aussi au <strong>disque</strong> de centre O et de rayon ${r} cm. »</em> Est-ce vrai ou faux ?`,
        inputType: 'choice',
        choices: MathFmt.shuffle([
          ans,
          trap,
          'Faux : le disque ne contient que le centre O',
          'Vrai uniquement si M est un diamètre'
        ]),
        answer: ans,
        displayAnswer: ans,
        hints: [
          `Un point M est sur le cercle lorsque <span class="math-inline">OM = ${r} cm</span>.`,
          `Le disque rassemble tous les points vérifiant <span class="math-inline">OM ≤ ${r} cm</span> (inférieur <strong>ou égal</strong> à ${r} cm) : le bord en fait donc partie !`
        ],
        explanation: `<strong>Vrai !</strong> Le disque de centre O et de rayon ${r} cm contient tous les points M tels que <span class="math-inline">OM ≤ ${r} cm</span> : le contour (le cercle) est donc inclus dans le disque.`,
        diagnose(raw) {
          if (raw === trap) {
            return `Piège classique ! Contrairement au langage courant, en mathématiques le <strong>disque</strong> inclut sa frontière (<span class="math-inline">OM ≤ R</span>).`;
          }
          return null;
        }
      };
    },

    ensemblePointsDistance() {
      const r = MathFmt.randInt(3, 8);
      const isDisk = MathFmt.randInt(0, 1) === 0;
      const cond = isDisk ? `OM ≤ ${r} cm` : `OM = ${r} cm`;
      const ans = isDisk
        ? `Le disque de centre O et de rayon ${r} cm`
        : `Le cercle de centre O et de rayon ${r} cm`;

      return {
        id: `I4_P2_ENS_${r}_${isDisk}`,
        skillId: 'I4_CERCLE_DISQUE',
        skillLabel: 'Caractériser un cercle ou un disque comme ensemble de points',
        prompt: `Soit <strong>O</strong> un point fixé du plan. Quel est l’ensemble de <strong>tous les points M</strong> qui vérifient <span class="math-inline">${cond}</span> ?`,
        inputType: 'choice',
        choices: MathFmt.shuffle([
          `Le cercle de centre O et de rayon ${r} cm`,
          `Le disque de centre O et de rayon ${r} cm`,
          `La médiatrice du segment [OM]`,
          `Le cercle de centre O et de diamètre ${r} cm`
        ]),
        answer: ans,
        displayAnswer: ans,
        hints: [
          'Regarde le signe : le signe « = » signifie à distance exacte (le contour seul), tandis que « ≤ » signifie à distance inférieure ou égale (intérieur + contour).',
          isDisk
            ? `Comme <span class="math-inline">OM ≤ ${r} cm</span> autorise tous les points intérieurs jusqu'à ${r} cm, c’est le <strong>disque</strong>.`
            : `Comme <span class="math-inline">OM = ${r} cm</span> impose une distance fixe de ${r} cm autour de O, c’est le <strong>cercle</strong>.`
        ],
        explanation: `L’ensemble des points M vérifiant <span class="math-inline">${cond}</span> est <strong>${ans}</strong>.`
      };
    },

    intersectionDeuxCercles() {
      const ab = MathFmt.randInt(6, 10);
      const ra = MathFmt.randInt(4, 7);
      const rb = MathFmt.randInt(4, 7);
      const perim = ab + ra + rb;

      const svg = SVGTools.geometryFigure({
        width: 460, height: 240,
        circles: [
          { cx: 175, cy: 145, r: 75, color: '#0E7490', dashed: true },
          { cx: 285, cy: 145, r: 65, color: '#D97706', dashed: true }
        ],
        segments: [
          { x1: 175, y1: 145, x2: 285, y2: 145, label: `${ab} cm`, labelPos: { x: 230, y: 168 }, noEndTicks: true },
          { x1: 175, y1: 145, x2: 236, y2: 101, color: '#0E7490', noEndTicks: true },
          { x1: 285, y1: 145, x2: 236, y2: 101, color: '#D97706', noEndTicks: true }
        ],
        points: [
          { x: 175, y: 145, label: 'A', dx: -14, dy: 5, color: '#0E7490' },
          { x: 285, y: 145, label: 'B', dx: 14, dy: 5, color: '#D97706' },
          { x: 236, y: 101, label: 'M', dy: -12, color: '#DC2626' }
        ]
      });

      return {
        id: `I4_P2_INTER_${ab}_${ra}_${rb}`,
        skillId: 'I4_RAYON_DIAMETRE',
        skillLabel: 'Utiliser les rayons de deux cercles sécants',
        prompt: `On trace le cercle de centre <strong>A</strong> et de rayon <span class="math-inline">${ra} cm</span>, et le cercle de centre <strong>B</strong> et de rayon <span class="math-inline">${rb} cm</span>, avec <span class="math-inline">AB = ${ab} cm</span>.<br>Les deux cercles se coupent en un point <strong>M</strong>. Calcule le <strong>périmètre du triangle ABM</strong> (en cm) :`,
        svgHtml: svg,
        inputType: 'number',
        keypad: 'number',
        unitSuffix: 'cm',
        answer: String(perim),
        displayAnswer: `${perim} cm`,
        hints: [
          `Comme M appartient au cercle de centre A et de rayon ${ra} cm, on connaît la longueur <span class="math-inline">AM = ${ra} cm</span>. De même pour <span class="math-inline">BM</span> !`,
          `Additionne les trois côtés du triangle ABM : <span class="math-inline">AB + AM + BM = ${ab} + ${ra} + ${rb}</span>.`
        ],
        explanation: `• M est sur le cercle de centre A → <span class="math-inline">AM = ${ra} cm</span>.<br>• M est sur le cercle de centre B → <span class="math-inline">BM = ${rb} cm</span>.<br>• Périmètre de ABM : <span class="math-inline">${ab} + ${ra} + ${rb} = <strong>${perim} cm</strong></span>.`
      };
    },

    diametreDecimauxPiege() {
      const oddD = MathFmt.pick([7, 9, 11, 13, 15]);
      const rVal = oddD / 2;
      const rStr = MathFmt.formatDec(rVal);

      return {
        id: `I4_P2_DDEC_${oddD}`,
        skillId: 'I4_RAYON_DIAMETRE',
        skillLabel: 'Calculer un rayon décimal à partir d’un diamètre impair',
        prompt: `Un cercle a pour <strong>diamètre</strong> <span class="math-inline">${oddD} cm</span>.<br>Quelle est la longueur exacte de son <strong>rayon</strong> (en cm) ?`,
        inputType: 'number',
        keypad: 'decimal',
        unitSuffix: 'cm',
        answer: rStr,
        displayAnswer: `${rStr} cm`,
        hints: [
          `Le rayon est la moitié du diamètre : pose la division <span class="math-inline">${oddD} ÷ 2</span>.`,
          `<span class="math-inline">${oddD} ÷ 2 = <strong>${rStr} cm</strong></span>.`
        ],
        explanation: `<span class="math-inline">R = ${oddD} ÷ 2 = <strong>${rStr} cm</strong></span>.`
      };
    },

    positionRelativePiegeDiametre() {
      const d = MathFmt.pick([10, 12, 14, 16]);
      const r = d / 2;
      const om = r + 1; // r < om < d ! Piège : l'élève compare om à d au lieu de r
      const ans = `À l’extérieur du disque`;
      const trap = `Strictement à l’intérieur du disque`;

      return {
        id: `I4_P2_PIEGED_${d}_${om}`,
        skillId: 'I4_CERCLE_DISQUE',
        skillLabel: 'Comparer une distance au rayon (et non au diamètre)',
        prompt: `Un disque a pour <strong>diamètre</strong> <span class="math-inline">${d} cm</span> et pour centre <strong>O</strong>.<br>Sachant que <span class="math-inline">OM = ${om} cm</span>, où se situe le point <strong>M</strong> ?`,
        inputType: 'choice',
        choices: MathFmt.shuffle([
          ans,
          trap,
          `Sur le cercle (bord du disque)`,
          `Au centre O du disque`
        ]),
        answer: ans,
        displayAnswer: ans,
        hints: [
          `Attention : l’énoncé donne le <strong>diamètre</strong> (${d} cm), alors qu’on compare toujours la distance OM au <strong>rayon</strong> !`,
          `Calcule d’abord le rayon <span class="math-inline">R = ${d} ÷ 2 = <strong>${r} cm</strong></span>, puis compare <span class="math-inline">OM = ${om} cm</span> à ${r} cm.`
        ],
        explanation: `Le rayon du disque vaut <span class="math-inline">${d} ÷ 2 = <strong>${r} cm</strong></span>. Comme <span class="math-inline">OM = ${om} cm &gt; ${r} cm</span>, le point M est <strong>à l'extérieur du disque</strong>.`,
        diagnose(raw) {
          if (raw === trap) {
            return `Piège du diamètre ! Tu as comparé OM (${om} cm) au <strong>diamètre</strong> (${d} cm) au lieu de le comparer au <strong>rayon</strong> (${r} cm) !`;
          }
          return null;
        }
      };
    },

    cordeImpossiblePiege() {
      const r = MathFmt.randInt(4, 7);
      const d = r * 2;
      const asked = d + 1;
      const ans = `Non, car la plus longue corde (le diamètre) mesure ${d} cm`;

      return {
        id: `I4_P2_IMP_${r}_${asked}`,
        skillId: 'I4_VOCABULAIRE_CERCLE',
        skillLabel: 'Vérifier si une corde donnée peut exister dans un cercle',
        prompt: `Peut-on tracer une <strong>corde</strong> de longueur <span class="math-inline">${asked} cm</span> dans un cercle de <strong>rayon</strong> <span class="math-inline">${r} cm</span> ?`,
        inputType: 'choice',
        choices: MathFmt.shuffle([
          ans,
          `Oui, car ${asked} cm est une corde inclinée`,
          `Oui, car le rayon vaut ${r} cm`,
          `Non, car une corde doit mesurer moins de ${r} cm`
        ]),
        answer: ans,
        displayAnswer: ans,
        hints: [
          `Quelle est la longueur maximale possible pour un segment reliant deux points d’un cercle de rayon ${r} cm ?`,
          `Un diamètre mesure <span class="math-inline">2 × ${r} = <strong>${d} cm</strong></span> : aucune corde ne peut dépasser ${d} cm !`
        ],
        explanation: `<strong>Non !</strong> Dans un cercle de rayon ${r} cm, le diamètre mesure <span class="math-inline">2 × ${r} = <strong>${d} cm</strong></span>. Aucune corde ne peut mesurer ${asked} cm.`
      };
    },

    cerclesAlignesDistance() {
      const r1 = MathFmt.randInt(4, 7);
      const r2 = MathFmt.randInt(3, 6);
      const ob = r1 + r2;

      return {
        id: `I4_P2_ALIGN_${r1}_${r2}`,
        skillId: 'I4_RAYON_DIAMETRE',
        skillLabel: 'Calculer une distance entre points alignés sur deux cercles',
        prompt: `Les points <strong>O, A, B</strong> sont alignés dans cet ordre.<br>• Le cercle <span class="math-inline">(C₁)</span> de centre <strong>O</strong> passe par <strong>A</strong> et a pour rayon <span class="math-inline">${r1} cm</span>.<br>• Le cercle <span class="math-inline">(C₂)</span> de centre <strong>A</strong> passe par <strong>B</strong> et a pour diamètre <span class="math-inline">${r2 * 2} cm</span>.<br>Calcule la longueur <span class="math-inline">OB</span> (en cm) :`,
        inputType: 'number',
        keypad: 'number',
        unitSuffix: 'cm',
        answer: String(ob),
        displayAnswer: `${ob} cm`,
        hints: [
          `A appartient au cercle de centre O et de rayon ${r1} cm, donc <span class="math-inline">OA = ${r1} cm</span>. Calcule ensuite le rayon AB du cercle (C₂).`,
          `<span class="math-inline">AB = ${r2 * 2} ÷ 2 = ${r2} cm</span>. Comme O, A, B sont alignés dans cet ordre, additionne <span class="math-inline">OA + AB</span>.`
        ],
        explanation: `<span class="math-inline">OA = ${r1} cm</span> et <span class="math-inline">AB = ${r2 * 2} ÷ 2 = ${r2} cm</span>. Comme A ∈ [OB], <span class="math-inline">OB = ${r1} + ${r2} = <strong>${ob} cm</strong></span>.`
      };
    },

    couronneCirculaire() {
      const r1 = MathFmt.randInt(3, 5);
      const r2 = r1 + MathFmt.randInt(3, 5);
      const ans = `${r1} cm < OM < ${r2} cm`;

      return {
        id: `I4_P2_COUR_${r1}_${r2}`,
        skillId: 'I4_CERCLE_DISQUE',
        skillLabel: 'Traduire une zone annulaire par un encadrement de distance',
        prompt: `Un point <strong>M</strong> est situé strictement <strong>à l’extérieur</strong> du disque de centre O et de rayon <span class="math-inline">${r1} cm</span>, mais strictement <strong>à l’intérieur</strong> du cercle de centre O et de rayon <span class="math-inline">${r2} cm</span>.<br>Quel encadrement vérifie la distance <span class="math-inline">OM</span> ?`,
        inputType: 'choice',
        choices: MathFmt.shuffle([
          ans,
          `OM < ${r1} cm`,
          `OM > ${r2} cm`,
          `${r1 * 2} cm < OM < ${r2 * 2} cm`
        ]),
        answer: ans,
        displayAnswer: ans,
        hints: [
          `Être à l’extérieur du premier disque signifie <span class="math-inline">OM &gt; ${r1} cm</span>.`,
          `Être à l’intérieur du second cercle signifie <span class="math-inline">OM &lt; ${r2} cm</span> : réunis les deux conditions en un encadrement.`
        ],
        explanation: `On a à la fois <span class="math-inline">OM &gt; ${r1} cm</span> et <span class="math-inline">OM &lt; ${r2} cm</span>, soit <span class="math-inline"><strong>${ans}</strong></span>.`
      };
    }
  },

  generateStage1() {
    const g = this.generators;
    return [
      g.vocabulaireCercleDirect.bind(g),
      g.rayonDiametreDirect.bind(g),
      g.comparaisonDistanceRayonDirect.bind(g),
      g.plusLongueCordeDirect.bind(g),
      g.lectureFigureCercleDisqueDirect.bind(g),
      g.rayonDiametreDirect.bind(g)
    ];
  },

  generateStage2() {
    const g = this.generators;
    return [
      g.cercleVsDisqueBordPiege.bind(g),
      g.ensemblePointsDistance.bind(g),
      g.intersectionDeuxCercles.bind(g),
      g.diametreDecimauxPiege.bind(g),
      g.positionRelativePiegeDiametre.bind(g),
      g.cordeImpossiblePiege.bind(g),
      g.cerclesAlignesDistance.bind(g),
      g.couronneCirculaire.bind(g)
    ];
  },

  generateSpiralPool(count) {
    const g = this.generators;
    const fns = [
      g.vocabulaireCercleDirect, g.rayonDiametreDirect, g.comparaisonDistanceRayonDirect,
      g.plusLongueCordeDirect, g.cercleVsDisqueBordPiege,
      g.positionRelativePiegeDiametre, g.intersectionDeuxCercles
    ];
    return App.buildStratifiedDeck(fns.map(fn => fn.bind(g)), count);
  },

  // ==========================================================================
  // PONTON 4 — LE VOYAGE : LA BALISE D'ALEXANDRIE & LE CHENAL DES RÉCIFS
  // (Croquis nautique unique + Choisir / Écrire / Réaliser le calcul)
  // ==========================================================================
  generateStage4() {
    const diamRecif = MathFmt.pick([11, 13, 15, 17]); // km impair -> rayon décimal R = 5,5 ; 6,5 ; 7,5 ; 8,5
    const rRecif = diamRecif / 2;
    const rRecifStr = MathFmt.formatDec(rRecif);

    const rPortee = Math.ceil(rRecif) + MathFmt.randInt(4, 7); // portée max du phare (entier)
    const widthCrown = +(rPortee - rRecif).toFixed(1);

    // 3 balises candidates : B1 (à l'intérieur : R - 1,5), B2 (sur le bord : R), B3 (sûre : R + 2)
    const dB1 = +(rRecif - 1.5).toFixed(1);
    const dB2 = rRecif;
    const dB3 = +(rRecif + 2).toFixed(1);

    // Route de contournement par B3 : tronçon 1 (AB3) + tronçon 2 (B3P) + marge
    const leg1 = MathFmt.randInt(12, 18);
    const leg2 = MathFmt.randInt(14, 22);
    const marge = 1.5;
    const detourTotal = +(leg1 + leg2 + marge).toFixed(1);
    const detourTotalStr = MathFmt.formatDec(detourTotal);

    // Données parasites du bulletin maritime
    const towerHeight = MathFmt.randInt(42, 58);
    const radioFreq = MathFmt.pick([156.8, 161.9, 162.0]);

    const chartSvg = SVGTools.geometryFigure({
      width: 500, height: 245,
      circles: [
        { cx: 230, cy: 130, r: 102, color: '#0E7490', dashed: true },
        { cx: 230, cy: 130, r: 62, fill: 'rgba(220, 38, 38, 0.12)', color: '#DC2626' }
      ],
      segments: [
        { x1: 168, y1: 130, x2: 292, y2: 130, color: '#DC2626', dashed: true, label: `D = ${diamRecif} km`, labelPos: { x: 230, y: 152 }, noEndTicks: true }
      ],
      points: [
        { x: 230, y: 130, label: 'O (Phare)', dy: -12, color: '#132A3E' },
        { x: 268, y: 102, label: `B₁ (${MathFmt.formatDec(dB1)} km)`, dx: 42, dy: -4, color: '#DC2626' },
        { x: 182, y: 90, label: `B₂ (${MathFmt.formatDec(dB2)} km)`, dx: -44, dy: -6, color: '#D97706' },
        { x: 312, y: 168, label: `B₃ (${MathFmt.formatDec(dB3)} km)`, dx: 46, dy: 8, color: '#16A34A' }
      ]
    });

    const bulletinCard = `
      <div style="background:#FFFBEB; border:1.5px solid #D97706; border-radius:10px; padding:10px 12px; margin:8px 0; font-size:0.9rem; color:#132A3E;">
        <strong>📡 Bulletin maritime — Phare d'Alexandrie (Tour : ${towerHeight} m · Canal VHF ${MathFmt.formatDec(radioFreq)} MHz) :</strong><br>
        • <strong>Zone interdite des récifs (disque rouge) :</strong> centre <strong>O</strong> et <strong>diamètre D = ${diamRecif} km</strong>.<br>
        • <strong>Portée lumineuse maximale (cercle bleu) :</strong> centre <strong>O</strong> et <strong>rayon R<sub>max</sub> = ${rPortee} km</strong>.<br>
        • <strong>Itinéraire de contournement par B₃ :</strong> tronçon <span class="math-inline">AB₃ = ${leg1} km</span>, tronçon <span class="math-inline">B₃P = ${leg2} km</span>, marge de sécurité <span class="math-inline">1,5 km</span>.
      </div>
    `;

    const rightChoiceP3 = `${leg1} + ${leg2} + 1,5`;

    return [
      // PALIER 1 : Calcul du rayon de sécurité à partir du diamètre impair
      {
        id: `I4_VOY_1_${diamRecif}`,
        skillId: 'I4_RAYON_DIAMETRE',
        skillLabel: 'Palier 1/5 — Déterminer le rayon de la zone des récifs',
        storyContext: '🗼 <strong>Le Voyage — La Balise d’Alexandrie (Palier 1/5) :</strong> Avant d’engager le navire de nuit, détermine le rayon exact du disque dangereux des récifs.',
        prompt: `${bulletinCard}Quel est le <strong>rayon de sécurité R</strong> (en km) de la zone circulaire des récifs ?`,
        svgHtml: chartSvg,
        inputType: 'number',
        keypad: 'decimal',
        unitSuffix: 'km',
        answer: rRecifStr,
        displayAnswer: `${rRecifStr} km`,
        hints: [
          `Ignore la hauteur de la tour (${towerHeight} m) et la fréquence radio. Le bulletin indique le <strong>diamètre</strong> <span class="math-inline">D = ${diamRecif} km</span>.`,
          `Le rayon est la moitié du diamètre : <span class="math-inline">R = ${diamRecif} ÷ 2 = <strong>${rRecifStr} km</strong></span>.`
        ],
        explanation: `Le rayon vaut la moitié du diamètre : <span class="math-inline">R = ${diamRecif} ÷ 2 = <strong>${rRecifStr} km</strong></span>.`
      },

      // PALIER 2 : Prise de décision sur schéma (choisir la balise sûre)
      {
        id: `I4_VOY_2_${rRecifStr}`,
        skillId: 'I4_CERCLE_DISQUE',
        skillLabel: 'Palier 2/5 — Choisir la balise située hors du disque dangereux',
        storyContext: `🧭 <strong>La Balise d’Alexandrie (Palier 2/5) :</strong> Tu sais maintenant que le disque dangereux des récifs a pour rayon <span class="math-inline">R = ${rRecifStr} km</span> (tout point à distance <span class="math-inline">≤ ${rRecifStr} km</span> est dangereux).`,
        prompt: `Observe les trois balises sur le croquis coté. Quelle est <strong>l’unique balise sûre</strong> située strictement à l’extérieur du disque des récifs ?`,
        svgHtml: chartSvg,
        inputType: 'choice',
        choices: MathFmt.shuffle([
          `La balise B₃`,
          `La balise B₁`,
          `La balise B₂`,
          `Les trois balises sont sûres`
        ]),
        answer: `La balise B₃`,
        displayAnswer: `La balise B₃ (${MathFmt.formatDec(dB3)} km)`,
        hints: [
          `Une balise est sûre si sa distance au phare O est <strong>strictement supérieure</strong> au rayon <span class="math-inline">${rRecifStr} km</span> (attention : B₂ est sur le contour, donc encore dans le disque !).`,
          `Compare les trois distances à ${rRecifStr} km : seule <strong>B₃</strong> (<span class="math-inline">${MathFmt.formatDec(dB3)} km</span>) dépasse ${rRecifStr} km.`
        ],
        explanation: `• B₁ (<span class="math-inline">${MathFmt.formatDec(dB1)} km &lt; ${rRecifStr} km</span>) est dans les récifs.<br>• B₂ (<span class="math-inline">${MathFmt.formatDec(dB2)} km = ${rRecifStr} km</span>) est sur le bord du disque.<br>• Seule <strong>B₃</strong> (<span class="math-inline">${MathFmt.formatDec(dB3)} km &gt; ${rRecifStr} km</span>) est strictement à l'extérieur.`
      },

      // PALIER 3 : Modalité A — CHOISIR LE BON CALCUL
      {
        id: `I4_VOY_3_${leg1}_${leg2}`,
        skillId: 'I4_RAYON_DIAMETRE',
        skillLabel: 'Palier 3/5 — Choisir le bon calcul de contournement',
        storyContext: '⛵ <strong>La Balise d’Alexandrie (Palier 3/5) :</strong> Le navire contourne les récifs en passant par la balise <strong>B₃</strong>.',
        prompt: `${bulletinCard}Parmi ces quatre expressions, <strong>choisis le bon calcul</strong> qui donne la distance totale parcourue (en km) pour l'itinéraire de contournement par B₃ :`,
        inputType: 'choice',
        choices: MathFmt.shuffle([
          rightChoiceP3,
          `${leg1} + ${leg2} + ${diamRecif}`,
          `2 × (${leg1} + ${leg2})`,
          `${leg1} + ${leg2} + ${towerHeight}`
        ]),
        answer: rightChoiceP3,
        displayAnswer: rightChoiceP3,
        hints: [
          'Relis la dernière ligne du bulletin maritime : relève uniquement les deux tronçons AB₃, B₃P et la marge de sécurité.',
          `Additionne les trois distances : <span class="math-inline">${leg1} + ${leg2} + 1,5</span>.`
        ],
        explanation: `On additionne les deux tronçons et la marge de sécurité : <span class="math-inline"><strong>${rightChoiceP3}</strong></span>.`
      },

      // PALIER 4 : Modalité C — RÉALISER LE CALCUL AFFICHÉ
      {
        id: `I4_VOY_4_${detourTotalStr}`,
        skillId: 'I4_RAYON_DIAMETRE',
        skillLabel: 'Palier 4/5 — Réaliser le calcul affiché',
        storyContext: '📏 <strong>La Balise d’Alexandrie (Palier 4/5) :</strong> L’expression validée à l’étape précédente s’affiche ci-dessous.',
        prompt: `Réalise le calcul affiché pour obtenir la distance totale du détour (en km) :<br><span class="math-inline">${rightChoiceP3} = ?</span>`,
        inputType: 'number',
        keypad: 'decimal',
        unitSuffix: 'km',
        answer: detourTotalStr,
        displayAnswer: `${detourTotalStr} km`,
        hints: [
          `Additionne d'abord les deux entiers <span class="math-inline">${leg1} + ${leg2} = ${leg1 + leg2}</span>.`,
          `<span class="math-inline">${leg1 + leg2} + 1,5 = <strong>${detourTotalStr} km</strong></span>.`
        ],
        explanation: `<span class="math-inline">${leg1} + ${leg2} + 1,5 = ${leg1 + leg2} + 1,5 = <strong>${detourTotalStr} km</strong></span>.`
      },

      // PALIER 5 : Modalité B — ÉCRIRE LE CALCUL À FAIRE (Largeur de la couronne navigable)
      {
        id: `I4_VOY_5_${rPortee}_${rRecifStr}`,
        skillId: 'I4_CERCLE_DISQUE',
        skillLabel: 'Palier 5/5 — Écrire le calcul de la largeur du chenal navigable',
        storyContext: `🌊 <strong>La Balise d’Alexandrie (Palier 5/5) :</strong> Le chenal navigable éclairé est la <strong>couronne</strong> comprise entre le cercle des récifs (rayon <span class="math-inline">R = ${rRecifStr} km</span>) et le cercle de portée maximale du phare (rayon <span class="math-inline">R<sub>max</sub> = ${rPortee} km</span>).`,
        prompt: `<strong>Écris le calcul à faire</strong> (avec les signes opératoires, sans le calculer) pour obtenir la <strong>largeur</strong> (en km) de ce chenal navigable entre les deux cercles :`,
        svgHtml: chartSvg,
        inputType: 'expression',
        keypad: 'expression',
        mustContain: [String(rPortee), rRecifStr],
        answer: `${rPortee} − ${rRecifStr}`,
        displayAnswer: `${rPortee} − ${rRecifStr}`,
        hints: [
          `Sur un même rayon issu de O, la largeur de la bande entre les deux cercles est la différence entre le grand rayon (${rPortee} km) et le petit rayon (${rRecifStr} km).`,
          `Utilise la touche <strong>−</strong> du pavé : écris <span class="math-inline">${rPortee} − ${rRecifStr}</span>.`
        ],
        explanation: `La largeur de la couronne navigable est la différence des deux rayons : <span class="math-inline"><strong>${rPortee} − ${rRecifStr}</strong></span> (soit ${MathFmt.formatDec(widthCrown)} km).`
      }
    ];
  },

  // ==========================================================================
  // ÉPREUVE 5 (BONUS) — L'ÉNIGME DU PIRATE EN 2 ACTES (Bancs de Sable -> Cadenas)
  // ==========================================================================
  generateStage5() {
    const rA = MathFmt.randInt(6, 9);   // Rayon du cercle (C_A) en km
    const rB = MathFmt.randInt(5, 8);   // Rayon du disque (D_B) en km
    const distAB = MathFmt.randInt(8, 12); // Distance AB en km
    const diamA = rA * 2;               // 2 chiffres (12 à 18)
    const perimABM = distAB + rA + rB;  // 2 chiffres (19 à 29)
    const code = `${diamA}${perimABM}`;

    // Carte Thème 4 (Bancs de Sable & Épave) — AUCUN cercle pré-tracé !
    // Phare A(195, 215), Phare B(395, 185), AB = 202.2 px
    // Gabarits de rayons affichés en haut à gauche pour le compas : R_A = 125 px, R_B = 115 px
    // Intersection Nord exacte : (291, 135) [dA = 125.0, dB = 115.4] ; Sud : (310, 263) ; sur [AB] à R_A : (319, 196)
    const buoys = [
      { id: 'B1',  label: 'B1',  x: 290, y: 62,  diag: 'Cette bouée est trop loin au Nord : mesure au compas, AM > R_A et BM > R_B !' },
      { id: 'B2',  label: 'B2',  x: 310, y: 263, diag: 'Cette bouée vérifie bien AM = R_A et BM ≤ R_B, mais elle est au SUD de (AB) alors que l’indice indique au NORD !' },
      { id: 'B3',  label: 'B3',  x: 285, y: 175, diag: 'Piège ! Cette bouée est dans le disque (D_B) (BM ≤ R_B), mais elle est strictement à l’INTÉRIEUR du cercle (C_A) (AM < R_A) au lieu d’être SUR le cercle !' },
      { id: 'B4',  label: 'B4',  x: 319, y: 196, diag: 'Cette bouée vérifie bien AM = R_A et BM ≤ R_B, mais elle est sur le segment [AB] (alignée avec A et B) !' },
      { id: 'B5',  label: 'B5',  x: 221, y: 93,  diag: 'Cette bouée est bien sur le cercle de centre A et de rayon R_A, mais elle est beaucoup trop loin de B (hors du disque D_B) !' },
      { id: 'B6',  label: 'B6',  x: 391, y: 70,  diag: 'Cette bouée est à distance R_B de B, mais bien trop loin de A (hors du cercle C_A) !' },
      { id: 'B7',  label: 'B7',  x: 291, y: 135, diag: null }, // BONNE RÉPONSE : AM = R_A et BM = R_B (donc ∈ D_B), au Nord de (AB)
      { id: 'B8',  label: 'B8',  x: 475, y: 95,  diag: 'Cette bouée est trop à l’Est : elle est hors du cercle (C_A) et hors du disque (D_B).' },
      { id: 'B9',  label: 'B9',  x: 110, y: 295, diag: 'Cette bouée est au Sud-Ouest, hors du disque (D_B).' },
      { id: 'B10', label: 'B10', x: 485, y: 275, diag: 'Cette bouée est au Sud-Est, hors des deux zones.' },
      { id: 'B11', label: 'B11', x: 348, y: 128, diag: 'Cette bouée est bien dans le disque (D_B), mais elle est à l’extérieur du cercle (C_A) (AM > R_A) !' },
      { id: 'B12', label: 'B12', x: 235, y: 278, diag: 'Cette bouée est au Sud de (AB) et à l’intérieur de (C_A).' }
    ];

    const gabaritSvg = `
      <g>
        <rect x="30" y="26" width="174" height="60" rx="8" fill="rgba(255,253,248,0.95)" stroke="#B45309" stroke-width="1.4"/>
        <text x="117" y="40" text-anchor="middle" font-family="Lexend, sans-serif" font-size="10" font-weight="800" fill="#132A3E">🧭 Gabarits (Compas)</text>
        <line x1="40" y1="54" x2="165" y2="54" stroke="#0E7490" stroke-width="2.6"/>
        <line x1="40" y1="49" x2="40" y2="59" stroke="#0E7490" stroke-width="2.2"/>
        <line x1="165" y1="49" x2="165" y2="59" stroke="#0E7490" stroke-width="2.2"/>
        <text x="174" y="58" font-family="Lexend, sans-serif" font-size="11" font-weight="800" fill="#0E7490">R_A</text>
        <line x1="40" y1="74" x2="155" y2="74" stroke="#D97706" stroke-width="2.6"/>
        <line x1="40" y1="69" x2="40" y2="79" stroke="#D97706" stroke-width="2.2"/>
        <line x1="155" y1="69" x2="155" y2="79" stroke="#D97706" stroke-width="2.2"/>
        <text x="164" y="78" font-family="Lexend, sans-serif" font-size="11" font-weight="800" fill="#D97706">R_B</text>
      </g>
    `;

    const mapSvg = SVGTools.treasureMap({
      theme: 4,
      width: 600,
      height: 340,
      segments: [
        { x1: 195, y1: 215, x2: 395, y2: 185, color: '#132A3E', dashed: true }
      ],
      landmarks: [
        { x: 195, y: 215, label: 'A', color: '#0E7490' },
        { x: 395, y: 185, label: 'B', color: '#D97706' }
      ],
      customSvg: gabaritSvg,
      targets: buoys.map(b => ({
        id: b.id,
        label: b.label,
        display: `Bouée ${b.label}`,
        x: b.x,
        y: b.y
      }))
    });

    const diagMap = {};
    buoys.forEach(b => { if (b.diag) diagMap[b.id] = b.diag; });

    return [
      // ACTE I : Localiser la bouée M sur la carte (3 coups de pelle)
      {
        id: `I4_PIR_ACT1_${code}`,
        skillId: 'I4_CERCLE_DISQUE',
        skillLabel: 'Énigme du Pirate · Acte I : Intersection d’un cercle et d’un disque au compas',
        storyContext: '🏴‍☠️ <strong>Les Cercles des Bancs de Sable — Acte I : La Carte (3 coups de pelle) :</strong> Ouvre <strong>🔍 Agrandir &amp; Tracer (Compas)</strong>, prends l’écartement des gabarits <strong>R<sub>A</sub></strong> et <strong>R<sub>B</sub></strong> en haut à gauche, puis trace les arcs depuis <strong>A</strong> et <strong>B</strong> !',
        prompt: `Le coffre est amarré à l’unique bouée <strong>M</strong> qui vérifie les trois conditions suivantes :<br>
          <strong>• Condition 1 :</strong> <span class="math-inline">M</span> est <strong>sur</strong> le cercle <span class="math-inline">(C<sub>A</sub>)</span> de centre A et de rayon <span class="math-inline">R<sub>A</sub></span> (<span class="math-inline">AM = R<sub>A</sub></span>).<br>
          <strong>• Condition 2 :</strong> <span class="math-inline">M</span> appartient au disque <span class="math-inline">(D<sub>B</sub>)</span> de centre B et de rayon <span class="math-inline">R<sub>B</sub></span> (<span class="math-inline">BM ≤ R<sub>B</sub></span>).<br>
          <strong>• Condition 3 :</strong> M n’est pas alignée avec A et B, et se trouve au <strong>Nord</strong> (au-dessus) de <span class="math-inline">(AB)</span>.<br>
          Clique sur la bonne bouée :`,
        svgHtml: mapSvg,
        inputType: 'interactive',
        answer: 'B7',
        displayAnswer: 'Bouée B7',
        diagnoseTarget(clickedId) {
          return diagMap[clickedId] || null;
        },
        hint: 'Dans 🔍 Agrandir & Tracer, règle le compas sur la longueur du segment bleu R_A puis pique en A pour tracer le cercle (C_A) ; fais de même avec R_B depuis B.',
        progressiveHints: [
          'La condition 1 impose AM = R_A (élimine B3 qui est à l’intérieur et B11 qui est trop loin de A). La condition 3 élimine B4 (sur [AB]) et B2 (au Sud).',
          'Au Nord de (AB), l’arc de centre A (rayon R_A) et l’arc de centre B (rayon R_B) se coupent exactement sur la <strong>bouée B7</strong>. Clique dessus !'
        ],
        explanation: `Au Nord de (AB), le seul point situé à la fois sur le cercle <span class="math-inline">(C<sub>A</sub>)</span> (<span class="math-inline">AM = R<sub>A</sub></span>) et dans le disque <span class="math-inline">(D<sub>B</sub>)</span> (<span class="math-inline">BM ≤ R<sub>B</sub></span>) est la <strong>bouée B7</strong> !`
      },

      // ACTE II : Déverrouiller le cadenas à 4 chiffres (3 essais)
      {
        id: `I4_PIR_ACT2_${code}`,
        skillId: 'I4_RAYON_DIAMETRE',
        skillLabel: 'Énigme du Pirate · Acte II : Déverrouiller le cadenas à 4 chiffres',
        storyContext: `💰 <strong>Les Cercles des Bancs de Sable — Acte II : Le Cadenas (3 essais) :</strong> Tu as remonté le coffre à la bouée <strong>M (B7)</strong> !`,
        prompt: `Sur le parchemin, on lit : <span class="math-inline">AB = ${distAB} km</span>, le cercle bleu <span class="math-inline">(C<sub>A</sub>)</span> a pour rayon <span class="math-inline">R<sub>A</sub> = ${rA} km</span> et la bouée <strong>M</strong> se trouve sur le cercle frontière du disque doré de rayon <span class="math-inline">R<sub>B</sub> = ${rB} km</span>.<br>
          Compose le <strong>code à 4 chiffres</strong> du cadenas en accolant :<br>
          <strong>1.</strong> Le <strong>diamètre</strong> du cercle bleu <span class="math-inline">(C<sub>A</sub>)</span> (en km) ;<br>
          <strong>2.</strong> Suivi du <strong>périmètre du triangle ABM</strong> (en km).`,
        inputType: 'number',
        keypad: 'number',
        answer: code,
        displayAnswer: `${code} (Diamètre = ${diamA} km et Périmètre ABM = ${perimABM} km)`,
        hint: `Diamètre de (C_A) = 2 × R_A. Comme M est sur les deux cercles, AM = R_A et BM = R_B.`,
        progressiveHints: [
          `Calcule d'abord le diamètre : <span class="math-inline">D<sub>A</sub> = 2 × ${rA} = <strong>${diamA} km</strong></span>.`,
          `Calcule ensuite le périmètre du triangle ABM : <span class="math-inline">${distAB} + ${rA} + ${rB} = <strong>${perimABM} km</strong></span>. Accole <strong>${diamA}</strong> et <strong>${perimABM}</strong> !`
        ],
        explanation: `• Diamètre de <span class="math-inline">(C<sub>A</sub>)</span> : <span class="math-inline">2 × ${rA} = <strong>${diamA} km</strong></span>.<br>
          • Périmètre de ABM : <span class="math-inline">${distAB} + ${rA} + ${rB} = <strong>${perimABM} km</strong></span>.<br>
          En accolant les deux nombres, le code du cadenas est <strong>${code}</strong> !`
      }
    ];
  }
};
