/**
 * ============================================================================
 * ÎLE 4 — DISTANCES, CERCLES ET DISQUES
 * Programme 6ème (Cycle 3) — Standard V2 : Pioche stratifiée, Fiche Méthode,
 * Diagnostic d'erreurs et Énigme du Pirate en 2 actes (Triangulation -> Code).
 * ============================================================================
 */
window.ISLANDS_DATA[4] = {
  voyageTitle: "La Balise d'Alexandrie et les Récifs du Cap",
  pirateTitle: "Les Trois Balises du Lagon : Acte I, triangule la bouée sur le quadrillage (3 coups de pelle) ; Acte II, déchiffre le code à 4 chiffres (3 essais).",

  methodSheet: `
    <div style="line-height:1.7;">
      <h4 style="color:#0E7490; margin:0 0 8px;">1. Vocabulaire du cercle de centre O et de rayon R</h4>
      <ul style="margin:0 0 10px; padding-left:20px;">
        <li><strong>Rayon :</strong> tout segment reliant le centre O à un point du cercle (ex. <span class="math-inline">[OA]</span>). Tous les rayons ont la même longueur <span class="math-inline">R</span>.</li>
        <li><strong>Corde :</strong> tout segment reliant deux points du cercle (ex. <span class="math-inline">[EF]</span>).</li>
        <li><strong>Diamètre :</strong> une corde qui <strong>passe par le centre O</strong> (ex. <span class="math-inline">[BC]</span>). Le centre O est le <strong>milieu</strong> de chaque diamètre, et <span class="math-inline">D = 2 × R</span> (soit <span class="math-inline">R = D ÷ 2</span>).</li>
        <li><strong>Arc de cercle :</strong> une portion du cercle comprise entre deux points du cercle.</li>
      </ul>

      <h4 style="color:#0E7490; margin:12px 0 8px;">2. Différence fondamentale entre Cercle et Disque</h4>
      <ul style="margin:0 0 10px; padding-left:20px;">
        <li>Le <strong>cercle</strong> de centre O et de rayon R est formé uniquement des points situés à une distance <strong>égale</strong> à R de O : <span class="math-inline">OM = R</span> (c’est le contour).</li>
        <li>Le <strong>disque</strong> de centre O et de rayon R est formé de tous les points situés à une distance <strong>inférieure ou égale</strong> à R de O : <span class="math-inline">OM ≤ R</span> (c’est l’intérieur <strong>plus</strong> le contour).</li>
        <li><em>Conséquence :</em> Tout point du cercle appartient aussi au disque !</li>
      </ul>

      <h4 style="color:#0E7490; margin:12px 0 8px;">3. Intersection de deux cercles</h4>
      <p style="margin:0;">Si un point M appartient à la fois au cercle de centre A et de rayon <span class="math-inline">r₁</span> et au cercle de centre B et de rayon <span class="math-inline">r₂</span>, alors on sait immédiatement que <span class="math-inline">AM = r₁</span> et <span class="math-inline">BM = r₂</span>.</p>
    </div>
  `,

  // Outil interne de dessin vectoriel de cercles et disques
  _circleSvg(opts = {}) {
    const w = opts.width || 440, h = opts.height || 265;
    const cx = opts.cx || 220, cy = opts.cy || 135, r = opts.r || 88;
    const ptPos = (deg, radOverride = null) => {
      const rr = radOverride !== null ? radOverride : r;
      const rad = (deg * Math.PI) / 180;
      return [+(cx + rr * Math.cos(rad)).toFixed(1), +(cy - rr * Math.sin(rad)).toFixed(1)];
    };

    let svg = `<svg viewBox="0 0 ${w} ${h}" width="100%" style="max-width:${w}px;" xmlns="http://www.w3.org/2000/svg">`;
    const fillCol = opts.fillDisk ? 'rgba(14, 116, 144, 0.14)' : 'none';
    svg += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fillCol}" stroke="#0E7490" stroke-width="2.6"/>`;

    // Arcs surlignés
    (opts.arcs || []).forEach(a => {
      const [x1, y1] = ptPos(a.startDeg);
      const [x2, y2] = ptPos(a.endDeg);
      svg += `<path d="M ${x1} ${y1} A ${r} ${r} 0 0 0 ${x2} ${y2}" fill="none" stroke="${a.color || '#DC2626'}" stroke-width="5" stroke-linecap="round"/>`;
    });

    // Segments (rayons, diamètres, cordes)
    (opts.segments || []).forEach(s => {
      const [x1, y1] = s.p1 === 'O' ? [cx, cy] : ptPos(s.deg1, s.r1 ?? null);
      const [x2, y2] = s.p2 === 'O' ? [cx, cy] : ptPos(s.deg2, s.r2 ?? null);
      const dash = s.dashed ? 'stroke-dasharray="6,4"' : '';
      svg += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${s.color || '#132A3E'}" stroke-width="${s.width || 2.6}" stroke-linecap="round" ${dash}/>`;
      if (s.label) {
        const mx = (x1 + x2) / 2 + (s.dx || 0);
        const my = (y1 + y2) / 2 + (s.dy || -8);
        svg += `<text x="${mx}" y="${my}" text-anchor="middle" font-family="Lexend, sans-serif" font-size="14" font-weight="800" fill="${s.color || '#132A3E'}">${s.label}</text>`;
      }
    });

    // Centre O
    const centerLabel = opts.centerLabel || 'O';
    svg += `<line x1="${cx - 5}" y1="${cy - 5}" x2="${cx + 5}" y2="${cy + 5}" stroke="#132A3E" stroke-width="2.4"/>`;
    svg += `<line x1="${cx - 5}" y1="${cy + 5}" x2="${cx + 5}" y2="${cy - 5}" stroke="#132A3E" stroke-width="2.4"/>`;
    svg += `<text x="${cx - 12}" y="${cy + 18}" text-anchor="middle" font-family="Lexend, sans-serif" font-size="15" font-weight="800" fill="#132A3E">${centerLabel}</text>`;

    // Points nommés
    (opts.points || []).forEach(p => {
      const [px, py] = ptPos(p.deg, p.dist ?? null);
      const col = p.color || '#132A3E';
      svg += `<line x1="${px - 5}" y1="${py - 5}" x2="${px + 5}" y2="${py + 5}" stroke="${col}" stroke-width="2.4"/>`;
      svg += `<line x1="${px - 5}" y1="${py + 5}" x2="${px + 5}" y2="${py - 5}" stroke="${col}" stroke-width="2.4"/>`;
      const rad = (p.deg * Math.PI) / 180;
      const lx = px + Math.cos(rad) * 18 + (p.dx || 0);
      const ly = py - Math.sin(rad) * 18 + 5 + (p.dy || 0);
      svg += `<text x="${lx}" y="${ly}" text-anchor="middle" font-family="Lexend, sans-serif" font-size="15" font-weight="800" fill="${col}">${p.label}</text>`;
    });

    svg += `</svg>`;
    return svg;
  },

  generators: {
    // ========================================================================
    // PONTON 1 — AUTOMATISMES DIRECTS (Minuteur souple 08:00)
    // ========================================================================

    // 1. Vocabulaire du cercle sur figure SVG
    vocabulaireCercleSvg() {
      const [A, B, C, E, F] = MathFmt.shuffle(['A', 'B', 'C', 'E', 'F', 'K', 'M', 'N']).slice(0, 5);
      const mode = MathFmt.randInt(0, 3);
      const self = window.ISLANDS_DATA[4];

      const baseOpts = {
        points: [
          { deg: 35,  label: A },
          { deg: 170, label: B },
          { deg: 350, label: C },
          { deg: 105, label: E },
          { deg: 225, label: F }
        ]
      };

      if (mode === 0) {
        const fig = self._circleSvg({
          ...baseOpts,
          segments: [{ p1: 'O', deg2: 35, color: '#DC2626', width: 3.4 }]
        });
        return {
          id: `I4_P1_VOC_RAY_${A}`,
          skillId: 'I4_VOCABULAIRE_CERCLE',
          skillLabel: 'Identifier un rayon sur une figure',
          prompt: `Sur ce cercle de centre O, comment appelle-t-on le segment rouge <span class="math-inline">[O${A}]</span> ?`,
          svgHtml: fig,
          inputType: 'choice',
          choices: MathFmt.shuffle(['Un rayon', 'Un diamètre', 'Une corde', 'Un arc de cercle']),
          answer: 'Un rayon',
          displayAnswer: 'Un rayon',
          hint: 'Ce segment relie le centre O à un point du cercle.',
          explanation: `Le segment <span class="math-inline">[O${A}]</span> relie le centre O au point ${A} du cercle : c’est <strong>un rayon</strong>.`
        };
      } else if (mode === 1) {
        const fig = self._circleSvg({
          ...baseOpts,
          segments: [{ deg1: 170, deg2: 350, color: '#DC2626', width: 3.4 }]
        });
        return {
          id: `I4_P1_VOC_DIA_${B}${C}`,
          skillId: 'I4_VOCABULAIRE_CERCLE',
          skillLabel: 'Identifier un diamètre sur une figure',
          prompt: `Sur ce cercle de centre O, comment appelle-t-on le segment rouge <span class="math-inline">[${B}${C}]</span> qui passe par O ?`,
          svgHtml: fig,
          inputType: 'choice',
          choices: MathFmt.shuffle(['Un diamètre', 'Un rayon', 'Un arc de cercle', 'Une médiatrice']),
          answer: 'Un diamètre',
          displayAnswer: 'Un diamètre',
          hint: 'C’est une corde qui passe exactement par le centre O du cercle.',
          explanation: `Le segment <span class="math-inline">[${B}${C}]</span> relie deux points du cercle en passant par le centre O : c’est <strong>un diamètre</strong>.`
        };
      } else if (mode === 2) {
        const fig = self._circleSvg({
          ...baseOpts,
          segments: [{ deg1: 105, deg2: 225, color: '#DC2626', width: 3.4 }]
        });
        return {
          id: `I4_P1_VOC_COR_${E}${F}`,
          skillId: 'I4_VOCABULAIRE_CERCLE',
          skillLabel: 'Identifier une corde sur une figure',
          prompt: `Sur ce cercle de centre O, comment appelle-t-on le segment rouge <span class="math-inline">[${E}${F}]</span> qui relie deux points du cercle sans passer par O ?`,
          svgHtml: fig,
          inputType: 'choice',
          choices: MathFmt.shuffle(['Une corde', 'Un diamètre', 'Un rayon', 'Un arc de cercle']),
          answer: 'Une corde',
          displayAnswer: 'Une corde',
          hint: 'Un segment joignant deux points d’un cercle s’appelle une...',
          explanation: `Le segment <span class="math-inline">[${E}${F}]</span> joint deux points du cercle : c’est <strong>une corde</strong> (et comme elle ne passe pas par O, ce n’est pas un diamètre).`
        };
      } else {
        const fig = self._circleSvg({
          ...baseOpts,
          arcs: [{ startDeg: 35, endDeg: 105, color: '#DC2626' }]
        });
        return {
          id: `I4_P1_VOC_ARC_${A}${E}`,
          skillId: 'I4_VOCABULAIRE_CERCLE',
          skillLabel: 'Identifier un arc de cercle sur une figure',
          prompt: `Sur ce cercle de centre O, comment appelle-t-on la portion arrondie rouge comprise entre <span class="math-inline">${A}</span> et <span class="math-inline">${E}</span> ?`,
          svgHtml: fig,
          inputType: 'choice',
          choices: MathFmt.shuffle(['Un arc de cercle', 'Une corde', 'Un rayon', 'Un diamètre']),
          answer: 'Un arc de cercle',
          displayAnswer: 'Un arc de cercle',
          hint: 'Ce n’est pas un segment droit, mais un morceau courbe du cercle.',
          explanation: `La portion du cercle comprise entre ${A} et ${E} est <strong>un arc de cercle</strong>.`
        };
      }
    },

    // 2. Relation Rayon <-> Diamètre (D = 2R et R = D ÷ 2)
    rayonDiametreDirect() {
      const isFindDia = MathFmt.randInt(0, 1) === 0;
      if (isFindDia) {
        const r = MathFmt.pick([3.5, 4, 4.5, 5.5, 6, 7.5, 8.5, 9]);
        const d = +(r * 2).toFixed(1);
        const rStr = MathFmt.formatDec(r);
        const dStr = MathFmt.formatDec(d);
        return {
          id: `I4_P1_RD_D_${rStr}`,
          skillId: 'I4_RAYON_DIAMETRE',
          skillLabel: 'Calculer le diamètre à partir du rayon (D = 2 × R)',
          prompt: `Un cercle a pour rayon <span class="math-inline">R = ${rStr} cm</span>. Quelle est la longueur de son <strong>diamètre</strong> (en cm) ?`,
          inputType: 'number',
          keypad: 'decimal',
          unitSuffix: 'cm',
          answer: dStr,
          displayAnswer: `${dStr} cm`,
          hint: 'Le diamètre est égal au double du rayon : D = 2 × R.',
          explanation: `<span class="math-inline">D = 2 × ${rStr} = <strong>${dStr} cm</strong></span>.`
        };
      } else {
        const d = MathFmt.pick([7, 9, 11, 13, 14, 15, 17, 18]);
        const r = +(d / 2).toFixed(1);
        const rStr = MathFmt.formatDec(r);
        return {
          id: `I4_P1_RD_R_${d}`,
          skillId: 'I4_RAYON_DIAMETRE',
          skillLabel: 'Calculer le rayon à partir du diamètre (R = D ÷ 2)',
          prompt: `Un cercle a pour diamètre <span class="math-inline">D = ${d} cm</span>. Quelle est la longueur de son <strong>rayon</strong> (en cm) ?`,
          inputType: 'number',
          keypad: 'decimal',
          unitSuffix: 'cm',
          answer: rStr,
          displayAnswer: `${rStr} cm`,
          hint: 'Le rayon est égal à la moitié du diamètre : R = D ÷ 2.',
          explanation: `<span class="math-inline">R = ${d} ÷ 2 = <strong>${rStr} cm</strong></span>.`,
          diagnose(raw) {
            if (Number(raw) === d * 2) {
              return `Attention : tu as multiplié par 2 au lieu de diviser par 2 ! Le rayon est plus petit que le diamètre (<span class="math-inline">${d} ÷ 2 = ${rStr} cm</span>).`;
            }
            return null;
          }
        };
      }
    },

    // 3. Distance au centre d'un point du cercle (OM = ON = R)
    distanceCentreDirect() {
      const [M, N] = MathFmt.shuffle(['A', 'B', 'E', 'F', 'M', 'N', 'P']).slice(0, 2);
      const r = MathFmt.pick([4.2, 5, 6.5, 7, 8.4]);
      const rStr = MathFmt.formatDec(r);
      const fig = window.ISLANDS_DATA[4]._circleSvg({
        segments: [
          { p1: 'O', deg2: 30, label: `${rStr} cm`, dy: -10, color: '#0E7490' },
          { p1: 'O', deg2: 145, label: '?', dy: -10, color: '#DC2626', dashed: true }
        ],
        points: [
          { deg: 30, label: M },
          { deg: 145, label: N, color: '#DC2626' }
        ]
      });

      return {
        id: `I4_P1_DIST_${M}${N}_${rStr}`,
        skillId: 'I4_RAYON_DIAMETRE',
        skillLabel: 'Utiliser l’égalité des rayons d’un même cercle',
        prompt: `Les points <span class="math-inline">${M}</span> et <span class="math-inline">${N}</span> appartiennent tous les deux au cercle de centre O. Sachant que <span class="math-inline">O${M} = ${rStr} cm</span>, quelle est la longueur <span class="math-inline">O${N}</span> (en cm) ?`,
        svgHtml: fig,
        inputType: 'number',
        keypad: 'decimal',
        unitSuffix: 'cm',
        answer: rStr,
        displayAnswer: `${rStr} cm`,
        hint: 'Tous les points d’un cercle sont situés à la même distance du centre O.',
        explanation: `[O${M}] et [O${N}] sont deux rayons du même cercle : <span class="math-inline">O${N} = O${M} = <strong>${rStr} cm</strong></span>.`
      };
    },

    // 4. Appartenance directe : Cercle vs Disque
    appartenanceCercleDisqueDirect() {
      const P = MathFmt.pick(['A', 'B', 'K', 'M', 'S']);
      const r = MathFmt.randInt(5, 9);
      const isInside = MathFmt.randInt(0, 1) === 0;
      const dist = isInside ? MathFmt.randInt(2, r - 1) : MathFmt.randInt(r + 1, r + 5);

      if (isInside) {
        const right = `${P} appartient au disque, mais pas au cercle (car O${P} < ${r} cm)`;
        return {
          id: `I4_P1_CD_IN_${P}_${r}_${dist}`,
          skillId: 'I4_CERCLE_DISQUE',
          skillLabel: 'Distinguer cercle et disque (cas OM < R)',
          prompt: `On considère le cercle et le disque de centre O et de rayon <span class="math-inline">R = ${r} cm</span>.<br>Un point <strong>${P}</strong> vérifie <span class="math-inline">O${P} = ${dist} cm</span>. Quelle affirmation est <strong>exacte</strong> ?`,
          inputType: 'choice',
          choices: MathFmt.shuffle([
            right,
            `${P} appartient au cercle et au disque`,
            `${P} appartient au cercle, mais pas au disque`,
            `${P} n’appartient ni au cercle ni au disque`
          ]),
          answer: right,
          displayAnswer: right,
          hint: `Compare O${P} = ${dist} cm avec le rayon R = ${r} cm : le point ${P} est à l'intérieur.`,
          explanation: `Comme <span class="math-inline">O${P} = ${dist} cm &lt; ${r} cm</span>, le point ${P} est à l’intérieur : il <strong>appartient au disque</strong> (car ${dist} ≤ ${r}), mais <strong>pas au cercle</strong> (car ${dist} ≠ ${r}).`
        };
      } else {
        const right = `${P} n’appartient ni au cercle ni au disque (car O${P} > ${r} cm)`;
        return {
          id: `I4_P1_CD_OUT_${P}_${r}_${dist}`,
          skillId: 'I4_CERCLE_DISQUE',
          skillLabel: 'Distinguer cercle et disque (cas OM > R)',
          prompt: `On considère le cercle et le disque de centre O et de rayon <span class="math-inline">R = ${r} cm</span>.<br>Un point <strong>${P}</strong> vérifie <span class="math-inline">O${P} = ${dist} cm</span>. Quelle affirmation est <strong>exacte</strong> ?`,
          inputType: 'choice',
          choices: MathFmt.shuffle([
            right,
            `${P} appartient au disque, mais pas au cercle`,
            `${P} appartient au cercle, mais pas au disque`,
            `${P} appartient au cercle et au disque`
          ]),
          answer: right,
          displayAnswer: right,
          hint: `Compare O${P} = ${dist} cm avec le rayon R = ${r} cm : le point ${P} est trop loin du centre.`,
          explanation: `Comme <span class="math-inline">O${P} = ${dist} cm &gt; ${r} cm</span>, le point ${P} est à l’extérieur : il <strong>n’appartient ni au cercle ni au disque</strong>.`
        };
      }
    },

    // 5. Périmètre d'un triangle OAB inscrit dans un cercle de rayon R
    perimetreSecteurOAB() {
      const [A, B] = MathFmt.shuffle(['A', 'B', 'E', 'F', 'M', 'N']).slice(0, 2);
      const r = MathFmt.randInt(4, 9);
      const ab = MathFmt.randInt(5, 11);
      const perim = 2 * r + ab;
      const fig = window.ISLANDS_DATA[4]._circleSvg({
        segments: [
          { p1: 'O', deg2: 35, label: `${r} cm`, dy: -10, color: '#0E7490' },
          { p1: 'O', deg2: 135, color: '#0E7490' },
          { deg1: 35, deg2: 135, label: `${ab} cm`, dy: -10, color: '#132A3E' }
        ],
        points: [
          { deg: 35, label: A },
          { deg: 135, label: B }
        ]
      });

      return {
        id: `I4_P1_PER_${A}${B}_${r}_${ab}`,
        skillId: 'I4_RAYON_DIAMETRE',
        skillLabel: 'Calculer un périmètre en utilisant l’égalité des rayons',
        prompt: `Les points <span class="math-inline">${A}</span> et <span class="math-inline">${B}</span> sont sur le cercle de centre O et de rayon <span class="math-inline">${r} cm</span>, et <span class="math-inline">${A}${B} = ${ab} cm</span>.<br>Calcule le <strong>périmètre du triangle O${A}${B}</strong> (en cm) :`,
        svgHtml: fig,
        inputType: 'number',
        keypad: 'number',
        unitSuffix: 'cm',
        answer: String(perim),
        displayAnswer: `${perim} cm`,
        hint: `Dans le triangle O${A}${B}, les côtés [O${A}] et [O${B}] sont tous les deux des rayons de ${r} cm.`,
        explanation: `<span class="math-inline">O${A} = O${B} = ${r} cm</span>, donc le périmètre vaut <span class="math-inline">${r} + ${r} + ${ab} = <strong>${perim} cm</strong></span>.`
      };
    },

    // ========================================================================
    // PONTON 2 — APPROFONDISSEMENT, PIÈGE DU BORD & INTERSECTIONS (Chrono libre)
    // ========================================================================

    // 1. Piège du bord : Un point SUR le cercle appartient-il au disque ?
    piegeBordCercleDisque() {
      const M = MathFmt.pick(['A', 'M', 'P', 'R', 'T']);
      const r = MathFmt.pick([4.5, 5, 6, 7.5, 8]);
      const rStr = MathFmt.formatDec(r);
      const right = `Oui, car M appartient au cercle et tout point du cercle appartient aussi au disque (OM ≤ ${rStr} cm)`;
      const trap = `Non, car M est sur le cercle (le bord) et non à l’intérieur`;

      return {
        id: `I4_P2_BORD_${M}_${rStr}`,
        skillId: 'I4_CERCLE_DISQUE',
        skillLabel: 'Subtilité : tout point du cercle appartient aussi au disque',
        prompt: `On considère le cercle <span class="math-inline">(𝒞)</span> et le disque <span class="math-inline">(𝒟)</span> de même centre O et de rayon <span class="math-inline">${rStr} cm</span>.<br>Un point <strong>${M}</strong> vérifie <span class="math-inline">O${M} = ${rStr} cm</span>. Le point <strong>${M}</strong> appartient-il au <strong>disque (𝒟)</strong> ?`,
        inputType: 'choice',
        choices: MathFmt.shuffle([
          right,
          trap,
          `Non, car pour appartenir au disque il faut que O${M} < ${rStr} cm`,
          `On ne peut pas le savoir sans figure`
        ]),
        answer: right,
        displayAnswer: right,
        hint: 'Le disque contient tous les points situés à une distance INFÉRIEURE OU ÉGALE au rayon (OM ≤ R).',
        explanation: `Un point M appartient au disque lorsque <span class="math-inline">OM ≤ ${rStr} cm</span> (« inférieure <strong>ou égale</strong> »). Comme <span class="math-inline">O${M} = ${rStr} cm</span>, <strong>${M} appartient bien au disque</strong> (en plus d’appartenir au cercle) !`,
        diagnose(raw) {
          if (raw === trap) {
            return `Piège classique ! Contrairement au langage courant, en mathématiques <strong>le disque comprend aussi son bord</strong> (le cercle). Tout point du cercle appartient donc au disque.`;
          }
          return null;
        }
      };
    },

    // 2. Définition ensembliste (cercle vs disque)
    definitionEnsembliste() {
      const r = MathFmt.pick([3.5, 4, 5.5, 6, 7]);
      const rStr = MathFmt.formatDec(r);
      const isDisk = MathFmt.randInt(0, 1) === 0;

      if (isDisk) {
        const right = `Le disque de centre O et de rayon ${rStr} cm`;
        return {
          id: `I4_P2_ENS_D_${rStr}`,
          skillId: 'I4_CERCLE_DISQUE',
          skillLabel: 'Caractériser un disque comme ensemble de points',
          prompt: `Quel ensemble géométrique correspond à : <em>« Tous les points situés à une distance <strong>inférieure ou égale</strong> à ${rStr} cm du point O »</em> ?`,
          inputType: 'choice',
          choices: MathFmt.shuffle([
            right,
            `Le cercle de centre O et de rayon ${rStr} cm`,
            `Le cercle de centre O et de diamètre ${rStr} cm`,
            `La médiatrice du segment de longueur ${rStr} cm`
          ]),
          answer: right,
          displayAnswer: right,
          hint: '« Inférieure ou égale » (OM ≤ R) inclut tout l’intérieur + le contour.',
          explanation: `La condition <span class="math-inline">OM ≤ ${rStr} cm</span> définit <strong>le disque de centre O et de rayon ${rStr} cm</strong>.`
        };
      } else {
        const right = `Le cercle de centre O et de rayon ${rStr} cm`;
        return {
          id: `I4_P2_ENS_C_${rStr}`,
          skillId: 'I4_CERCLE_DISQUE',
          skillLabel: 'Caractériser un cercle comme ensemble de points',
          prompt: `Quel ensemble géométrique correspond à : <em>« Tous les points situés à une distance <strong>égale</strong> à ${rStr} cm du point O »</em> ?`,
          inputType: 'choice',
          choices: MathFmt.shuffle([
            right,
            `Le disque de centre O et de rayon ${rStr} cm`,
            `Le disque de centre O et de diamètre ${rStr} cm`,
            `Le segment d’extrémité O et de longueur ${rStr} cm`
          ]),
          answer: right,
          displayAnswer: right,
          hint: '« Distance égale à R » (OM = R) désigne uniquement le contour.',
          explanation: `La condition <span class="math-inline">OM = ${rStr} cm</span> définit <strong>le cercle de centre O et de rayon ${rStr} cm</strong>.`
        };
      }
    },

    // 3. Intersection de deux cercles
    intersectionDeuxCercles() {
      const [A, B, M] = GeoLabels.triplet();
      const r1 = MathFmt.randInt(4, 8);
      const r2 = MathFmt.randInt(5, 9);
      const sum = r1 + r2;

      return {
        id: `I4_P2_INT_${A}${B}${M}_${r1}_${r2}`,
        skillId: 'I4_RAYON_DIAMETRE',
        skillLabel: 'Exploiter l’intersection de deux cercles',
        prompt: `Le cercle <span class="math-inline">(𝒞₁)</span> de centre <strong>${A}</strong> et de rayon <span class="math-inline">${r1} cm</span> coupe le cercle <span class="math-inline">(𝒞₂)</span> de centre <strong>${B}</strong> et de rayon <span class="math-inline">${r2} cm</span> en un point <strong>${M}</strong>.<br>Calcule la somme des longueurs <span class="math-inline">${A}${M} + ${B}${M}</span> (en cm) :`,
        inputType: 'number',
        keypad: 'number',
        unitSuffix: 'cm',
        answer: String(sum),
        displayAnswer: `${sum} cm`,
        hint: `Comme ${M} est sur (𝒞₁), ${A}${M} = ${r1} cm. Comme ${M} est aussi sur (𝒞₂), ${B}${M} = ${r2} cm.`,
        explanation: `• <span class="math-inline">${M} ∈ (𝒞₁)</span> donc <span class="math-inline">${A}${M} = ${r1} cm</span>.<br>• <span class="math-inline">${M} ∈ (𝒞₂)</span> donc <span class="math-inline">${B}${M} = ${r2} cm</span>.<br>• <span class="math-inline">${A}${M} + ${B}${M} = ${r1} + ${r2} = <strong>${sum} cm</strong></span>.`
      };
    },

    // 4. Diamètre et milieu
    diametreEtMilieu() {
      const [A, B] = MathFmt.shuffle(['A', 'B', 'E', 'F', 'R', 'S']).slice(0, 2);
      const r = MathFmt.pick([3.8, 4.5, 5.2, 6.4, 7.5]);
      const d = +(r * 2).toFixed(1);
      const dStr = MathFmt.formatDec(d);
      const rStr = MathFmt.formatDec(r);

      return {
        id: `I4_P2_DIAMID_${A}${B}_${dStr}`,
        skillId: 'I4_VOCABULAIRE_CERCLE',
        skillLabel: 'Relier diamètre d’un cercle et milieu d’un segment',
        prompt: `Le segment <span class="math-inline">[${A}${B}]</span> est un <strong>diamètre</strong> d’un cercle de centre O et on sait que <span class="math-inline">${A}${B} = ${dStr} cm</span>.<br>Calcule la longueur <span class="math-inline">O${A}</span> (en cm) :`,
        inputType: 'number',
        keypad: 'decimal',
        unitSuffix: 'cm',
        answer: rStr,
        displayAnswer: `${rStr} cm`,
        hint: 'Le centre O d’un cercle est le milieu de chacun de ses diamètres !',
        explanation: `Comme <span class="math-inline">[${A}${B}]</span> est un diamètre de centre O, O est le milieu de [${A}${B}] : <span class="math-inline">O${A} = ${dStr} ÷ 2 = <strong>${rStr} cm</strong></span>.`
      };
    },

    // 5. Logique : Tout diamètre est une corde, la réciproque est fausse
    logiqueCordeDiametre() {
      const right = 'Vrai : un diamètre relie deux points du cercle, c’est donc une corde particulière qui passe par le centre';
      return {
        id: 'I4_P2_LOG_CD',
        skillId: 'I4_VOCABULAIRE_CERCLE',
        skillLabel: 'Distinguer implication directe et réciproque (corde / diamètre)',
        prompt: `Affirmation : <em>« Tout diamètre d’un cercle est aussi une corde de ce cercle. »</em><br>Cette affirmation est-elle vraie ou fausse ?`,
        inputType: 'choice',
        choices: MathFmt.shuffle([
          right,
          'Faux : une corde ne passe jamais par le centre du cercle',
          'Faux : un diamètre est deux fois plus grand qu’une corde',
          'Vrai : toute corde d’un cercle est aussi un diamètre'
        ]),
        answer: right,
        displayAnswer: right,
        hint: 'Quelle est la définition d’une corde ? Un segment dont les deux extrémités sont sur le cercle.',
        explanation: `<strong>Vrai !</strong> Une corde est un segment reliant deux points du cercle. Un diamètre relie bien deux points du cercle (en passant en plus par le centre) : tout diamètre est donc une corde (mais l’inverse est faux).`
      };
    },

    // 6. Lecture de plusieurs points sur figure SVG (cercle vs disque)
    lecturePointsSvg() {
      const fig = window.ISLANDS_DATA[4]._circleSvg({
        fillDisk: true,
        segments: [{ p1: 'O', deg2: 0, label: 'R', dy: -8, color: '#0E7490' }],
        points: [
          { deg: 140, dist: 46, label: 'A', color: '#16A34A' },
          { deg: 55,  dist: 88, label: 'B', color: '#0E7490' },
          { deg: 220, dist: 88, label: 'C', color: '#0E7490' },
          { deg: 320, dist: 112, label: 'D', color: '#DC2626' }
        ]
      });

      if (MathFmt.randInt(0, 1) === 0) {
        const right = 'Les points A, B et C (car ils sont à l’intérieur ou sur le bord)';
        return {
          id: 'I4_P2_PTS_DISK',
          skillId: 'I4_CERCLE_DISQUE',
          skillLabel: 'Identifier sur une figure tous les points d’un disque',
          prompt: `Observe la figure ci-dessous (le cercle de centre O et son disque coloré). Quels points appartiennent au <strong>disque</strong> ?`,
          svgHtml: fig,
          inputType: 'choice',
          choices: MathFmt.shuffle([
            right,
            'Uniquement le point A (car B et C sont sur le cercle)',
            'Uniquement les points B et C',
            'Tous les points A, B, C et D'
          ]),
          answer: right,
          displayAnswer: 'A, B et C',
          hint: 'Le disque contient le point intérieur A ainsi que les points B et C situés sur le bord.',
          explanation: `A est à l’intérieur (<span class="math-inline">OA &lt; R</span>), et B et C sont sur le contour (<span class="math-inline">OB = OC = R</span>) : les points <strong>A, B et C</strong> appartiennent donc au disque.`
        };
      } else {
        const right = 'Uniquement les points B et C (car OB = OC = R)';
        return {
          id: 'I4_P2_PTS_CIRC',
          skillId: 'I4_CERCLE_DISQUE',
          skillLabel: 'Identifier sur une figure tous les points d’un cercle',
          prompt: `Observe la figure ci-dessous. Quels points appartiennent au <strong>cercle</strong> de centre O ?`,
          svgHtml: fig,
          inputType: 'choice',
          choices: MathFmt.shuffle([
            right,
            'Les points A, B et C',
            'Uniquement le point A',
            'Les points B, C et D'
          ]),
          answer: right,
          displayAnswer: 'B et C',
          hint: 'Le cercle correspond uniquement au trait bleu (distance exactement égale au rayon R).',
          explanation: `Seuls <strong>B et C</strong> sont situés sur le contour à la distance exacte R du centre O.`
        };
      }
    }
  },

  generateStage1() {
    const g = this.generators;
    return [
      g.vocabulaireCercleSvg.bind(g),
      g.rayonDiametreDirect.bind(g),
      g.distanceCentreDirect.bind(g),
      g.appartenanceCercleDisqueDirect.bind(g),
      g.vocabulaireCercleSvg.bind(g),
      g.perimetreSecteurOAB.bind(g)
    ];
  },

  generateStage2() {
    const g = this.generators;
    return [
      g.piegeBordCercleDisque.bind(g),
      g.definitionEnsembliste.bind(g),
      g.intersectionDeuxCercles.bind(g),
      g.diametreEtMilieu.bind(g),
      g.logiqueCordeDiametre.bind(g),
      g.lecturePointsSvg.bind(g),
      g.piegeBordCercleDisque.bind(g),
      g.intersectionDeuxCercles.bind(g)
    ];
  },

  generateSpiralPool(count) {
    const g = this.generators;
    const fns = [
      g.vocabulaireCercleSvg, g.rayonDiametreDirect, g.distanceCentreDirect,
      g.appartenanceCercleDisqueDirect, g.piegeBordCercleDisque,
      g.definitionEnsembliste, g.intersectionDeuxCercles
    ];
    return App.buildStratifiedDeck(fns.map(fn => fn.bind(g)), count);
  },

  // ==========================================================================
  // PONTON 4 — LE VOYAGE : LA BALISE D'ALEXANDRIE (5 paliers paramétrés)
  // ==========================================================================
  generateStage4() {
    const porteeR = MathFmt.pick([6.5, 7.5, 8.5, 9.5]);
    const diamD = +(porteeR * 2).toFixed(1);
    const rStr = MathFmt.formatDec(porteeR);
    const dStr = MathFmt.formatDec(diamD);

    const navDist = +(porteeR - 1.5).toFixed(1);
    const navStr = MathFmt.formatDec(navDist);

    const porteeP2 = MathFmt.randInt(4, 7);
    const sumTriang = +(porteeR + porteeP2).toFixed(1);
    const sumTriangStr = MathFmt.formatDec(sumTriang);

    const recifR = MathFmt.randInt(3, 5);
    const safeDist = recifR + 2;

    return [
      {
        id: `I4_VOY_1_${dStr}`,
        skillId: 'I4_RAYON_DIAMETRE',
        skillLabel: 'Palier 1/5 — Portée lumineuse du phare d’Alexandrie',
        storyContext: `🗼 <strong>Le Voyage — La Balise d’Alexandrie (Palier 1/5) :</strong> Le faisceau du phare O éclaire un disque maritime de <strong>diamètre</strong> <span class="math-inline">${dStr} km</span>.`,
        prompt: 'Calcule le <strong>rayon de portée</strong> <span class="math-inline">R</span> du phare (en km) :',
        inputType: 'number',
        keypad: 'decimal',
        unitSuffix: 'km',
        answer: rStr,
        displayAnswer: `${rStr} km`,
        hint: 'Le rayon est égal à la moitié du diamètre : R = D ÷ 2.',
        explanation: `<span class="math-inline">R = ${dStr} ÷ 2 = <strong>${rStr} km</strong></span>.`
      },
      {
        id: `I4_VOY_2_${navStr}`,
        skillId: 'I4_CERCLE_DISQUE',
        skillLabel: 'Palier 2/5 — Position du galion dans la zone éclairée',
        storyContext: `⛵ <strong>La Balise d’Alexandrie (Palier 2/5) :</strong> Le phare O a donc une portée de rayon <span class="math-inline">R = ${rStr} km</span>. Le galion N navigue à <span class="math-inline">ON = ${navStr} km</span> du phare.`,
        prompt: 'Le galion N est-il éclairé par le phare ? Choisis la justification exacte :',
        inputType: 'choice',
        choices: MathFmt.shuffle([
          `Oui, car ON < ${rStr} km : N est à l’intérieur du disque éclairé`,
          `Non, car pour être éclairé il faut que ON = ${rStr} km`,
          `Non, car ON > ${rStr} km : N est hors du disque`,
          `Oui, car N est situé exactement sur le cercle limite`
        ]),
        answer: `Oui, car ON < ${rStr} km : N est à l’intérieur du disque éclairé`,
        displayAnswer: `Oui (ON = ${navStr} km < ${rStr} km)`,
        hint: `Compare la distance ON = ${navStr} km avec le rayon du disque R = ${rStr} km.`,
        explanation: `Comme <span class="math-inline">ON = ${navStr} km &lt; ${rStr} km</span>, le navire se trouve à l’intérieur du disque éclairé.`
      },
      {
        id: 'I4_VOY_3',
        skillId: 'I4_VOCABULAIRE_CERCLE',
        skillLabel: 'Palier 3/5 — Ligne de sonde entre deux bouées du cercle limite',
        storyContext: '⚓ <strong>La Balise d’Alexandrie (Palier 3/5) :</strong> Deux bouées A et B sont ancrées sur le cercle limite de portée, mais le segment [AB] ne passe pas par le phare O.',
        prompt: 'Quel nom géométrique porte le segment <span class="math-inline">[AB]</span> pour ce cercle ?',
        inputType: 'choice',
        choices: MathFmt.shuffle([
          'Une corde du cercle',
          'Un diamètre du cercle',
          'Un rayon du cercle',
          'Un arc de cercle'
        ]),
        answer: 'Une corde du cercle',
        displayAnswer: 'Une corde du cercle',
        hint: 'Un segment reliant deux points d’un cercle sans passer par le centre.',
        explanation: 'Le segment [AB] relie deux points du cercle : c’est <strong>une corde</strong>.'
      },
      {
        id: `I4_VOY_4_${sumTriangStr}`,
        skillId: 'I4_RAYON_DIAMETRE',
        skillLabel: 'Palier 4/5 — Triangulation au croisement de deux portées',
        storyContext: `🧭 <strong>La Balise d’Alexandrie (Palier 4/5) :</strong> Le navire M mouille à l’intersection du cercle de centre O (rayon <span class="math-inline">${rStr} km</span>) et du cercle de centre P (rayon <span class="math-inline">${porteeP2} km</span>).`,
        prompt: 'Calcule la somme des distances <span class="math-inline">MO + MP</span> (en km) :',
        inputType: 'number',
        keypad: 'decimal',
        unitSuffix: 'km',
        answer: sumTriangStr,
        displayAnswer: `${sumTriangStr} km`,
        hint: `M appartient aux deux cercles : MO = ${rStr} km et MP = ${porteeP2} km.`,
        explanation: `<span class="math-inline">MO + MP = ${rStr} + ${porteeP2} = <strong>${sumTriangStr} km</strong></span>.`
      },
      {
        id: `I4_VOY_5_${safeDist}`,
        skillId: 'I4_CERCLE_DISQUE',
        skillLabel: 'Palier 5/5 — Évitement du disque de récifs',
        storyContext: `🪨 <strong>La Balise d’Alexandrie (Palier 5/5) :</strong> Une zone de récifs dangereux forme un <strong>disque</strong> de centre S et de rayon <span class="math-inline">${recifR} km</span>. Pour éviter tout danger (y compris sur le bord du disque), le navire doit passer à <span class="math-inline">2 km</span> au-delà du bord.`,
        prompt: 'À quelle distance <span class="math-inline">SN</span> du centre S (en km) le navire doit-il passer ?',
        inputType: 'number',
        keypad: 'number',
        unitSuffix: 'km',
        answer: String(safeDist),
        displayAnswer: `${safeDist} km`,
        hint: `Ajoute 2 km au rayon du disque de récifs (${recifR} km).`,
        explanation: `Pour être à 2 km à l’extérieur du disque de rayon ${recifR} km : <span class="math-inline">SN = ${recifR} + 2 = <strong>${safeDist} km</strong></span>.`
      }
    ];
  },

  // ==========================================================================
  // ÉPREUVE 5 (BONUS) — L'ÉNIGME DU PIRATE EN 2 ACTES (Quadrillage 16 bouées)
  // ==========================================================================
  generateStage5() {
    const [O, P, Q] = MathFmt.shuffle(['O', 'P', 'Q', 'A', 'K', 'S']).slice(0, 3);
    const x0 = 64, y0 = 48, dx = 64, dy = 58;
    const gx = (c) => x0 + c * dx;
    const gy = (r) => y0 + r * dy;

    // Symétrie aléatoire Est / Ouest sur le quadrillage (1 carreau = 1 mille marin)
    const isEast = MathFmt.randInt(0, 1) === 0;
    // O en D3 (c=3, r=2)
    // Si Est : P en F1 (c=5, r=0), Q en F4 (c=5, r=3) -> Cible unique : F3 (c=5, r=2)
    // Si Ouest : P en B1 (c=1, r=0), Q en B4 (c=1, r=3) -> Cible unique : B3 (c=1, r=2)
    const pCol = isEast ? 5 : 1;
    const pGrid = isEast ? 'F1' : 'B1';
    const qGrid = isEast ? 'F4' : 'B4';
    const targetGrid = isEast ? 'F3' : 'B3';
    const otherGrid = 'D1';

    const rawBuoys = [
      { c: pCol, r: 2, grid: targetGrid, isTarget: true },
      { c: 3, r: 0, grid: otherGrid, diag: `La bouée en D1 est bien à 2 milles de ${O} et de ${P}, mais sa distance à ${Q} (${qGrid}) dépasse 2 milles (hors du disque de ${Q}) !` },
      { c: isEast ? 1 : 5, r: 2, grid: isEast ? 'B3' : 'F3', diag: `Cette bouée est bien sur le cercle de centre ${O} et de rayon 2 milles, mais elle est beaucoup trop loin de ${P} (${pGrid}) !` },
      { c: 3, r: 4, grid: 'D5', diag: `La bouée en D5 est bien à 2 milles de ${O}, mais elle n'appartient pas au cercle de centre ${P} !` },
      { c: isEast ? 4 : 2, r: 1, grid: isEast ? 'E2' : 'C2', diag: `Piège de la diagonale ! Une diagonale de 1 carreau vaut environ 1,4 mille (et non 2 milles) : cette bouée n'est ni sur le cercle de ${O} ni sur celui de ${P} !` },
      { c: isEast ? 4 : 2, r: 3, grid: isEast ? 'E4' : 'C4', diag: `En diagonale de ${O} (D3), cette bouée n'est pas à 2 milles exacts de ${O}.` },
      { c: pCol, r: 1, grid: isEast ? 'F2' : 'B2', diag: `Cette bouée est à 1 mille de ${P} (${pGrid}) : elle est à l'intérieur du disque de ${P}, mais pas sur le cercle de rayon 2 milles !` },
      { c: isEast ? 4 : 2, r: 2, grid: isEast ? 'E3' : 'C3', diag: `Cette bouée est à 1 mille de ${O} (D3) : elle est à l'intérieur du cercle de ${O}, pas dessus !` },
      { c: 3, r: 1, grid: 'D2', diag: `Cette bouée est à 1 mille de ${O} (D3), donc à l'intérieur du cercle de rayon 2 milles.` },
      { c: 3, r: 3, grid: 'D4', diag: `Cette bouée est à 1 mille de ${O} (D3), donc à l'intérieur du cercle de rayon 2 milles.` },
      { c: isEast ? 2 : 4, r: 2, grid: isEast ? 'C3' : 'E3', diag: `Cette bouée est à 1 mille de ${O} (D3), à l'opposé de ${P}.` },
      { c: isEast ? 6 : 0, r: 0, grid: isEast ? 'G1' : 'A1', diag: `Cette bouée est à 1 mille de ${P} (${pGrid}), pas à 2 milles.` },
      { c: isEast ? 7 : 0, r: 2, grid: isEast ? 'H3' : 'A3', diag: `Cette bouée est trop éloignée de ${O} (D3).` },
      { c: pCol, r: 4, grid: isEast ? 'F5' : 'B5', diag: `Cette bouée est à 4 milles de ${P} (${pGrid}), donc en dehors du cercle de rayon 2 milles.` },
      { c: isEast ? 2 : 4, r: 0, grid: isEast ? 'C1' : 'E1', diag: `Cette bouée est à 1 mille de D1, pas à 2 milles de ${O}.` },
      { c: isEast ? 6 : 0, r: 3, grid: isEast ? 'G4' : 'A4', diag: `Cette bouée est à 1 mille de ${Q} (${qGrid}), mais pas sur le cercle de ${O}.` }
    ];

    const shuffledBuoys = MathFmt.shuffle(rawBuoys);
    let targetBuoyId = '';
    const buoyDiagMap = {};

    const targets = shuffledBuoys.map((b, idx) => {
      const bName = `B${idx + 1}`;
      if (b.isTarget) targetBuoyId = bName;
      else buoyDiagMap[bName] = b.diag;
      return {
        id: bName,
        label: bName,
        display: `Bouée ${bName} (case ${b.grid})`,
        x: gx(b.c),
        y: gy(b.r)
      };
    });

    const mapSvg = SVGTools.treasureMap({
      width: 600,
      height: 340,
      grid: { cols: 8, rows: 5, x0, y0, dx, dy, colLabels: ['A','B','C','D','E','F','G','H'], rowLabels: ['1','2','3','4','5'] },
      landmarks: [
        { x: gx(3), y: gy(2), label: O, color: '#0E7490' },
        { x: gx(pCol), y: gy(0), label: P, color: '#7C3AED' },
        { x: gx(pCol), y: gy(3), label: Q, color: '#16A34A' }
      ],
      targets
    });

    // Acte II : Code à 4 chiffres lié à la triangulation
    const r1 = MathFmt.randInt(6, 13);
    const d1 = r1 * 2; // Diamètre du cercle de centre O (12 à 26)
    const r2 = MathFmt.randInt(7, 15); // Rayon du cercle de centre P
    const sumOMPM = r1 + r2; // 2 chiffres (13 à 28)
    const r3 = MathFmt.randInt(11, 24); // Rayon du cercle de centre Q
    const diamQ = r3 * 2; // 2 chiffres (22 à 48)
    const code = `${sumOMPM}${diamQ}`;

    return [
      // ACTE I — LA CARTE (3 coups de pelle parmi 16 bouées)
      {
        id: `I4_PIR_ACT1_${targetBuoyId}`,
        skillId: 'I4_CERCLE_DISQUE',
        skillLabel: 'Énigme du Pirate · Acte I : Triangulation par cercles et disques (16 bouées)',
        storyContext: '🏴‍☠️ <strong>Les Trois Balises du Lagon — Acte I : La Carte (3 coups de pelle) :</strong> Sur ce quadrillage, <strong>1 carreau = 1 mille marin</strong>. Aucun cercle n’est tracé : repère les distances sur ton <strong>ardoise</strong> !',
        prompt: `Les trois phares sont placés en <strong>${O}</strong> (D3), <strong>${P}</strong> (${pGrid}) et <strong>${Q}</strong> (${qGrid}).<br>
          <strong>Clique sur l'unique bouée M</strong> (<span class="math-inline">B1</span> à <span class="math-inline">B16</span>) qui vérifie simultanément :<br>
          <strong>• Condition 1 :</strong> M appartient au <strong>cercle</strong> de centre <strong>${O}</strong> et de rayon <strong>2 milles</strong>.<br>
          <strong>• Condition 2 :</strong> M appartient au <strong>cercle</strong> de centre <strong>${P}</strong> et de rayon <strong>2 milles</strong>.<br>
          <strong>• Condition 3 :</strong> M appartient au <strong>disque</strong> de centre <strong>${Q}</strong> et de rayon <strong>2 milles</strong>.`,
        svgHtml: mapSvg,
        inputType: 'interactive',
        answer: targetBuoyId,
        displayAnswer: `Bouée ${targetBuoyId} (en ${targetGrid})`,
        diagnoseTarget(clickedId) {
          return buoyDiagMap[clickedId] || null;
        },
        hint: `Sur le quadrillage, les points situés à 2 milles exacts de ${O} (D3) sont à 2 carreaux horizontalement ou verticalement (B3, F3, D1, D5).`,
        progressiveHints: [
          `Les deux seules bouées situées à la fois à 2 carreaux de <strong>${O} (D3)</strong> et à 2 carreaux de <strong>${P} (${pGrid})</strong> sont <strong>${targetGrid}</strong> et <strong>D1</strong>.`,
          `Vérifie la condition 3 avec le phare <strong>${Q} (${qGrid})</strong> : la distance de ${Q} à <strong>${targetGrid}</strong> vaut 1 mille (≤ 2 milles, donc dans le disque !). Clique sur la bouée <strong>${targetBuoyId}</strong> !`
        ],
        explanation: `• Sur le cercle de centre ${O} (D3) et de rayon 2 : <span class="math-inline">${O}M = 2</span>.<br>
          • Sur le cercle de centre ${P} (${pGrid}) et de rayon 2 : <span class="math-inline">${P}M = 2</span> (ce qui laisse ${targetGrid} et D1).<br>
          • Dans le disque de centre ${Q} (${qGrid}) et de rayon 2 : <span class="math-inline">${Q}M = 1 ≤ 2</span>.<br>
          L’unique bouée possible est en <strong>${targetGrid}</strong> : la bouée <strong>${targetBuoyId}</strong> !`
      },
      // ACTE II — LE CADENAS DU COFFRE (3 essais)
      {
        id: `I4_PIR_ACT2_${code}`,
        skillId: 'I4_RAYON_DIAMETRE',
        skillLabel: 'Énigme du Pirate · Acte II : Calculer les distances du cadenas',
        storyContext: `💰 <strong>Les Trois Balises du Lagon — Acte II : Le Cadenas (3 essais) :</strong> Tu as remonté le coffre attaché à la bouée <strong>M (${targetBuoyId} en ${targetGrid})</strong> !`,
        prompt: `Le journal de bord révèle les vraies dimensions des cercles autour de cette bouée <strong>M</strong> :<br>
          <strong>• Donnée 1 :</strong> La bouée M appartient au cercle de centre <strong>${O}</strong> et de <strong>diamètre ${d1} km</strong>.<br>
          <strong>• Donnée 2 :</strong> La bouée M appartient aussi au cercle de centre <strong>${P}</strong> et de <strong>rayon ${r2} km</strong>.<br>
          <strong>• Donnée 3 :</strong> La balise de sécurité <strong>${Q}</strong> éclaire un disque de <strong>rayon ${r3} km</strong>.<br>
          Compose le <strong>code à 4 chiffres</strong> en accolant la somme <span class="math-inline">${O}M + ${P}M</span> suivie du <strong>diamètre</strong> du disque de ${Q} :`,
        inputType: 'number',
        keypad: 'number',
        answer: code,
        displayAnswer: `${code} (${O}M + ${P}M = ${sumOMPM} km et diamètre de ${Q} = ${diamQ} km)`,
        hint: `1) ${O}M est le rayon (moitié du diamètre ${d1} km). 2) ${P}M = ${r2} km. 3) Le diamètre du disque de ${Q} vaut 2 × ${r3} km.`,
        progressiveHints: [
          `• <span class="math-inline">${O}M = ${d1} ÷ 2 = <strong>${r1} km</strong></span> et <span class="math-inline">${P}M = <strong>${r2} km</strong></span>, donc <span class="math-inline">${O}M + ${P}M = <strong>${sumOMPM}</strong></span>.`,
          `• Le diamètre du disque de ${Q} vaut <span class="math-inline">2 × ${r3} = <strong>${diamQ}</strong></span>. Accole <strong>${sumOMPM}</strong> et <strong>${diamQ}</strong> !`
        ],
        explanation: `• <span class="math-inline">${O}M = ${d1} ÷ 2 = ${r1} km</span> et <span class="math-inline">${P}M = ${r2} km</span> → <span class="math-inline">${O}M + ${P}M = <strong>${sumOMPM}</strong></span>.<br>
          • Diamètre du disque de ${Q} : <span class="math-inline">2 × ${r3} = <strong>${diamQ}</strong></span>.<br>
          • Le code du cadenas est donc <strong>${code}</strong> !`
      }
    ];
  }
};
