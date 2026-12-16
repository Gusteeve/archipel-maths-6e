/**
 * ============================================================================
 * ÎLE 19 — SOLIDES, VOLUMES ET REPÉRAGE
 * Programme 6ème (Cycle 3, 2025-2026) — Cours Yvan Monka (Maths & Tiques) &
 * Cahier Sésamath 6e. Standard V3 : Pioche stratifiée, Fiche Méthode,
 * Coups de pouce progressifs (2 niveaux), Ponton 4 (Choisir / Écrire / Réaliser)
 * et Énigme du Pirate en 2 actes (Atoll -> Cadenas 4 chiffres).
 * ============================================================================
 */
window.ISLANDS_DATA[19] = {
  voyageTitle: "La Cale du Galion, les Caisses et le Trésor Final",
  pirateTitle: "Le Grand Trésor de l'Archipel : Acte I, suis l'algorithme de déplacements sur la carte pour trouver le coffre final (3 coups de pelle) ; Acte II, compose le code final à 4 chiffres (3 essais).",

  methodSheet: `
    <div style="line-height:1.7;">
      <h4 style="color:#0E7490; margin:0 0 8px;">1. Pavé droit (parallélépipède rectangle) et Cube</h4>
      <ul style="margin:0 0 10px; padding-left:20px;">
        <li>Un <strong>pavé droit</strong> possède <strong>6 faces</strong> rectangulaires, <strong>12 arêtes</strong> et <strong>8 sommets</strong>.</li>
        <li>Un <strong>cube</strong> est un pavé droit particulier dont les <strong>6 faces sont des carrés</strong> identiques (toutes ses arêtes ont la même longueur).</li>
        <li>Un <strong>patron</strong> est le dessin à plat qui, une fois plié, permet de reconstruire le solide sans chevauchement.</li>
      </ul>

      <h4 style="color:#0E7490; margin:14px 0 8px;">2. Volume d'un pavé droit et conversions</h4>
      <p style="margin:0 0 10px;">• <strong>Volume d'un pavé droit :</strong> <span class="math-inline"><strong>V = Longueur × largeur × hauteur</strong></span>.<br>
      • <strong>Volume d'un cube d'arête c :</strong> <span class="math-inline"><strong>V = c × c × c</strong></span>.<br>
      • <strong>Correspondance volumes / contenances :</strong> <span class="math-inline"><strong>1 dm³ = 1 L</strong></span> et <span class="math-inline"><strong>1 m³ = 1 000 dm³ = 1 000 L</strong></span>.</p>

      <h4 style="color:#0E7490; margin:14px 0 8px;">3. Repérage et algorithme de déplacement</h4>
      <p style="margin:0;">Sur un quadrillage (comme dans Scratch), on suit les instructions <strong>dans l'ordre exact</strong> (avancer de N cases, tourner à gauche/droite ou suivre Nord/Sud/Est/Ouest).</p>
    </div>
  `,

  _gen: {
    facesAretesSommets() {
      const bank = [
        { q: 'de faces', ans: '6' },
        { q: 'd’arêtes', ans: '12' },
        { q: 'de sommets', ans: '8' }
      ];
      const it = MathFmt.pick(bank);
      const sol = MathFmt.pick(['un pavé droit', 'un cube']);
      return {
        id: `I19_FAS_${it.ans}_${sol.slice(0, 6)}`,
        skillId: 'I19_P1_FAS',
        skillLabel: 'Connaître faces, arêtes et sommets du pavé droit et du cube',
        inputType: 'number',
        prompt: `Combien <strong>${sol}</strong> possède-t-il <strong>${it.q}</strong> ?`,
        answer: it.ans,
        hints: [
          'Imagine une boîte à chaussures ou un dé à jouer.',
          '6 faces, 8 sommets (4 en haut + 4 en bas) et 12 arêtes (4 en haut + 4 en bas + 4 verticales).'
        ],
        explanation: `Un cube ou un pavé droit possède toujours <strong>6 faces</strong>, <strong>8 sommets</strong> et <strong>12 arêtes</strong> → ici <strong>${it.ans}</strong>.`
      };
    },

    empilementCubes() {
      const stacks = [
        { grid: [[2, 1], [1, 1]], tot: 5 },
        { grid: [[3, 1], [2, 1]], tot: 7 },
        { grid: [[2, 2], [2, 1]], tot: 7 },
        { grid: [[3, 2], [1, 1]], tot: 7 },
        { grid: [[2, 2, 1], [1, 1, 1]], tot: 8 },
        { grid: [[3, 2], [2, 2]], tot: 9 }
      ];
      const it = MathFmt.pick(stacks);
      return {
        id: `I19_STACK_${JSON.stringify(it.grid)}`,
        skillId: 'I19_P1_STACK',
        skillLabel: 'Déterminer un volume par comptage de cubes unités',
        inputType: 'number',
        unitSuffix: 'cm³',
        prompt: `Chaque petit cube a un volume de <span class="math-inline">1 cm³</span> (tous les cubes cachés sous une colonne sont présents). Quel est le <strong>volume</strong> de cet assemblage ?`,
        svgHtml: SVGTools.cubeStack({ grid: it.grid }),
        answer: String(it.tot),
        hints: [
          'Compte colonne par colonne (ou étage par étage) sans oublier les cubes cachés dessous !',
          'Additionne la hauteur de chaque pile.'
        ],
        explanation: `En additionnant chaque colonne de cubes, on obtient <strong>${it.tot} cubes</strong>, soit un volume de <strong>${it.tot} cm³</strong>.`
      };
    },

    volumePaveDroitSimple() {
      const L = MathFmt.pick([4, 5, 6, 8, 10]);
      const l = MathFmt.pick([2, 3, 4]);
      const h = MathFmt.pick([2, 3, 5]);
      const V = L * l * h;
      return {
        id: `I19_PAVE_${L}_${l}_${h}`,
        skillId: 'I19_P1_PAVE',
        skillLabel: 'Calculer le volume d’un pavé droit',
        inputType: 'number',
        unitSuffix: 'cm³',
        prompt: `Calcule le <strong>volume</strong> d'un pavé droit de longueur <span class="math-inline">${L} cm</span>, largeur <span class="math-inline">${l} cm</span> et hauteur <span class="math-inline">${h} cm</span> :`,
        answer: String(V),
        hints: [
          'Volume du pavé droit = Longueur × largeur × hauteur.',
          `Calcule ${L} × ${l} × ${h}.`
        ],
        explanation: `<span class="math-inline">V = ${L} × ${l} × ${h} = <strong>${V} cm³</strong></span>.`
      };
    },

    volumeCube() {
      const c = MathFmt.pick([2, 3, 4, 5, 10]);
      const V = c * c * c;
      return {
        id: `I19_CUBE_${c}`,
        skillId: 'I19_P1_CUBE',
        skillLabel: 'Calculer le volume d’un cube',
        inputType: 'number',
        unitSuffix: 'cm³',
        prompt: `Quel est le <strong>volume</strong> d'un cube d'arête <span class="math-inline">${c} cm</span> ?`,
        answer: String(V),
        hints: [
          'Les 3 dimensions du cube sont égales.',
          `Calcule ${c} × ${c} × ${c}.`
        ],
        diagnose(userRaw) {
          const v = parseFloat(String(userRaw).replace(',', '.'));
          if (v === 3 * c) return `Attention : le volume d'un cube n'est PAS 3 × ${c}, mais ${c} × ${c} × ${c} !`;
          if (v === 6 * c * c) return `Tu as calculé l'aire totale des 6 faces (6 × ${c}²) ! Pour le volume, calcule ${c} × ${c} × ${c}.`;
          return null;
        },
        explanation: `<span class="math-inline">V = ${c} × ${c} × ${c} = <strong>${V} cm³</strong></span>.`
      };
    },

    conversionVolumeLitre() {
      const bank = [
        { q: '4 dm³ en litres (L)', ans: '4', u: 'L', exp: '1 dm³ = 1 L, donc 4 dm³ = 4 L.' },
        { q: '2 m³ en litres (L)', ans: '2000', u: 'L', exp: '1 m³ = 1 000 L, donc 2 m³ = 2 000 L.' },
        { q: '1,5 m³ en dm³', ans: '1500', u: 'dm³', exp: '1 m³ = 1 000 dm³, donc 1,5 × 1 000 = 1 500 dm³.' },
        { q: '3 500 L en m³', ans: '3,5', u: 'm³', exp: '3 500 ÷ 1 000 = 3,5 m³.' },
        { q: '1 dm³ en cm³', ans: '1000', u: 'cm³', exp: '1 dm³ = 10 × 10 × 10 = 1 000 cm³.' }
      ];
      const it = MathFmt.pick(bank);
      return {
        id: `I19_CONV_${it.ans}`,
        skillId: 'I19_P1_CONV',
        skillLabel: 'Convertir volumes et contenances (dm³, m³, L)',
        inputType: 'number',
        unitSuffix: it.u,
        prompt: `Convertis <span class="math-inline">${it.q}</span> :`,
        answer: it.ans,
        hints: [
          'Retiens deux clés : 1 dm³ = 1 L et 1 m³ = 1 000 dm³ = 1 000 L.',
          'Pour les volumes, chaque unité change d’un facteur 1 000 (3 zéros par colonne).'
        ],
        explanation: it.exp
      };
    },

    identifierSolide() {
      const bank = [
        { desc: 'Un solide qui possède 6 faces carrées toutes identiques.', ans: 'CUBE' },
        { desc: 'Un solide composé de 2 disques parallèles et d’une surface latérale courbe (comme une boîte de conserve).', ans: 'CYL' },
        { desc: 'Un solide avec une base polygonale et des faces latérales triangulaires qui se rejoignent en un sommet.', ans: 'PYR' },
        { desc: 'Un solide qui possède 6 faces rectangulaires non toutes carrées.', ans: 'PAVE' }
      ];
      const it = MathFmt.pick(bank);
      return {
        id: `I19_SOL_${it.ans}`,
        skillId: 'I19_P1_SOLIDE',
        skillLabel: 'Reconnaître les solides usuels',
        inputType: 'choice',
        prompt: `Quel solide correspond à cette description ?<br>« ${it.desc} »`,
        choices: [
          { label: 'Un cube', value: 'CUBE' },
          { label: 'Un pavé droit', value: 'PAVE' },
          { label: 'Un cylindre de révolution', value: 'CYL' },
          { label: 'Une pyramide', value: 'PYR' }
        ],
        answer: it.ans,
        hints: ['Relis attentivement la forme des faces décrites.'],
        explanation: `Il s'agit de : <strong>${it.ans === 'CUBE' ? 'un cube' : it.ans === 'PAVE' ? 'un pavé droit' : it.ans === 'CYL' ? 'un cylindre de révolution' : 'une pyramide'}</strong>.`
      };
    },

    // --- PONTON 2 ---
    aquariumEnLitres() {
      const L = MathFmt.pick([5, 6, 8]); // en dm
      const l = MathFmt.pick([3, 4]);
      const h = MathFmt.pick([3, 4, 5]);
      const V = L * l * h;
      return {
        id: `I19_P2_AQ_${L}_${l}_${h}`,
        skillId: 'I19_P2_CONTENANCE',
        skillLabel: 'Calculer une contenance en litres à partir de dm',
        inputType: 'number',
        unitSuffix: 'L',
        prompt: `Un réservoir d'eau douce en forme de pavé droit mesure <span class="math-inline">${L} dm</span> de long, <span class="math-inline">${l} dm</span> de large et <span class="math-inline">${h} dm</span> de haut. Combien de <strong>litres</strong> peut-il contenir ?`,
        answer: String(V),
        hints: [
          `Calcule le volume en dm³ : ${L} × ${l} × ${h}.`,
          'Rappelle-toi que 1 dm³ = 1 L !'
        ],
        explanation: `<span class="math-inline">V = ${L} × ${l} × ${h} = ${V} dm³ = <strong>${V} L</strong></span>.`
      };
    },

    longueurTotaleAretes() {
      const L = MathFmt.pick([8, 10, 12]);
      const l = MathFmt.pick([4, 5, 6]);
      const h = MathFmt.pick([3, 4, 5]);
      const ans = 4 * (L + l + h);
      return {
        id: `I19_P2_ARET_${L}_${l}_${h}`,
        skillId: 'I19_P2_ARETES',
        skillLabel: 'Calculer la longueur totale des 12 arêtes d’un pavé droit',
        inputType: 'number',
        unitSuffix: 'cm',
        prompt: `On veut fabriquer l'armature en fil de fer (les 12 arêtes) d'un pavé droit de dimensions <span class="math-inline">${L} cm</span>, <span class="math-inline">${l} cm</span> et <span class="math-inline">${h} cm</span>. Quelle longueur totale de fil faut-il ?`,
        answer: String(ans),
        hints: [
          'Un pavé droit a 4 longueurs, 4 largeurs et 4 hauteurs.',
          `Calcule 4 × (${L} + ${l} + ${h}).`
        ],
        explanation: `<span class="math-inline">4 × (${L} + ${l} + ${h}) = 4 × ${L + l + h} = <strong>${ans} cm</strong></span>.`
      };
    },

    patronCubeValide() {
      return {
        id: 'I19_P2_PATRON',
        skillId: 'I19_P2_PATRON',
        skillLabel: 'Reconnaître un patron valide de cube',
        inputType: 'choice',
        prompt: `Un élève dessine 6 carrés identiques pour fabriquer un patron de cube. Dans quel cas le patron est-il <strong>IMPOSSIBLE</strong> à plier en cube ?`,
        choices: [
          { label: 'Les 6 carrés sont alignés sur une seule grande bande droite', value: 'BANDE' },
          { label: '4 carrés en ligne avec 1 carré au-dessus et 1 carré en dessous (forme de croix)', value: 'CROIX' },
          { label: '3 carrés en escalier décalé de 2 carrés (forme en Z)', value: 'Z' }
        ],
        answer: 'BANDE',
        hints: [
          'Si tu replies une bande de 6 carrés alignés, les faces vont se refermer en tube et se superposer sans fermer les deux côtés !'
        ],
        explanation: `Une bande droite de 6 carrés s'enroule sur elle-même (4 carrés suffisent pour le tour) : <strong>ce n'est pas un patron de cube</strong>.`
      };
    },

    retrouverHauteurPave() {
      const L = MathFmt.pick([5, 6, 8]);
      const l = MathFmt.pick([3, 4, 5]);
      const h = MathFmt.pick([4, 5, 6, 7]);
      const V = L * l * h;
      return {
        id: `I19_P2_INVH_${L}_${l}_${h}`,
        skillId: 'I19_P2_INV_H',
        skillLabel: 'Retrouver la hauteur d’un pavé droit connaissant son volume',
        inputType: 'number',
        unitSuffix: 'cm',
        prompt: `Une caisse en pavé droit a un volume de <span class="math-inline">${V} cm³</span>. Sa base mesure <span class="math-inline">${L} cm</span> sur <span class="math-inline">${l} cm</span>. Quelle est sa <strong>hauteur</strong> ?`,
        answer: String(h),
        hints: [
          `Calcule d'abord l'aire de la base : ${L} × ${l} = ${L * l} cm².`,
          `Divise ensuite le volume (${V}) par l'aire de la base (${L * l}).`
        ],
        explanation: `Aire de la base = <span class="math-inline">${L} × ${l} = ${L * l} cm²</span>. Hauteur = <span class="math-inline">${V} ÷ ${L * l} = <strong>${h} cm</strong></span>.`
      };
    },

    algorithmeDeplacement() {
      return {
        id: 'I19_P2_ALGO_1',
        skillId: 'I19_P2_ALGO',
        skillLabel: 'Suivre un algorithme de déplacement (boucle Répéter)',
        inputType: 'choice',
        prompt: `Un robot marin part d'un point O orienté vers l'<strong>Est</strong>. Il exécute le script :<br><code>Répéter 4 fois : [ Avancer de 50 pas ; Tourner à gauche de 90° ]</code>.<br>Quelle figure trace-t-il ?`,
        choices: [
          { label: 'Un carré de côté 50 pas (et il revient au point O)', value: 'CARRE' },
          { label: 'Un segment de longueur 200 pas', value: 'SEG' },
          { label: 'Un triangle équilatéral de côté 50 pas', value: 'TRI' },
          { label: 'Un rectangle de 50 sur 90 pas', value: 'RECT' }
        ],
        answer: 'CARRE',
        hints: [
          '4 côtés égaux de 50 pas et 4 angles droits de 90°…',
          'Quelle figure possède 4 côtés égaux et 4 angles droits ?'
        ],
        explanation: `4 segments égaux de 50 pas séparés par des angles de 90° forment exactement un <strong>carré</strong> !`
      };
    },

    nombreCubesDansBoite() {
      const L = 10, l = 6, h = 4; // cubes de côté 2 cm -> 5 x 3 x 2 = 30
      return {
        id: 'I19_P2_REMPLIR',
        skillId: 'I19_P2_REMPLIR',
        skillLabel: 'Dénombrer des cubes dans un pavé droit',
        inputType: 'number',
        prompt: `Combien de petits cubes de <strong>2 cm d'arête</strong> peut-on ranger au maximum dans une boîte rectangulaire de <span class="math-inline">10 cm × 6 cm × 4 cm</span> ?`,
        answer: '30',
        hints: [
          'Cherche combien de cubes tiennent dans chaque direction : 10÷2 = 5 en longueur, 6÷2 = 3 en largeur, 4÷2 = 2 en hauteur.',
          'Multiplie ensuite 5 × 3 × 2.'
        ],
        explanation: `En longueur : 5 · en largeur : 3 · en hauteur : 2 → <span class="math-inline">5 × 3 × 2 = <strong>30 cubes</strong></span> (vérif : <span class="math-inline">240 cm³ ÷ 8 cm³ = 30</span>).`
      };
    }
  },

  generateStage1() {
    const g = this._gen;
    return [g.facesAretesSommets, g.empilementCubes, g.volumePaveDroitSimple, g.volumeCube, g.conversionVolumeLitre, g.identifierSolide];
  },

  generateStage2() {
    const g = this._gen;
    return [g.aquariumEnLitres, g.longueurTotaleAretes, g.patronCubeValide, g.retrouverHauteurPave, g.algorithmeDeplacement, g.nombreCubesDansBoite];
  },

  generateSpiralPool(n = 6) {
    const g = this._gen;
    return App.buildStratifiedDeck([g.facesAretesSommets, g.volumePaveDroitSimple, g.volumeCube, g.conversionVolumeLitre, g.aquariumEnLitres, g.retrouverHauteurPave], n);
  },

  generateStage4() {
    const ctx = "Mission Cale du Galion : La cale est un pavé droit de 6 m de long, 4 m de large et 2 m de haut. On veut y charger des caisses cubiques d'arête 1 m et une citerne d'eau de 2 m × 1,5 m × 1 m.";
    return [
      {
        id: 'I19_V_1',
        skillId: 'I19_V_CHOISIR',
        skillLabel: 'Choisir la formule du volume de la cale',
        storyContext: ctx,
        inputType: 'choice',
        prompt: `<strong>Palier 1 — Choisir :</strong> Pour connaître l'espace total (volume) disponible dans la cale (<span class="math-inline">6 m × 4 m × 2 m</span>), quelle formule utilise-t-on ?`,
        choices: [
          { label: 'Longueur × largeur × hauteur', value: 'OK' },
          { label: 'Longueur + largeur + hauteur', value: 'ADD' },
          { label: '2 × (Longueur + largeur)', value: 'PER' },
          { label: 'Longueur × largeur', value: 'AIRE' }
        ],
        answer: 'OK',
        hints: ['Un volume en 3 dimensions multiplie les 3 dimensions (L × l × h).'],
        explanation: `Volume d'un pavé droit = <span class="math-inline">L × l × h</span>.`
      },
      {
        id: 'I19_V_2',
        skillId: 'I19_V_CALE',
        skillLabel: 'Calculer le volume de la cale en m³',
        storyContext: ctx,
        inputType: 'number',
        unitSuffix: 'm³',
        prompt: `<strong>Palier 2 — Réaliser :</strong> Calcule le <strong>volume total</strong> de la cale (<span class="math-inline">6 m × 4 m × 2 m</span>).`,
        answer: '48',
        hints: ['6 × 4 = 24, puis 24 × 2 = ?'],
        explanation: `<span class="math-inline">6 × 4 × 2 = <strong>48 m³</strong></span>.`
      },
      {
        id: 'I19_V_3',
        skillId: 'I19_V_CITERNE',
        skillLabel: 'Convertir le volume de la citerne en litres',
        storyContext: ctx,
        inputType: 'number',
        unitSuffix: 'L',
        prompt: `<strong>Palier 3 — Réaliser :</strong> La citerne d'eau mesure <span class="math-inline">2 m × 1,5 m × 1 m</span>. Quelle est sa contenance en <strong>litres</strong> (rappel : <span class="math-inline">1 m³ = 1 000 L</span>) ?`,
        answer: '3000',
        hints: [
          'Volume en m³ : 2 × 1,5 × 1 = 3 m³.',
          'Multiplie par 1 000 pour convertir en litres.'
        ],
        explanation: `<span class="math-inline">2 × 1,5 × 1 = 3 m³ = <strong>3 000 L</strong></span>.`
      },
      {
        id: 'I19_V_4',
        skillId: 'I19_V_ECRIRE',
        skillLabel: 'Écrire l’expression du volume restant pour les caisses',
        storyContext: ctx,
        inputType: 'expression',
        prompt: `<strong>Palier 4 — Écrire :</strong> La cale mesure <span class="math-inline">48 m³</span> et la citerne occupe <span class="math-inline">3 m³</span>. On laisse aussi <span class="math-inline">5 m³</span> libres pour circuler. Écris l'expression du volume disponible pour les caisses (sans le signe =).`,
        answer: '48-3-5',
        hints: ['Retranche 3 et 5 au volume total 48 : 48 − 3 − 5 ou 48 − (3 + 5).'],
        explanation: `<span class="math-inline"><strong>48 − 3 − 5</strong></span> (ou <span class="math-inline">48 − (3 + 5)</span>).`
      },
      {
        id: 'I19_V_5',
        skillId: 'I19_V_CONC',
        skillLabel: 'Conclure le nombre de caisses de 1 m³',
        storyContext: ctx,
        inputType: 'number',
        unitSuffix: 'caisses',
        prompt: `<strong>Palier 5 — Conclure :</strong> Combien de caisses cubiques de <span class="math-inline">1 m³</span> l'équipage peut-il charger dans l'espace restant ?`,
        answer: '40',
        hints: ['Calcule 48 − 3 − 5.'],
        explanation: `<span class="math-inline">48 − 8 = 40 m³</span>, soit <strong>40 caisses</strong> de <span class="math-inline">1 m³</span>.`
      }
    ];
  },

  generateStage5() {
    // Acte I : Algorithme de déplacement sur grille 8×5
    // Départ en B4 (col 1, row 3) orienté vers le NORD (haut).
    // 1) Avancer de 2 cases (Nord) -> B2 (col 1, row 1)
    // 2) Tourner à DROITE (Est) et avancer de 4 cases -> F2 (col 5, row 1)
    // 3) Tourner à DROITE (Sud) et avancer de 2 cases -> F4 (col 5, row 3)
    // 4) Tourner à DROITE (Ouest) et avancer de 1 case -> E4 (col 4, row 3) => BONNE RÉPONSE !
    const x0 = 76, y0 = 64, dx = 66, dy = 52;
    const pt = (c, r) => ({ x: x0 + c * dx, y: y0 + r * dy });
    const depart = pt(1, 3); // B4
    const targets = [
      { id: 'F2', label: 'F2', ...pt(5, 1) },
      { id: 'F4', label: 'F4', ...pt(5, 3) },
      { id: 'E4', label: 'E4', ...pt(4, 3) }, // BONNE RÉPONSE
      { id: 'G4', label: 'G4', ...pt(6, 3) },
      { id: 'E2', label: 'E2', ...pt(4, 1) },
      { id: 'D4', label: 'D4', ...pt(3, 3) }
    ];
    const act1 = {
      id: 'I19_PIRATE_ACT1',
      skillId: 'I19_PIRATE_MAP',
      skillLabel: 'Énigme du Pirate — Algorithme de repérage',
      storyContext: "🏴‍☠️ Acte I (Grand Final !) : Le navire part de la balise B4, orienté vers le NORD (haut de la carte). Suis exactement le script du Capitaine !",
      inputType: 'interactive',
      prompt: `Depuis <strong>B4 (cap au Nord ⬆️)</strong>, exécute dans l'ordre :<br>
        <strong>1.</strong> Avancer de <strong>2 cases</strong> · <strong>2.</strong> Tourner à <strong>droite</strong> et avancer de <strong>4 cases</strong> · <strong>3.</strong> Tourner à <strong>droite</strong> et avancer de <strong>2 cases</strong> · <strong>4.</strong> Tourner à <strong>droite</strong> et avancer de <strong>1 case</strong>.<br>
        Clique sur la case d'arrivée du Grand Trésor !`,
      svgHtml: SVGTools.treasureMap({
        theme: 3,
        grid: { cols: 8, rows: 5, x0, y0, dx, dy, colLabels: ['A','B','C','D','E','F','G','H'], rowLabels: ['1','2','3','4','5'] },
        landmarks: [{ x: depart.x, y: depart.y, label: 'Départ B4 ⬆', color: '#DC2626' }],
        targets
      }),
      answer: 'E4',
      explanation: `B4 → (Nord 2) B2 → (Droite=Est 4) F2 → (Droite=Sud 2) F4 → (Droite=Ouest 1) → <strong>E4</strong> !`
    };

    const code = '6881';
    const act2 = {
      id: `I19_PIRATE_ACT2_${code}`,
      skillId: 'I19_PIRATE_CODE',
      skillLabel: 'Énigme du Pirate — Cadenas Final Solides & Volumes',
      storyContext: "🔐 Acte II : Voici l'ultime cadenas de tout l'Archipel des Savoirs !",
      inputType: 'number',
      padlock: true,
      prompt: `Compose le code final à <strong>4 chiffres</strong> :
        <ul style="margin:8px 0 0; padding-left:20px; line-height:1.7;">
          <li><strong>Chiffre 1 :</strong> Le nombre de <strong>faces</strong> d'un cube.</li>
          <li><strong>Chiffre 2 :</strong> Le nombre de <strong>sommets</strong> d'un pavé droit.</li>
          <li><strong>Chiffre 3 :</strong> Le <strong>volume</strong> (en cm³) d'un cube d'arête <span class="math-inline">2 cm</span>.</li>
          <li><strong>Chiffre 4 :</strong> Le nombre de <strong>litres</strong> contenus dans <span class="math-inline">1 dm³</span>.</li>
        </ul>`,
      answer: code,
      explanation: `6 faces → <strong>6</strong> · 8 sommets → <strong>8</strong> · 2×2×2 = <strong>8</strong> · 1 dm³ = <strong>1</strong> L → Code final : <strong>6881</strong> ! Bravo Capitaine !`
    };
    return [act1, act2];
  }
};
