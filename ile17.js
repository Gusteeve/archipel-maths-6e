/**
 * ============================================================================
 * ÎLE 17 — ORGANISATION ET GESTION DE DONNÉES
 * Programme 6ème (Cycle 3, 2025-2026) — Cours Yvan Monka (Maths & Tiques) &
 * Cahier Sésamath 6e. Standard V3 : Pioche stratifiée, Fiche Méthode,
 * Coups de pouce progressifs (2 niveaux), Ponton 4 (Choisir / Écrire / Réaliser)
 * et Énigme du Pirate en 2 actes (Lagon -> Cadenas 4 chiffres).
 * ============================================================================
 */
window.ISLANDS_DATA[17] = {
  voyageTitle: "Le Registre de la Capitainerie et les Cargaisons du Port",
  pirateTitle: "Les Archives du Port : Acte I, localise sur la carte le navire correspondant aux données du registre (3 coups de pelle) ; Acte II, compose le code à 4 chiffres (3 essais).",

  methodSheet: `
    <div style="line-height:1.7;">
      <h4 style="color:#0E7490; margin:0 0 8px;">1. Tableau à double entrée</h4>
      <p style="margin:0 0 10px;">Un tableau à double entrée croise <strong>deux critères</strong> (lignes et colonnes).<br>
      • Chaque <strong>ligne</strong> se lit horizontalement et son total figure dans la colonne de droite.<br>
      • Chaque <strong>colonne</strong> se lit verticalement et son total figure dans la dernière ligne.<br>
      • La case en bas à droite donne l'<strong>effectif total</strong>.</p>

      <h4 style="color:#0E7490; margin:14px 0 8px;">2. Diagramme en bâtons (ou en barres)</h4>
      <p style="margin:0 0 10px;">Les hauteurs des barres sont <strong>proportionnelles aux effectifs</strong>. On lit la valeur de chaque catégorie sur l'axe vertical (ou au sommet de chaque barre).</p>

      <h4 style="color:#0E7490; margin:14px 0 8px;">3. Diagramme circulaire (camembert)</h4>
      <p style="margin:0;">Le disque complet mesure <strong>360°</strong> (100 %). Les angles des secteurs sont proportionnels aux effectifs :<br>
      • <strong>Moitié (50 %)</strong> = <span class="math-inline">180°</span> · <strong>Quart (25 %)</strong> = <span class="math-inline">90°</span> · <strong>Dixième (10 %)</strong> = <span class="math-inline">36°</span>.</p>
    </div>
  `,

  _buildDoubleTableSvg(colHeaders, rows) {
    const firstW = 128, colW = 88, rowH = 34;
    const w = firstW + colHeaders.length * colW + 16;
    const h = (rows.length + 1) * rowH + 16;
    let svg = `<svg viewBox="0 0 ${w} ${h}" width="100%" style="max-width:${w}px;" xmlns="http://www.w3.org/2000/svg">`;
    svg += `<rect x="8" y="8" width="${firstW}" height="${rowH}" fill="#132A3E" stroke="#132A3E" stroke-width="1.4"/>`;
    colHeaders.forEach((ch, idx) => {
      const x = 8 + firstW + idx * colW;
      svg += `<rect x="${x}" y="8" width="${colW}" height="${rowH}" fill="#0E7490" stroke="#132A3E" stroke-width="1.4"/>`;
      svg += `<text x="${x + colW / 2}" y="30" text-anchor="middle" font-family="Lexend,sans-serif" font-size="12.5" font-weight="800" fill="#FFFFFF">${ch}</text>`;
    });
    rows.forEach((row, rIdx) => {
      const y = 8 + (rIdx + 1) * rowH;
      const isTotal = row.label === 'Total';
      svg += `<rect x="8" y="${y}" width="${firstW}" height="${rowH}" fill="${isTotal ? '#E2E8F0' : '#F1F5F9'}" stroke="#132A3E" stroke-width="1.4"/>`;
      svg += `<text x="${8 + firstW / 2}" y="${y + 22}" text-anchor="middle" font-family="Lexend,sans-serif" font-size="12.5" font-weight="800" fill="#132A3E">${row.label}</text>`;
      row.vals.forEach((v, cIdx) => {
        const x = 8 + firstW + cIdx * colW;
        const isQ = v === '?';
        svg += `<rect x="${x}" y="${y}" width="${colW}" height="${rowH}" fill="${isQ ? '#FEF3C7' : (isTotal ? '#F8FAFC' : '#FFFFFF')}" stroke="#132A3E" stroke-width="1.4"/>`;
        svg += `<text x="${x + colW / 2}" y="${y + 22}" text-anchor="middle" font-family="Lexend,sans-serif" font-size="14" font-weight="800" fill="${isQ ? '#DC2626' : '#132A3E'}">${v}</text>`;
      });
    });
    svg += `</svg>`;
    return svg;
  },

  _gen: {
    lectureDiagrammeBatons() {
      const labels = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven'];
      const vals = [MathFmt.randInt(4, 9), MathFmt.randInt(5, 12), MathFmt.randInt(6, 14), MathFmt.randInt(3, 10), MathFmt.randInt(7, 15)];
      const idx = MathFmt.randInt(0, 4);
      return {
        id: `I17_BAR_${idx}_${vals.join('_')}`,
        skillId: 'I17_P1_BAR_READ',
        skillLabel: 'Lire une valeur sur un diagramme en bâtons',
        inputType: 'number',
        prompt: `Ce diagramme donne le nombre de navires entrés au port chaque jour. Combien de navires sont entrés le <strong>${labels[idx]}</strong> ?`,
        svgHtml: SVGTools.statChart({ labels, values: vals }),
        answer: String(vals[idx]),
        hints: [
          `Repère la colonne « ${labels[idx]} » sur l'axe horizontal.`,
          'Lis le nombre indiqué au-dessus de cette barre.'
        ],
        explanation: `La barre <strong>${labels[idx]}</strong> indique <strong>${vals[idx]} navires</strong>.`
      };
    },

    effectifTotalDiagramme() {
      const labels = ['Voile', 'Rame', 'Pêche', 'Cargo'];
      const vals = [MathFmt.randInt(4, 9), MathFmt.randInt(3, 8), MathFmt.randInt(5, 11), MathFmt.randInt(2, 7)];
      const tot = vals.reduce((a, b) => a + b, 0);
      return {
        id: `I17_TOT_${vals.join('_')}`,
        skillId: 'I17_P1_TOTAL',
        skillLabel: 'Calculer l’effectif total d’un diagramme',
        inputType: 'number',
        prompt: `Combien y a-t-il de bateaux <strong>au total</strong> dans le port d'après ce diagramme ?`,
        svgHtml: SVGTools.statChart({ labels, values: vals }),
        answer: String(tot),
        hints: [
          'L’effectif total est la somme de toutes les barres.',
          `Additionne ${vals.join(' + ')}.`
        ],
        explanation: `<span class="math-inline">${vals.join(' + ')} = <strong>${tot} bateaux</strong></span>.`
      };
    },

    lectureTableauDouble() {
      const a = MathFmt.randInt(6, 14), b = MathFmt.randInt(5, 12);
      const c = MathFmt.randInt(4, 11), d = MathFmt.randInt(7, 15);
      return {
        id: `I17_TABR_${a}_${b}_${c}_${d}`,
        skillId: 'I17_P1_TAB_READ',
        skillLabel: 'Lire une donnée dans un tableau à double entrée',
        inputType: 'number',
        prompt: `Combien y a-t-il de <strong>filles</strong> qui pratiquent la <strong>voile</strong> dans ce tableau ?`,
        svgHtml: window.ISLANDS_DATA[17]._buildDoubleTableSvg(['Voile', 'Kayak', 'Total'], [
          { label: 'Filles', vals: [a, b, a + b] },
          { label: 'Garçons', vals: [c, d, c + d] },
          { label: 'Total', vals: [a + c, b + d, a + b + c + d] }
        ]),
        answer: String(a),
        hints: [
          'Croise la ligne « Filles » et la colonne « Voile ».'
        ],
        explanation: `À l'intersection de la ligne <em>Filles</em> et de la colonne <em>Voile</em>, on lit <strong>${a}</strong>.`
      };
    },

    completerCaseTableau() {
      const a = MathFmt.randInt(8, 15), b = MathFmt.randInt(6, 13);
      const c = MathFmt.randInt(5, 12), d = MathFmt.randInt(7, 14);
      return {
        id: `I17_TABC_${a}_${b}_${c}_${d}`,
        skillId: 'I17_P1_TAB_COMP',
        skillLabel: 'Compléter une case manquante d’un tableau à double entrée',
        inputType: 'number',
        prompt: `Trouve le nombre manquant <strong>?</strong> dans ce tableau :`,
        svgHtml: window.ISLANDS_DATA[17]._buildDoubleTableSvg(['Matin', 'Soir', 'Total'], [
          { label: 'Poissons', vals: [a, '?', a + b] },
          { label: 'Crabes', vals: [c, d, c + d] },
          { label: 'Total', vals: [a + c, b + d, a + b + c + d] }
        ]),
        answer: String(b),
        hints: [
          `Regarde la ligne « Poissons » : ${a} + ? = ${a + b}.`,
          `Ou bien regarde la colonne « Soir » : ? + ${d} = ${b + d}.`
        ],
        explanation: `<span class="math-inline">${a + b} − ${a} = <strong>${b}</strong></span> (vérification colonne : <span class="math-inline">${b} + ${d} = ${b + d}</span>).`
      };
    },

    ecartMaxMin() {
      const labels = ['Nord', 'Sud', 'Est', 'Ouest'];
      const vals = [14, 6, 19, 9];
      const maxV = Math.max(...vals), minV = Math.min(...vals);
      return {
        id: 'I17_ECART_1',
        skillId: 'I17_P1_ECART',
        skillLabel: 'Calculer l’écart entre le maximum et le minimum',
        inputType: 'number',
        prompt: `Quelle est la <strong>différence</strong> entre la direction la plus fréquente et la moins fréquente sur ce diagramme ?`,
        svgHtml: SVGTools.statChart({ labels, values: vals }),
        answer: String(maxV - minV),
        hints: [
          `Repère la plus grande barre (${maxV}) et la plus petite barre (${minV}).`,
          `Calcule ${maxV} − ${minV}.`
        ],
        explanation: `Maximum = ${maxV} (Est), Minimum = ${minV} (Sud). Écart : <span class="math-inline">${maxV} − ${minV} = <strong>${maxV - minV}</strong></span>.`
      };
    },

    angleDiagrammeCirculaire() {
      const bank = [
        { pct: '50 % (la moitié)', ans: '180', exp: '360° ÷ 2 = 180°.' },
        { pct: '25 % (un quart)', ans: '90', exp: '360° ÷ 4 = 90°.' },
        { pct: '10 % (un dixième)', ans: '36', exp: '360° ÷ 10 = 36°.' },
        { pct: '75 % (trois quarts)', ans: '270', exp: '90° × 3 = 270°.' }
      ];
      const it = MathFmt.pick(bank);
      return {
        id: `I17_CIRC_${it.ans}`,
        skillId: 'I17_P1_CIRC',
        skillLabel: 'Relier proportion et angle dans un diagramme circulaire',
        inputType: 'number',
        unitSuffix: '°',
        prompt: `Dans un diagramme circulaire (disque complet = <span class="math-inline">360°</span>), quel angle représente <strong>${it.pct}</strong> de l'effectif ?`,
        answer: it.ans,
        hints: [
          'Le disque entier correspond à 360°.',
          'Prends la fraction demandée de 360°.'
        ],
        explanation: it.exp
      };
    },

    // --- PONTON 2 ---
    tableauDoubleDeuxInconnues() {
      const a = 12, b = 18, c = 15, d = 10;
      const tot = a + b + c + d; // 55
      return {
        id: 'I17_P2_TAB2',
        skillId: 'I17_P2_TAB_2INC',
        skillLabel: 'Compléter un tableau à double entrée en 2 étapes',
        inputType: 'number',
        prompt: `Dans ce tableau de 55 élèves, trouve la valeur de la case <strong>?</strong> (Garçons en Natation) :`,
        svgHtml: window.ISLANDS_DATA[17]._buildDoubleTableSvg(['Voile', 'Natation', 'Total'], [
          { label: 'Filles', vals: [a, b, a + b] },
          { label: 'Garçons', vals: [c, '?', ''] },
          { label: 'Total', vals: [a + c, '', tot] }
        ]),
        answer: String(d),
        hints: [
          `Commence par trouver le Total des Garçons : 55 − ${a + b} = ${c + d}.`,
          `Puis soustrais les ${c} garçons en Voile : ${c + d} − ${c}.`
        ],
        explanation: `Total Garçons = <span class="math-inline">55 − 30 = 25</span>. Garçons en Natation = <span class="math-inline">25 − 15 = <strong>10</strong></span>.`
      };
    },

    proportionDepuisDiagramme() {
      const labels = ['Or', 'Argent', 'Cuivre', 'Fer'];
      const vals = [6, 12, 8, 14]; // total = 40 ; Argent = 12/40 = 30 %
      return {
        id: 'I17_P2_PROP_BAR',
        skillId: 'I17_P2_PROP_STAT',
        skillLabel: 'Calculer un pourcentage à partir d’un diagramme',
        inputType: 'number',
        unitSuffix: '%',
        prompt: `Ce diagramme donne le nombre de coffres par métal (total = <strong>40 coffres</strong>). Quel <strong>pourcentage</strong> représentent les coffres d'<strong>Argent</strong> ?`,
        svgHtml: SVGTools.statChart({ labels, values: vals }),
        answer: '30',
        hints: [
          'Il y a 12 coffres d’Argent sur 40 au total.',
          'Simplifie 12/40 = 3/10 = 30/100 = 30 % !'
        ],
        explanation: `<span class="math-inline">12/40 = 3/10 = 30/100 = <strong>30 %</strong></span>.`
      };
    },

    auMoinsDansTableau() {
      const labels = ['0 livre', '1 livre', '2 livres', '3 livres', '4 livres'];
      const vals = [3, 7, 9, 5, 4];
      return {
        id: 'I17_P2_AUMOINS',
        skillId: 'I17_P2_AUMOINS',
        skillLabel: 'Lire un effectif cumulé (« au moins »)',
        inputType: 'number',
        prompt: `Ce diagramme indique le nombre de livres lus par des élèves de 6ème. Combien d'élèves ont lu <strong>au moins 2 livres</strong> ?`,
        svgHtml: SVGTools.statChart({ labels, values: vals }),
        answer: String(9 + 5 + 4),
        hints: [
          '« Au moins 2 livres » signifie 2 livres OU PLUS (donc 2, 3 ou 4 livres).',
          'Additionne les barres de 2 livres, 3 livres et 4 livres : 9 + 5 + 4.'
        ],
        diagnose(userRaw) {
          const v = parseFloat(String(userRaw).replace(',', '.'));
          if (v === 9) return `9 est le nombre d'élèves qui ont lu EXACTEMENT 2 livres. « Au moins 2 » inclut aussi ceux qui ont lu 3 ou 4 livres !`;
          return null;
        },
        explanation: `Au moins 2 livres = <span class="math-inline">9 + 5 + 4 = <strong>18 élèves</strong></span>.`
      };
    },

    choixGraphiqueAdapte() {
      return {
        id: 'I17_P2_CHOIX_G',
        skillId: 'I17_P2_TYPE_GRAPH',
        skillLabel: 'Choisir le graphique adapté aux données',
        inputType: 'choice',
        prompt: `Le météorologue du port veut montrer <strong>l'évolution de la température heure par heure</strong> au cours d'une journée. Quelle représentation est la plus adaptée ?`,
        choices: [
          { label: 'Un graphique cartésien (courbe reliant les points)', value: 'COURBE' },
          { label: 'Un diagramme circulaire (camembert)', value: 'CAM' },
          { label: 'Un tableau à une seule case', value: 'TAB' }
        ],
        answer: 'COURBE',
        hints: [
          'Pour suivre une grandeur qui évolue dans le temps, on relie les mesures successives.'
        ],
        explanation: `Un <strong>graphique cartésien (courbe)</strong> est idéal pour visualiser une évolution dans le temps.`
      };
    },

    effectifDepuisCirculaire() {
      const tot = MathFmt.pick([40, 60, 80, 120]);
      const ans = tot / 4;
      return {
        id: `I17_P2_CIRC_EFF_${tot}`,
        skillId: 'I17_P2_CIRC_EFF',
        skillLabel: 'Retrouver un effectif sur un diagramme circulaire',
        inputType: 'number',
        prompt: `Dans un diagramme circulaire représentant <span class="math-inline">${tot} élèves</span>, le secteur « Voile » a un angle droit de <span class="math-inline">90°</span>. Combien d'élèves font de la voile ?`,
        answer: String(ans),
        hints: [
          'Un angle de 90° représente exactement le quart (1/4) de 360°.',
          `Calcule ${tot} ÷ 4.`
        ],
        explanation: `<span class="math-inline">90° / 360° = 1/4</span>, donc <span class="math-inline">${tot} ÷ 4 = <strong>${ans} élèves</strong></span>.`
      };
    },

    comparerDeuxLignesTableau() {
      const f = [11, 14], g = [9, 12];
      const diff = (f[0] + f[1]) - (g[0] + g[1]); // 25 - 21 = 4
      return {
        id: 'I17_P2_COMP_TAB',
        skillId: 'I17_P2_COMP_TAB',
        skillLabel: 'Comparer des totaux dans un tableau à double entrée',
        inputType: 'number',
        prompt: `Dans ce tableau d'inscriptions au club nautique, combien y a-t-il de <strong>filles de plus que de garçons</strong> au total ?`,
        svgHtml: window.ISLANDS_DATA[17]._buildDoubleTableSvg(['6e A', '6e B'], [
          { label: 'Filles', vals: f },
          { label: 'Garçons', vals: g }
        ]),
        answer: String(diff),
        hints: [
          'Calcule d’abord le total des filles (11 + 14 = 25) et le total des garçons (9 + 12 = 21).',
          'Calcule ensuite la différence : 25 − 21.'
        ],
        explanation: `Filles = <span class="math-inline">11 + 14 = 25</span> · Garçons = <span class="math-inline">9 + 12 = 21</span> · Différence = <span class="math-inline">25 − 21 = <strong>4</strong></span>.`
      };
    }
  },

  generateStage1() {
    const g = this._gen;
    return [g.lectureDiagrammeBatons, g.effectifTotalDiagramme, g.lectureTableauDouble, g.completerCaseTableau, g.ecartMaxMin, g.angleDiagrammeCirculaire];
  },

  generateStage2() {
    const g = this._gen;
    return [g.tableauDoubleDeuxInconnues, g.proportionDepuisDiagramme, g.auMoinsDansTableau, g.choixGraphiqueAdapte, g.effectifDepuisCirculaire, g.comparerDeuxLignesTableau];
  },

  generateSpiralPool(n = 6) {
    const g = this._gen;
    return App.buildStratifiedDeck([g.lectureDiagrammeBatons, g.effectifTotalDiagramme, g.completerCaseTableau, g.tableauDoubleDeuxInconnues, g.auMoinsDansTableau, g.effectifDepuisCirculaire], n);
  },

  generateStage4() {
    const ctx = "Mission Capitainerie : Le registre du port recense 60 navires répartis en 2 catégories (Voiliers et Chalutiers) sur 2 quais (Nord et Sud). Il y a 22 Voiliers au Nord, 14 Voiliers au Sud et 10 Chalutiers au Nord.";
    const tabSvg = window.ISLANDS_DATA[17]._buildDoubleTableSvg(['Quai Nord', 'Quai Sud', 'Total'], [
      { label: 'Voiliers', vals: [22, 14, '?'] },
      { label: 'Chalutiers', vals: [10, '?', '?'] },
      { label: 'Total', vals: ['?', '?', 60] }
    ]);
    return [
      {
        id: 'I17_V_1',
        skillId: 'I17_V_TOT_VOIL',
        skillLabel: 'Calculer un total de ligne',
        storyContext: ctx,
        inputType: 'number',
        prompt: `<strong>Palier 1 — Réaliser :</strong> Quel est le <strong>nombre total de Voiliers</strong> au port ?`,
        svgHtml: tabSvg,
        answer: '36',
        hints: ['Additionne les Voiliers du Quai Nord (22) et du Quai Sud (14).'],
        explanation: `<span class="math-inline">22 + 14 = <strong>36 Voiliers</strong></span>.`
      },
      {
        id: 'I17_V_2',
        skillId: 'I17_V_TOT_CHAL',
        skillLabel: 'Déduire le total des Chalutiers',
        storyContext: ctx,
        inputType: 'number',
        prompt: `<strong>Palier 2 — Réaliser :</strong> Sachant qu'il y a <span class="math-inline">60 navires</span> au total dont <span class="math-inline">36 Voiliers</span>, quel est le <strong>nombre total de Chalutiers</strong> ?`,
        svgHtml: tabSvg,
        answer: '24',
        hints: ['Calcule 60 − 36.'],
        explanation: `<span class="math-inline">60 − 36 = <strong>24 Chalutiers</strong></span>.`
      },
      {
        id: 'I17_V_3',
        skillId: 'I17_V_CHAL_SUD',
        skillLabel: 'Compléter une case intérieure par soustraction',
        storyContext: ctx,
        inputType: 'number',
        prompt: `<strong>Palier 3 — Réaliser :</strong> Parmi les <span class="math-inline">24 Chalutiers</span>, <span class="math-inline">10</span> sont au Quai Nord. Combien de Chalutiers sont au <strong>Quai Sud</strong> ?`,
        svgHtml: tabSvg,
        answer: '14',
        hints: ['Calcule 24 − 10.'],
        explanation: `<span class="math-inline">24 − 10 = <strong>14 Chalutiers</strong></span> au Quai Sud.`
      },
      {
        id: 'I17_V_4',
        skillId: 'I17_V_ECRIRE',
        skillLabel: 'Écrire l’expression du total au Quai Sud',
        storyContext: ctx,
        inputType: 'expression',
        prompt: `<strong>Palier 4 — Écrire :</strong> Écris l'expression qui calcule le nombre total de navires amarrés au <strong>Quai Sud</strong> (Voiliers Sud + Chalutiers Sud, sans le signe =).`,
        answer: '14+14',
        hints: ['Il y a 14 Voiliers au Sud et 14 Chalutiers au Sud.'],
        explanation: `<span class="math-inline"><strong>14 + 14</strong></span> (= 28 navires au Quai Sud, et 32 au Quai Nord : 28 + 32 = 60 ✓).`
      },
      {
        id: 'I17_V_5',
        skillId: 'I17_V_PCT',
        skillLabel: 'Calculer le pourcentage de Voiliers au port',
        storyContext: ctx,
        inputType: 'number',
        unitSuffix: '%',
        prompt: `<strong>Palier 5 — Conclure :</strong> Quel <strong>pourcentage</strong> des <span class="math-inline">60 navires</span> représentent les <span class="math-inline">36 Voiliers</span> ?`,
        answer: '60',
        hints: [
          'Simplifie la fraction 36/60 en divisant haut et bas par 6 : 36/60 = 6/10.',
          '6/10 = 60/100 = 60 % !'
        ],
        explanation: `<span class="math-inline">36/60 = 6/10 = 60/100 = <strong>60 %</strong></span>.`
      }
    ];
  },

  generateStage5() {
    // 5 navires sur la carte avec étiquettes de cargaison ; trouver celui dont la somme = 30 caisses et Epices > Bois
    const targets = [
      { id: 'N1', label: 'Ép:12 · B:18', x: 115, y: 88 },
      { id: 'N2', label: 'Ép:16 · B:12', x: 300, y: 84 },
      { id: 'N3', label: 'Ép:17 · B:13', x: 480, y: 92 }, // 17+13=30 et 17>13 (BON)
      { id: 'N4', label: 'Ép:15 · B:15', x: 190, y: 230 },
      { id: 'N5', label: 'Ép:19 · B:13', x: 410, y: 228 }
    ];
    const act1 = {
      id: 'I17_PIRATE_ACT1',
      skillId: 'I17_PIRATE_MAP',
      skillLabel: 'Énigme du Pirate — Filtrage multicritère de données',
      storyContext: "🏴‍☠️ Acte I : Le registre du port signale que le coffre est caché sur le navire qui transporte exactement 30 caisses au total (Épices + Bois), avec strictement PLUS d'Épices que de Bois !",
      inputType: 'interactive',
      prompt: `Analyse les 5 navires du Lagon et clique sur le seul qui vérifie les <strong>deux conditions</strong> (Total = 30 caisses ET Épices &gt; Bois) :`,
      svgHtml: SVGTools.treasureMap({ theme: 1, targets }),
      answer: 'N3',
      explanation: `Seul le navire <strong>Ép:17 · B:13</strong> a un total de <span class="math-inline">17 + 13 = 30</span> avec <span class="math-inline">17 &gt; 13</span> !`
    };

    const code = '4963';
    const act2 = {
      id: `I17_PIRATE_ACT2_${code}`,
      skillId: 'I17_PIRATE_CODE',
      skillLabel: 'Énigme du Pirate — Cadenas Statistiques',
      storyContext: "🔐 Acte II : Décode les 4 chiffres du cadenas à partir des propriétés des graphiques !",
      inputType: 'number',
      padlock: true,
      prompt: `Trouve les <strong>4 chiffres</strong> du cadenas :
        <ul style="margin:8px 0 0; padding-left:20px; line-height:1.7;">
          <li><strong>Chiffre 1 :</strong> L'écart entre le maximum (<span class="math-inline">13</span>) et le minimum (<span class="math-inline">9</span>) d'un relevé.</li>
          <li><strong>Chiffre 2 :</strong> Le chiffre des dizaines de l'angle (en degrés) d'un <strong>quart</strong> de disque (<span class="math-inline">90°</span>).</li>
          <li><strong>Chiffre 3 :</strong> Le nombre manquant dans une ligne de total <span class="math-inline">20</span> contenant déjà <span class="math-inline">14</span>.</li>
          <li><strong>Chiffre 4 :</strong> Le chiffre des centaines de l'angle complet d'un diagramme circulaire (<span class="math-inline">360°</span>).</li>
        </ul>`,
      answer: code,
      explanation: `13−9 = <strong>4</strong> · dizaines de 90 = <strong>9</strong> · 20−14 = <strong>6</strong> · centaines de 360 = <strong>3</strong> → Code : <strong>4963</strong>.`
    };
    return [act1, act2];
  }
};
