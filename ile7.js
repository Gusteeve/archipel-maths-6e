/**
 * ============================================================================
 * ÎLE 7 — DIVISION EUCLIDIENNE, DIVISION DÉCIMALE ET DURÉES
 * Programme 6ème (Cycle 3) — Standard V3 : Pioche stratifiée, Fiche Méthode,
 * Coups de pouce progressifs (2 niveaux), Ponton 4 (Choisir / Écrire / Réaliser)
 * et Énigme du Pirate en 2 actes (Atoll Volcanique -> Cadenas 4 chiffres).
 * ============================================================================
 */
window.ISLANDS_DATA[7] = {
  voyageTitle: "La Traversée du Détroit de Magellan et le Partage des Vivres",
  pirateTitle: "Le Sablier du Capitaine Flint : Acte I, repère la bonne balise parmi 16 bouées (3 coups de pelle) ; Acte II, compose le code à 4 chiffres (3 essais).",

  methodSheet: `
    <div style="line-height:1.7;">
      <h4 style="color:#0E7490; margin:0 0 8px;">1. La division euclidienne (division entière)</h4>
      <p style="margin:0 0 8px;">Effectuer la division euclidienne d’un nombre entier (le <strong>dividende</strong>) par un entier non nul (le <strong>diviseur</strong>), c’est trouver deux entiers — le <strong>quotient</strong> et le <strong>reste</strong> — tels que :<br>
      <span class="math-inline">Dividende = diviseur × quotient + reste</span> &nbsp;avec toujours&nbsp; <span class="math-inline">reste &lt; diviseur</span>.</p>
      <ul style="margin:0 0 10px; padding-left:20px;">
        <li><strong>Critères de divisibilité :</strong> un entier est divisible par <strong>2</strong> s’il se termine par 0, 2, 4, 6 ou 8 ; par <strong>5</strong> s’il se termine par 0 ou 5 ; par <strong>10</strong> s’il se termine par 0.</li>
        <li>Un entier est divisible par <strong>3</strong> (ou par <strong>9</strong>) si la <strong>somme de ses chiffres</strong> est un multiple de 3 (ou de 9).</li>
      </ul>

      <h4 style="color:#0E7490; margin:14px 0 8px;">2. La division décimale</h4>
      <p style="margin:0 0 10px;">Lorsqu’on pose une division décimale, dès que l’on abaisse le chiffre des dixièmes du dividende (ou le premier zéro après la virgule), on place aussitôt la <strong>virgule au quotient</strong>.<br>
      <em>Attention :</em> si le nombre abaissé est plus petit que le diviseur, on écrit <strong>0</strong> au quotient avant d’abaisser le chiffre suivant (ex. <span class="math-inline">42,24 ÷ 6 = 7,04</span>).</p>

      <h4 style="color:#0E7490; margin:14px 0 8px;">3. Calculs et conversions sur les durées (base 60)</h4>
      <ul style="margin:0; padding-left:20px;">
        <li><span class="math-inline">1 h = 60 min</span> &nbsp;|&nbsp; <span class="math-inline">1 min = 60 s</span> &nbsp;|&nbsp; <span class="math-inline">1 h = 3 600 s</span>.</li>
        <li><strong>Piège de l’heure décimale :</strong> <span class="math-inline">1,5 h = 1 h 30 min</span> (et non 1 h 50 min !), <span class="math-inline">0,25 h = 15 min</span> et <span class="math-inline">0,75 h = 45 min</span>.</li>
        <li>Pour soustraire des durées quand les minutes du haut sont trop petites, on « casse » <span class="math-inline">1 h</span> en <span class="math-inline">60 min</span> (ex. <span class="math-inline">11 h 20 = 10 h 80</span>).</li>
      </ul>
    </div>
  `,

  // Générateur SVG d'une potence de division euclidienne
  _buildEuclideanSvg(dividende, diviseur, quotientLabel, resteLabel) {
    return `
      <svg viewBox="0 0 360 155" width="100%" style="max-width:360px;" xmlns="http://www.w3.org/2000/svg">
        <rect x="12" y="10" width="336" height="135" rx="12" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>
        <!-- Potence -->
        <line x1="185" y1="24" x2="185" y2="128" stroke="#132A3E" stroke-width="2.6"/>
        <line x1="185" y1="64" x2="315" y2="64" stroke="#132A3E" stroke-width="2.6"/>
        <!-- Dividende & Diviseur -->
        <text x="168" y="54" text-anchor="end" font-family="Lexend, sans-serif" font-size="22" font-weight="800" fill="#132A3E">${dividende}</text>
        <text x="202" y="54" text-anchor="start" font-family="Lexend, sans-serif" font-size="22" font-weight="800" fill="#0E7490">${diviseur}</text>
        <!-- Quotient & Reste -->
        <text x="202" y="96" text-anchor="start" font-family="Lexend, sans-serif" font-size="21" font-weight="800" fill="${quotientLabel === '?' ? '#DC2626' : '#16A34A'}">${quotientLabel}</text>
        <text x="168" y="122" text-anchor="end" font-family="Lexend, sans-serif" font-size="20" font-weight="800" fill="${resteLabel === '?' ? '#DC2626' : '#D97706'}">${resteLabel}</text>
        <text x="28" y="122" font-family="Lexend, sans-serif" font-size="12" font-weight="700" fill="#64748B">Reste :</text>
      </svg>
    `;
  },

  // Générateur SVG d'une horloge analogique
  _buildClockSvg(hours, minutes, caption) {
    const cx = 130, cy = 115, r = 82;
    const minAng = ((minutes * 6 - 90) * Math.PI) / 180;
    const hrAng = ((((hours % 12) + minutes / 60) * 30 - 90) * Math.PI) / 180;

    let svg = `<svg viewBox="0 0 260 245" width="100%" style="max-width:260px;" xmlns="http://www.w3.org/2000/svg">`;
    svg += `<circle cx="${cx}" cy="${cy}" r="${r + 6}" fill="#FFFBEB" stroke="#B45309" stroke-width="3"/>`;
    svg += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#FFFFFF" stroke="#0E7490" stroke-width="1.8"/>`;

    for (let i = 1; i <= 12; i++) {
      const a = ((i * 30 - 90) * Math.PI) / 180;
      const tx = +(cx + (r - 16) * Math.cos(a)).toFixed(1);
      const ty = +(cy + (r - 16) * Math.sin(a) + 5).toFixed(1);
      svg += `<text x="${tx}" y="${ty}" text-anchor="middle" font-family="Lexend, sans-serif" font-size="13" font-weight="800" fill="#132A3E">${i}</text>`;
    }

    // Aiguille des heures (courte, bleue)
    const hx = +(cx + 46 * Math.cos(hrAng)).toFixed(1);
    const hy = +(cy + 46 * Math.sin(hrAng)).toFixed(1);
    svg += `<line x1="${cx}" y1="${cy}" x2="${hx}" y2="${hy}" stroke="#0E7490" stroke-width="4.5" stroke-linecap="round"/>`;

    // Aiguille des minutes (longue, rouge)
    const mx = +(cx + 66 * Math.cos(minAng)).toFixed(1);
    const my = +(cy + 66 * Math.sin(minAng)).toFixed(1);
    svg += `<line x1="${cx}" y1="${cy}" x2="${mx}" y2="${my}" stroke="#DC2626" stroke-width="3" stroke-linecap="round"/>`;
    svg += `<circle cx="${cx}" cy="${cy}" r="5" fill="#132A3E"/>`;

    if (caption) {
      svg += `<text x="${cx}" y="228" text-anchor="middle" font-family="Lexend, sans-serif" font-size="13" font-weight="700" fill="#0C4A6E">${caption}</text>`;
    }
    svg += `</svg>`;
    return svg;
  },

  generators: {
    // ========================================================================
    // PONTON 1 — AUTOMATISMES DIRECTS (Minuteur souple 08:00, sans coup de pouce)
    // ========================================================================

    divEuclidienneDirect() {
      const d = MathFmt.randInt(6, 9);
      const q = MathFmt.randInt(7, 14);
      const r = MathFmt.randInt(1, d - 1);
      const D = d * q + r;
      const askReste = MathFmt.randInt(0, 1) === 0;

      const svg = window.ISLANDS_DATA[7]._buildEuclideanSvg(
        D, d,
        askReste ? String(q) : '?',
        askReste ? '?' : String(r)
      );

      return {
        id: `I7_P1_EUC_${D}_${d}_${askReste}`,
        skillId: 'I7_DIV_EUCLIDIENNE',
        skillLabel: 'Effectuer une division euclidienne (quotient et reste)',
        prompt: askReste
          ? `On effectue la division euclidienne de <strong>${D}</strong> par <strong>${d}</strong>. Quel est le <strong>reste</strong> manquant (marqué <strong>?</strong>) ?`
          : `On effectue la division euclidienne de <strong>${D}</strong> par <strong>${d}</strong>. Quel est le <strong>quotient entier</strong> manquant (marqué <strong>?</strong>) ?`,
        svgHtml: svg,
        inputType: 'number',
        keypad: 'number',
        answer: String(askReste ? r : q),
        displayAnswer: String(askReste ? r : q),
        explanation: `<span class="math-inline">${D} = ${d} × <strong>${q}</strong> + <strong>${r}</strong></span> (avec <span class="math-inline">${r} &lt; ${d}</span>).`
      };
    },

    criteresDivisibiliteDirect() {
      const bank = [
        {
          prompt: 'Parmi ces quatre nombres entiers, lequel est <strong>divisible par 3</strong> ?',
          ans: '417',
          distractors: ['418', '412', '415'],
          expl: 'La somme des chiffres de 417 vaut <span class="math-inline">4 + 1 + 7 = 12</span>, qui est un multiple de 3 (<span class="math-inline">3 × 4 = 12</span>).'
        },
        {
          prompt: 'Parmi ces quatre nombres entiers, lequel est <strong>divisible par 9</strong> ?',
          ans: '738',
          distractors: ['735', '732', '739'],
          expl: 'La somme des chiffres de 738 vaut <span class="math-inline">7 + 3 + 8 = 18</span>, qui est un multiple de 9 (<span class="math-inline">9 × 2 = 18</span>).'
        },
        {
          prompt: 'Parmi ces quatre nombres entiers, lequel est à la fois <strong>divisible par 2 et par 5</strong> ?',
          ans: '630',
          distractors: ['635', '632', '634'],
          expl: 'Un nombre divisible par 2 et par 5 est divisible par 10 : son chiffre des unités est obligatoirement <strong>0</strong> (630).'
        },
        {
          prompt: 'Parmi ces quatre nombres entiers, lequel est <strong>divisible par 5</strong> mais <strong>pas par 2</strong> ?',
          ans: '845',
          distractors: ['840', '842', '850'],
          expl: '845 se termine par 5 : il est donc divisible par 5 et impair (non divisible par 2).'
        }
      ];
      const item = MathFmt.pick(bank);

      return {
        id: `I7_P1_CRIT_${item.ans}`,
        skillId: 'I7_DIVISIBILITE',
        skillLabel: 'Appliquer les critères de divisibilité (2, 3, 5, 9, 10)',
        prompt: item.prompt,
        inputType: 'choice',
        choices: MathFmt.shuffle([item.ans, ...item.distractors]),
        answer: item.ans,
        displayAnswer: item.ans,
        explanation: item.expl
      };
    },

    divDecimaleSimpleDirect() {
      const bank = [
        { expr: '15,6 ÷ 3', ans: '5,2', expl: '15 ÷ 3 = 5 et 6 dixièmes ÷ 3 = 2 dixièmes → <strong>5,2</strong>.' },
        { expr: '34 ÷ 4',   ans: '8,5', expl: '34 = 4 × 8 + 2 ; on abaisse le zéro des dixièmes : 20 ÷ 4 = 5 → <strong>8,5</strong>.' },
        { expr: '18 ÷ 5',   ans: '3,6', expl: '18 = 5 × 3 + 3 ; on abaisse le zéro des dixièmes : 30 ÷ 5 = 6 → <strong>3,6</strong>.' },
        { expr: '24,8 ÷ 4', ans: '6,2', expl: '24 ÷ 4 = 6 et 8 dixièmes ÷ 4 = 2 dixièmes → <strong>6,2</strong>.' },
        { expr: '27 ÷ 2',   ans: '13,5', expl: 'La moitié de 27 est <strong>13,5</strong>.' }
      ];
      const item = MathFmt.pick(bank);

      return {
        id: `I7_P1_DDEC_${item.ans}`,
        skillId: 'I7_DIV_DECIMALE',
        skillLabel: 'Calculer un quotient décimal exact simple',
        prompt: `Calcule la valeur décimale exacte du quotient :<br><span class="math-inline">${item.expr} = ?</span>`,
        inputType: 'number',
        keypad: 'decimal',
        answer: item.ans,
        displayAnswer: item.ans,
        explanation: `<span class="math-inline">${item.expr} = <strong>${item.ans}</strong></span>. (${item.expl})`
      };
    },

    divDixCentDirect() {
      const n = MathFmt.randInt(14, 89);
      const dec = MathFmt.randInt(1, 9);
      const baseStr = `${n},${dec}`;
      const is100 = MathFmt.randInt(0, 1) === 0;
      const divBy = is100 ? 100 : 10;
      const ans = is100 ? `0,${n}${dec}` : `${Math.floor(n / 10)},${n % 10}${dec}`;

      return {
        id: `I7_P1_D10_${baseStr}_${divBy}`,
        skillId: 'I7_DIV_DECIMALE',
        skillLabel: 'Diviser un nombre décimal par 10 ou par 100',
        prompt: `Calcule mentalement :<br><span class="math-inline">${baseStr} ÷ ${divBy} = ?</span>`,
        inputType: 'number',
        keypad: 'decimal',
        answer: ans,
        displayAnswer: ans,
        explanation: `Diviser par ${divBy} décale tous les chiffres de ${is100 ? '2 rangs' : '1 rang'} vers la droite : <span class="math-inline">${baseStr} ÷ ${divBy} = <strong>${ans}</strong></span>.`
      };
    },

    conversionHeuresMinutesDirect() {
      const toMinutes = MathFmt.randInt(0, 1) === 0;
      if (toMinutes) {
        const h = MathFmt.randInt(2, 4);
        const m = MathFmt.pick([10, 15, 20, 25, 35, 40, 45, 50]);
        const totalMin = h * 60 + m;
        return {
          id: `I7_P1_H2M_${h}_${m}`,
          skillId: 'I7_DUREES_CONVERSION',
          skillLabel: 'Convertir une durée en minutes (1 h = 60 min)',
          prompt: `Convertis la durée <span class="math-inline">${h} h ${m} min</span> uniquement en <strong>minutes</strong> :`,
          inputType: 'number',
          keypad: 'number',
          unitSuffix: 'min',
          answer: String(totalMin),
          displayAnswer: `${totalMin} min`,
          explanation: `<span class="math-inline">${h} × 60 + ${m} = ${h * 60} + ${m} = <strong>${totalMin} min</strong></span>.`,
          diagnose(raw) {
            if (Number(raw) === h * 100 + m) {
              return `Attention : il y a <strong>60 minutes</strong> dans 1 heure, et non 100 ! Calcule <span class="math-inline">${h} × 60 + ${m}</span>.`;
            }
            return null;
          }
        };
      } else {
        const h = MathFmt.randInt(2, 3);
        const m = MathFmt.pick([15, 20, 25, 35, 40, 45]);
        const totalMin = h * 60 + m;
        const ans = `${h} h ${m} min`;
        return {
          id: `I7_P1_M2H_${totalMin}`,
          skillId: 'I7_DUREES_CONVERSION',
          skillLabel: 'Convertir une durée en heures et minutes',
          prompt: `Convertis <span class="math-inline">${totalMin} min</span> en heures et minutes :`,
          inputType: 'choice',
          choices: MathFmt.shuffle([
            ans,
            `${Math.floor(totalMin / 100)} h ${totalMin % 100} min`,
            `${h + 1} h ${m} min`,
            `${h} h ${60 - m} min`
          ]),
          answer: ans,
          displayAnswer: ans,
          explanation: `<span class="math-inline">${totalMin} = ${h} × 60 + ${m}</span>, soit <strong>${ans}</strong>.`
        };
      }
    },

    lectureHorlogeDureeDirect() {
      const startH = MathFmt.randInt(8, 10);
      const startM = MathFmt.pick([10, 15, 20]);
      const addM = MathFmt.pick([25, 30, 35]);
      const endM = startM + addM;
      const svg = window.ISLANDS_DATA[7]._buildClockSvg(startH, startM, `Départ du navire (${startH} h ${startM})`);
      const ans = `${startH} h ${endM} min`;

      return {
        id: `I7_P1_CLK_${startH}_${startM}_${addM}`,
        skillId: 'I7_DUREES_CALCULS',
        skillLabel: 'Lire une heure sur un cadran et ajouter une durée',
        prompt: `L’horloge ci-dessous indique l’heure de départ du navire (<span class="math-inline">${startH} h ${startM}</span>).<br>La traversée dure <span class="math-inline">${addM} min</span>. À quelle heure arrive-t-il ?`,
        svgHtml: svg,
        inputType: 'choice',
        choices: MathFmt.shuffle([
          ans,
          `${startH + 1} h ${endM - 30} min`,
          `${startH} h ${endM + 10} min`,
          `${startH} h ${Math.abs(addM - startM)} min`
        ]),
        answer: ans,
        displayAnswer: ans,
        explanation: `<span class="math-inline">${startH} h ${startM} min + ${addM} min = <strong>${ans}</strong></span>.`
      };
    },

    // ========================================================================
    // PONTON 2 — APPROFONDISSEMENT & PIÈGES (2 coups de pouce progressifs)
    // ========================================================================

    resteInferieurDiviseurPiege() {
      const d = MathFmt.randInt(6, 9);
      const q = MathFmt.randInt(7, 11);
      const badR = d + MathFmt.randInt(1, 4);
      const D = d * q + badR;
      const realQ = q + 1;
      const realR = badR - d;
      const ans = `Non, car le reste (${badR}) est supérieur ou égal au diviseur (${d})`;

      return {
        id: `I7_P2_RESTE_${D}_${d}`,
        skillId: 'I7_DIV_EUCLIDIENNE',
        skillLabel: 'Vérifier la condition reste < diviseur dans une division euclidienne',
        prompt: `L’égalité <span class="math-inline">${D} = ${d} × ${q} + ${badR}</span> est mathématiquement vraie.<br>Traduit-elle pour autant la <strong>division euclidienne de ${D} par ${d}</strong> ?`,
        inputType: 'choice',
        choices: MathFmt.shuffle([
          ans,
          `Oui, car ${d} × ${q} + ${badR} est bien égal à ${D}`,
          `Oui, car le quotient ${q} est un nombre entier`,
          `Non, car ${D} n’est pas un multiple de ${d}`
        ]),
        answer: ans,
        displayAnswer: ans,
        hints: [
          `Dans une division euclidienne par ${d}, quelle condition obligatoire doit respecter le reste ?`,
          `Le reste doit toujours être <strong>strictement inférieur au diviseur</strong> (${d}). Ici <span class="math-inline">${badR} &gt; ${d}</span> : on peut encore faire un paquet de ${d} (quotient ${realQ}, reste ${realR}).`
        ],
        explanation: `<strong>Non !</strong> Dans une division euclidienne, on doit toujours avoir <span class="math-inline">reste &lt; diviseur</span>. Comme <span class="math-inline">${badR} &gt; ${d}</span>, la vraie division euclidienne est <span class="math-inline">${D} = ${d} × ${realQ} + ${realR}</span>.`
      };
    },

    interpreteResteProbleme() {
      const cap = MathFmt.pick([8, 12, 15]);
      const fullTrips = MathFmt.randInt(7, 13);
      const rem = MathFmt.randInt(2, cap - 2);
      const totalCrates = cap * fullTrips + rem;
      const ans = fullTrips + 1;

      return {
        id: `I7_P2_INTERP_${totalCrates}_${cap}`,
        skillId: 'I7_DIV_EUCLIDIENNE',
        skillLabel: 'Interpréter le quotient et le reste dans un problème concret',
        prompt: `Une chaloupe peut transporter au maximum <strong>${cap} caisses</strong> par traversée.<br>Combien de traversées faut-il faire <strong>au minimum</strong> pour transporter la totalité des <strong>${totalCrates} caisses</strong> stockées sur le quai ?`,
        inputType: 'number',
        keypad: 'number',
        unitSuffix: 'traversées',
        answer: String(ans),
        displayAnswer: `${ans} traversées`,
        hints: [
          `Pose la division euclidienne de ${totalCrates} par ${cap} : <span class="math-inline">${totalCrates} = ${cap} × ${fullTrips} + ${rem}</span>.`,
          `Après ${fullTrips} traversées pleines, il reste encore <strong>${rem} caisses</strong> sur le quai : il faut donc ajouter <strong>1 traversée supplémentaire</strong> !`
        ],
        explanation: `<span class="math-inline">${totalCrates} = ${cap} × ${fullTrips} + ${rem}</span>. Les ${fullTrips} traversées pleines laissent ${rem} caisses sur le quai : il faut donc <span class="math-inline">${fullTrips} + 1 = <strong>${ans} traversées</strong></span>.`,
        diagnose(raw) {
          if (Number(raw) === fullTrips) {
            return `Tu as trouvé le quotient entier (${fullTrips}), mais tu as laissé <strong>${rem} caisses</strong> sur le quai ! Il faut ajouter 1 traversée pour les transporter.`;
          }
          return null;
        }
      };
    },

    critereDivisibiliteTroisNeuf() {
      const a = MathFmt.randInt(2, 6);
      const b = MathFmt.randInt(1, 5);
      const c = 5; // divisible par 5
      const sumKnown = a + b + c;
      const targetMult9 = sumKnown < 9 ? 9 : (sumKnown < 18 ? 18 : 27);
      const missing = targetMult9 - sumKnown;
      const fullNum = `${a}${b}${missing}${c}`;

      return {
        id: `I7_P2_CRIT9_${fullNum}`,
        skillId: 'I7_DIVISIBILITE',
        skillLabel: 'Trouver un chiffre manquant grâce aux critères de divisibilité',
        prompt: `On considère le nombre à quatre chiffres <span class="math-inline">${a}${b}<strong>?</strong>${c}</span>.<br>Par quel chiffre faut-il remplacer le <strong>?</strong> pour que ce nombre soit <strong>divisible par 9</strong> ?`,
        inputType: 'number',
        keypad: 'number',
        answer: String(missing),
        displayAnswer: `${missing} (nombre ${fullNum})`,
        hints: [
          `Un nombre est divisible par 9 lorsque la somme de ses 4 chiffres est un multiple de 9 (9, 18 ou 27).`,
          `La somme des trois chiffres déjà connus vaut <span class="math-inline">${a} + ${b} + ${c} = ${sumKnown}</span> : complète jusqu'à <strong>${targetMult9}</strong>.`
        ],
        explanation: `<span class="math-inline">${a} + ${b} + <strong>${missing}</strong> + ${c} = ${targetMult9}</span>, qui est un multiple de 9 : le chiffre manquant est <strong>${missing}</strong>.`
      };
    },

    divisionDecimaleZeroIntercale() {
      const div = MathFmt.pick([4, 6, 8]);
      const qInt = MathFmt.randInt(5, 9);
      const qCent = MathFmt.randInt(2, 8);
      const quot = +(qInt + qCent * 0.01).toFixed(2);
      const dividende = +(quot * div).toFixed(2);
      const quotStr = MathFmt.formatDec(quot, 2);
      const divStr = MathFmt.formatDec(dividende, 2);
      const trapStr = `${qInt},${qCent}`;

      return {
        id: `I7_P2_ZEROQ_${divStr}_${div}`,
        skillId: 'I7_DIV_DECIMALE',
        skillLabel: 'Poser une division décimale avec un zéro au quotient',
        prompt: `Pose sur ton ardoise et calcule la valeur exacte du quotient :<br><span class="math-inline">${divStr} ÷ ${div} = ?</span>`,
        inputType: 'number',
        keypad: 'decimal',
        answer: quotStr,
        displayAnswer: quotStr,
        hints: [
          `Partage d'abord la partie entière (${qInt * div} ÷ ${div} = ${qInt}), puis place la virgule au quotient.`,
          `Quand tu abaisses le chiffre des dixièmes (0), il est plus petit que ${div} : n'oublie pas d'écrire un <strong>0</strong> au rang des dixièmes du quotient !`
        ],
        explanation: `<span class="math-inline">${divStr} ÷ ${div} = <strong>${quotStr}</strong></span> (il y a 0 dixième au quotient).`,
        diagnose(raw) {
          if (MathFmt.normalize(raw) === MathFmt.normalize(trapStr)) {
            return `Piège classique ! Tu as oublié d'écrire le <strong>0</strong> au rang des dixièmes du quotient : <span class="math-inline">${div} × ${trapStr} = ${MathFmt.formatDec(+(Number(trapStr.replace(',', '.')) * div).toFixed(2))}</span> et non ${divStr} !`;
          }
          return null;
        }
      };
    },

    divisionDecimaleApprochee() {
      const bank = [
        { a: 23, b: 7, ans: '3,3', expl: '23 ÷ 7 ≈ 3,285... Le chiffre des centièmes est 8 (≥ 5), donc l’arrondi au dixième est <strong>3,3</strong>.' },
        { a: 19, b: 6, ans: '3,2', expl: '19 ÷ 6 ≈ 3,166... Le chiffre des centièmes est 6 (≥ 5), donc l’arrondi au dixième est <strong>3,2</strong>.' },
        { a: 25, b: 3, ans: '8,3', expl: '25 ÷ 3 ≈ 8,333... Le chiffre des centièmes est 3 (< 5), donc l’arrondi au dixième est <strong>8,3</strong>.' },
        { a: 31, b: 7, ans: '4,4', expl: '31 ÷ 7 ≈ 4,428... Le chiffre des centièmes est 2 (< 5), donc l’arrondi au dixième est <strong>4,4</strong>.' }
      ];
      const item = MathFmt.pick(bank);

      return {
        id: `I7_P2_APP_${item.a}_${item.b}`,
        skillId: 'I7_DIV_DECIMALE',
        skillLabel: 'Déterminer la valeur approchée (arrondi au dixième) d’un quotient',
        prompt: `Pose la division décimale <span class="math-inline">${item.a} ÷ ${item.b}</span> jusqu’aux centièmes, puis donne l’<strong>arrondi au dixième</strong> de ce quotient :`,
        inputType: 'number',
        keypad: 'decimal',
        answer: item.ans,
        displayAnswer: item.ans,
        hints: [
          `Pour arrondir au dixième, il faut calculer les <strong>deux premiers chiffres après la virgule</strong> (dixièmes et centièmes).`,
          `Observe le chiffre des centièmes : s’il est 0, 1, 2, 3 ou 4 on garde les dixièmes ; s’il est 5, 6, 7, 8 ou 9 on ajoute 0,1.`
        ],
        explanation: item.expl
      };
    },

    piegeHeureDecimale() {
      const bank = [
        {
          prompt: `Quelle est l’écriture en <strong>heures décimales</strong> de la durée <span class="math-inline">2 h 15 min</span> ?`,
          ans: '2,25 h',
          trap: '2,15 h',
          distractors: ['2,15 h', '2,5 h', '2,4 h'],
          expl: `15 minutes représentent un quart d’heure (<span class="math-inline">15 ÷ 60 = 0,25 h</span>) : <span class="math-inline">2 h 15 min = <strong>2,25 h</strong></span> (et surtout pas 2,15 h !).`
        },
        {
          prompt: `À quelle durée en <strong>heures et minutes</strong> correspond l’écriture décimale <span class="math-inline">1,5 h</span> ?`,
          ans: '1 h 30 min',
          trap: '1 h 50 min',
          distractors: ['1 h 50 min', '1 h 05 min', '1 h 15 min'],
          expl: `<span class="math-inline">0,5 h</span> correspond à la moitié d’une heure (<span class="math-inline">0,5 × 60 = 30 min</span>) : <span class="math-inline">1,5 h = <strong>1 h 30 min</strong></span>.`
        },
        {
          prompt: `Quelle est l’écriture en <strong>heures décimales</strong> de la durée <span class="math-inline">3 h 45 min</span> ?`,
          ans: '3,75 h',
          trap: '3,45 h',
          distractors: ['3,45 h', '3,5 h', '3,8 h'],
          expl: `45 minutes représentent trois quarts d’heure (<span class="math-inline">45 ÷ 60 = 0,75 h</span>) : <span class="math-inline">3 h 45 min = <strong>3,75 h</strong></span>.`
        }
      ];
      const item = MathFmt.pick(bank);

      return {
        id: `I7_P2_HDEC_${item.ans}`,
        skillId: 'I7_DUREES_CONVERSION',
        skillLabel: 'Déjouer le piège entre heures décimales et heures-minutes',
        prompt: item.prompt,
        inputType: 'choice',
        choices: MathFmt.shuffle([item.ans, ...item.distractors]),
        answer: item.ans,
        displayAnswer: item.ans,
        hints: [
          'Attention : une heure dure 60 minutes (et non 100) ! On ne peut donc pas remplacer le « h » par une virgule.',
          'Utilise les repères : 15 min = 0,25 h ; 30 min = 0,5 h ; 45 min = 0,75 h.'
        ],
        explanation: item.expl,
        diagnose(raw) {
          if (raw === item.trap) {
            return `Piège classique ! On ne peut pas remplacer directement « h » par une virgule car <span class="math-inline">1 h = 60 min</span> (et non 100 min).`;
          }
          return null;
        }
      };
    },

    additionDureesRetenue() {
      const h1 = MathFmt.randInt(1, 3);
      const m1 = MathFmt.pick([35, 40, 45, 50]);
      const h2 = MathFmt.randInt(1, 2);
      const m2 = MathFmt.pick([30, 35, 40, 45]);
      const sumM = m1 + m2; // >= 65
      const finalH = h1 + h2 + 1;
      const finalM = sumM - 60;
      const ans = `${finalH} h ${finalM} min`;
      const trap = `${h1 + h2} h ${sumM} min`;

      return {
        id: `I7_P2_ADDD_${h1}_${m1}_${h2}_${m2}`,
        skillId: 'I7_DUREES_CALCULS',
        skillLabel: 'Additionner deux durées avec conversion de 60 min en 1 h',
        prompt: `Une première escale dure <span class="math-inline">${h1} h ${m1} min</span> et la seconde dure <span class="math-inline">${h2} h ${m2} min</span>.<br>Quelle est la durée totale cumulée ?`,
        inputType: 'choice',
        choices: MathFmt.shuffle([
          ans,
          trap,
          `${finalH - 1} h ${finalM} min`,
          `${finalH + 1} h ${finalM} min`
        ]),
        answer: ans,
        displayAnswer: ans,
        hints: [
          `Additionne séparément les heures (<span class="math-inline">${h1} + ${h2}</span>) et les minutes (<span class="math-inline">${m1} + ${m2} = ${sumM} min</span>).`,
          `Comme <span class="math-inline">${sumM} min</span> dépasse 60 min, retire 60 min (<span class="math-inline">${sumM} − 60 = ${finalM} min</span>) et ajoute <strong>1 heure</strong>.`
        ],
        explanation: `<span class="math-inline">${h1 + h2} h ${sumM} min = ${h1 + h2} h + 1 h ${finalM} min = <strong>${ans}</strong></span>.`,
        diagnose(raw) {
          if (raw === trap) {
            return `Tu as bien additionné les minutes (${sumM} min), mais il faut convertir 60 minutes en <strong>1 heure supplémentaire</strong> !`;
          }
          return null;
        }
      };
    },

    soustractionDureesCasserHeure() {
      const depH = MathFmt.randInt(8, 10);
      const depM = MathFmt.pick([40, 45, 50]);
      const arrH = depH + MathFmt.randInt(2, 3);
      const arrM = MathFmt.pick([15, 20, 25]);
      const diffH = arrH - 1 - depH;
      const diffM = arrM + 60 - depM;
      const ans = `${diffH} h ${diffM} min`;

      return {
        id: `I7_P2_SUBD_${depH}_${depM}_${arrH}_${arrM}`,
        skillId: 'I7_DUREES_CALCULS',
        skillLabel: 'Calculer une durée par soustraction en « cassant » une heure',
        prompt: `Un navire appareille à <span class="math-inline">${depH} h ${depM}</span> et accoste à <span class="math-inline">${arrH} h ${arrM}</span> le même jour.<br>Quelle a été la <strong>durée exacte</strong> de la traversée ?`,
        inputType: 'choice',
        choices: MathFmt.shuffle([
          ans,
          `${arrH - depH} h ${depM - arrM} min`,
          `${diffH} h ${Math.max(5, diffM - 10)} min`,
          `${diffH} h ${100 + arrM - depM} min`
        ]),
        answer: ans,
        displayAnswer: ans,
        hints: [
          `On ne peut pas soustraire ${depM} min à ${arrM} min : transforme <span class="math-inline">${arrH} h ${arrM}</span> en <span class="math-inline">${arrH - 1} h ${arrM + 60} min</span> (en cassant 1 heure = 60 min).`,
          `Soustrais maintenant les heures (<span class="math-inline">${arrH - 1} − ${depH}</span>) et les minutes (<span class="math-inline">${arrM + 60} − ${depM} = ${diffM} min</span>).`
        ],
        explanation: `<span class="math-inline">${arrH} h ${arrM} − ${depH} h ${depM} = ${arrH - 1} h ${arrM + 60} min − ${depH} h ${depM} min = <strong>${ans}</strong></span>.`
      };
    }
  },

  generateStage1() {
    const g = this.generators;
    return [
      g.divEuclidienneDirect.bind(g),
      g.criteresDivisibiliteDirect.bind(g),
      g.divDecimaleSimpleDirect.bind(g),
      g.divDixCentDirect.bind(g),
      g.conversionHeuresMinutesDirect.bind(g),
      g.lectureHorlogeDureeDirect.bind(g)
    ];
  },

  generateStage2() {
    const g = this.generators;
    return [
      g.resteInferieurDiviseurPiege.bind(g),
      g.interpreteResteProbleme.bind(g),
      g.critereDivisibiliteTroisNeuf.bind(g),
      g.divisionDecimaleZeroIntercale.bind(g),
      g.divisionDecimaleApprochee.bind(g),
      g.piegeHeureDecimale.bind(g),
      g.additionDureesRetenue.bind(g),
      g.soustractionDureesCasserHeure.bind(g)
    ];
  },

  generateSpiralPool(count) {
    const g = this.generators;
    const fns = [
      g.divEuclidienneDirect, g.criteresDivisibiliteDirect, g.divDecimaleSimpleDirect,
      g.conversionHeuresMinutesDirect, g.interpreteResteProbleme,
      g.divisionDecimaleZeroIntercale, g.piegeHeureDecimale
    ];
    return App.buildStratifiedDeck(fns.map(fn => fn.bind(g)), count);
  },

  // ==========================================================================
  // PONTON 4 — LE VOYAGE : LA TRAVERSÉE DU DÉTROIT & PARTAGE DES VIVRES
  // (Journal de bord unique + Choisir / Écrire / Réaliser le calcul)
  // ==========================================================================
  generateStage4() {
    const palCap = 12; // 12 caisses par palette complète
    const nbPalettes = MathFmt.randInt(11, 16);
    const resteCaisses = MathFmt.randInt(4, 10);
    const totalCaisses = palCap * nbPalettes + resteCaisses;

    // Partage de la masse de biscuits (en kg) entre 8 coffres étanches après retrait de la cambuse
    const cambuseKg = 18;
    const parCoffre = MathFmt.pick([36.5, 42.5, 48.5, 54.5]);
    const totalKg = parCoffre * 8 + cambuseKg; // entier exact !

    // Durée de traversée : 2 étapes (h1 heures m1 min + m2 min) convertie en minutes
    const hEtape1 = MathFmt.randInt(2, 3);
    const mEtape1 = MathFmt.pick([25, 35, 40, 45]);
    const mEtape2 = MathFmt.pick([30, 45, 50, 55]);
    const totalMinutes = hEtape1 * 60 + mEtape1 + mEtape2;

    // Données parasites du manifeste
    const hullLen = MathFmt.randInt(31, 44);
    const initialHeading = MathFmt.randInt(195, 240);

    const voyageLog = `
      <div style="background:#FFFBEB; border:1.5px solid #D97706; border-radius:10px; padding:10px 12px; margin:8px 0; font-size:0.9rem; color:#132A3E;">
        <strong>🧭 Journal de traversée — Détroit de Magellan (Navire : ${hullLen} m · Cap initial : ${initialHeading}°) :</strong><br>
        • <strong>Stockage en cale :</strong> <strong>${totalCaisses} caisses</strong> de vivres rangées sur des palettes complètes de <strong>${palCap} caisses</strong>.<br>
        • <strong>Répartition des farines :</strong> <strong>${totalKg} kg</strong> au total ; on prélève d'abord <strong>${cambuseKg} kg</strong> pour la cambuse, puis on partage équitablement le reste entre <strong>8 coffres étanches</strong>.<br>
        • <strong>Durée de navigation prévue :</strong> 1<sup>re</sup> étape de <strong>${hEtape1} h ${mEtape1} min</strong> suivie d'une 2<sup>e</sup> étape de <strong>${mEtape2} min</strong>.
      </div>
    `;

    const rightChoiceP2 = `${totalCaisses} − ${palCap} × ${nbPalettes}`;

    return [
      // PALIER 1 : Quotient entier de la division euclidienne (tri des données parasites)
      {
        id: `I7_VOY_1_${totalCaisses}`,
        skillId: 'I7_DIV_EUCLIDIENNE',
        skillLabel: 'Palier 1/5 — Déterminer le nombre de palettes complètes (division euclidienne)',
        storyContext: '📦 <strong>Le Voyage — Traversée du Détroit de Magellan (Palier 1/5) :</strong> Lis le journal de traversée et sélectionne uniquement les informations utiles.',
        prompt: `${voyageLog}Combien de <strong>palettes complètes</strong> de ${palCap} caisses peut-on remplir avec les ${totalCaisses} caisses ?`,
        inputType: 'number',
        keypad: 'number',
        unitSuffix: 'palettes',
        answer: String(nbPalettes),
        displayAnswer: `${nbPalettes} palettes`,
        hints: [
          `Ignore la longueur du navire (${hullLen} m) et le cap (${initialHeading}°). Pose la division euclidienne de <strong>${totalCaisses}</strong> par <strong>${palCap}</strong>.`,
          `<span class="math-inline">${totalCaisses} = ${palCap} × <strong>${nbPalettes}</strong> + ${resteCaisses}</span> : le quotient entier est <strong>${nbPalettes}</strong>.`
        ],
        explanation: `La division euclidienne de ${totalCaisses} par ${palCap} donne <span class="math-inline">${totalCaisses} = ${palCap} × <strong>${nbPalettes}</strong> + ${resteCaisses}</span> : on remplit <strong>${nbPalettes} palettes complètes</strong>.`
      },

      // PALIER 2 : Modalité A — CHOISIR LE BON CALCUL
      {
        id: `I7_VOY_2_${totalCaisses}_${nbPalettes}`,
        skillId: 'I7_DIV_EUCLIDIENNE',
        skillLabel: 'Palier 2/5 — Choisir le bon calcul du reste de caisses',
        storyContext: `⚓ <strong>Traversée du Détroit de Magellan (Palier 2/5) :</strong> Tu sais maintenant que l’on a rempli <strong>${nbPalettes} palettes complètes</strong> de ${palCap} caisses.`,
        prompt: `${voyageLog}Parmi ces quatre expressions, <strong>choisis le bon calcul</strong> qui donne le <strong>nombre de caisses restantes</strong> (non rangées sur les palettes complètes) :`,
        inputType: 'choice',
        choices: MathFmt.shuffle([
          rightChoiceP2,
          `${totalCaisses} − ${palCap} + ${nbPalettes}`,
          `(${totalCaisses} − ${palCap}) × ${nbPalettes}`,
          `${totalCaisses} − ${hullLen} × ${nbPalettes}`
        ]),
        answer: rightChoiceP2,
        displayAnswer: rightChoiceP2,
        hints: [
          `Le reste d’une division euclidienne s’obtient en retirant au dividende (${totalCaisses}) le produit du diviseur (${palCap}) par le quotient (${nbPalettes}).`,
          `Les ${nbPalettes} palettes contiennent <span class="math-inline">${palCap} × ${nbPalettes}</span> caisses : soustrais ce produit à ${totalCaisses}.`
        ],
        explanation: `On soustrait les caisses déjà rangées (<span class="math-inline">${palCap} × ${nbPalettes}</span>) au total (${totalCaisses}) : <span class="math-inline"><strong>${rightChoiceP2}</strong></span>.`
      },

      // PALIER 3 : Modalité C — RÉALISER LE CALCUL AFFICHÉ
      {
        id: `I7_VOY_3_${resteCaisses}_CALC`,
        skillId: 'I7_DIV_EUCLIDIENNE',
        skillLabel: 'Palier 3/5 — Réaliser le calcul affiché',
        storyContext: '🧾 <strong>Traversée du Détroit de Magellan (Palier 3/5) :</strong> L’expression validée à l’étape précédente s’affiche ci-dessous.',
        prompt: `Réalise le calcul affiché pour trouver le nombre de caisses restantes :<br><span class="math-inline">${rightChoiceP2} = ?</span>`,
        inputType: 'number',
        keypad: 'number',
        unitSuffix: 'caisses',
        answer: String(resteCaisses),
        displayAnswer: `${resteCaisses} caisses`,
        hints: [
          `Calcule d'abord le produit prioritaire <span class="math-inline">${palCap} × ${nbPalettes} = ${palCap * nbPalettes}</span>.`,
          `<span class="math-inline">${totalCaisses} − ${palCap * nbPalettes} = <strong>${resteCaisses}</strong></span>.`
        ],
        explanation: `<span class="math-inline">${totalCaisses} − ${palCap} × ${nbPalettes} = ${totalCaisses} − ${palCap * nbPalettes} = <strong>${resteCaisses} caisses</strong></span>.`
      },

      // PALIER 4 : Modalité B — ÉCRIRE LE CALCUL À FAIRE (Partage décimal avec parenthèses)
      {
        id: `I7_VOY_4_${totalKg}_${cambuseKg}`,
        skillId: 'I7_DIV_DECIMALE',
        skillLabel: 'Palier 4/5 — Écrire le calcul de partage équitable des farines',
        storyContext: '⚖️ <strong>Traversée du Détroit de Magellan (Palier 4/5) :</strong> On s’occupe maintenant des <strong>' + totalKg + ' kg de farine</strong> (on retire d’abord les ' + cambuseKg + ' kg de la cambuse, puis on partage équitablement le reste entre <strong>8 coffres étanches</strong>).',
        prompt: `${voyageLog}<strong>Écris le calcul à faire</strong> (avec les parenthèses et les signes opératoires, sans le calculer) pour obtenir la <strong>masse contenue dans chaque coffre</strong> (en kg) :`,
        inputType: 'expression',
        keypad: 'expression',
        mustContain: [String(totalKg), String(cambuseKg), '8'],
        answer: `(${totalKg} − ${cambuseKg}) ÷ 8`,
        displayAnswer: `(${totalKg} − ${cambuseKg}) ÷ 8`,
        hints: [
          `La division par 8 doit porter sur ce qu'il reste après avoir retiré ${cambuseKg} kg : utilise des <strong>parenthèses</strong> autour de la soustraction.`,
          `Utilise les touches <strong>(</strong>, <strong>−</strong>, <strong>)</strong> et <strong>÷</strong> : écris <span class="math-inline">(${totalKg} − ${cambuseKg}) ÷ 8</span>.`
        ],
        explanation: `On soustrait d'abord les ${cambuseKg} kg entre parenthèses avant de diviser par 8 : <span class="math-inline"><strong>(${totalKg} − ${cambuseKg}) ÷ 8</strong></span> (soit ${MathFmt.formatDec(parCoffre)} kg par coffre).`
      },

      // PALIER 5 : Modalité C — RÉALISER LE CALCUL AFFICHÉ (Conversion de durée en minutes)
      {
        id: `I7_VOY_5_${totalMinutes}`,
        skillId: 'I7_DUREES_CONVERSION',
        skillLabel: 'Palier 5/5 — Réaliser le calcul de durée totale en minutes',
        storyContext: `⏱️ <strong>Traversée du Détroit de Magellan (Palier 5/5) :</strong> Pour régler le sablier de quart, effectue le calcul de la durée totale de navigation (${hEtape1} h ${mEtape1} min + ${mEtape2} min) convertie en <strong>minutes</strong>.`,
        prompt: `Réalise le calcul affiché en respectant les priorités opératoires (en minutes) :<br><span class="math-inline">${hEtape1} × 60 + ${mEtape1} + ${mEtape2} = ?</span>`,
        inputType: 'number',
        keypad: 'number',
        unitSuffix: 'min',
        answer: String(totalMinutes),
        displayAnswer: `${totalMinutes} min`,
        hints: [
          `Calcule d'abord <span class="math-inline">${hEtape1} × 60 = ${hEtape1 * 60} min</span>, puis ajoute les deux durées en minutes.`,
          `<span class="math-inline">${hEtape1 * 60} + ${mEtape1} + ${mEtape2} = <strong>${totalMinutes} min</strong></span>.`
        ],
        explanation: `<span class="math-inline">${hEtape1 * 60} + ${mEtape1} + ${mEtape2} = <strong>${totalMinutes} min</strong></span> au total.`
      }
    ];
  },

  // ==========================================================================
  // ÉPREUVE 5 (BONUS) — L'ÉNIGME DU PIRATE EN 2 ACTES (Atoll Volcanique -> Code)
  // ==========================================================================
  generateStage5() {
    // 4 candidats impairs divisibles par 9 entre 130 et 195 : 135, 153, 171, 189
    const candidates = [135, 153, 171, 189];
    const targetNum = MathFmt.pick(candidates);
    const rem7 = targetNum % 7;
    const quot7 = Math.floor(targetNum / 7); // 19, 21, 24 ou 27 (2 chiffres)

    const trapMap = {};
    const addTrap = (val, msg) => {
      if (val !== targetNum && !trapMap[val]) trapMap[val] = msg;
    };

    // Les 3 autres multiples impairs de 9 n'ont pas le même reste par 7
    candidates.forEach(c => {
      if (c !== targetNum) {
        addTrap(c, `La balise ${c} est bien impaire et divisible par 9, mais le reste de sa division euclidienne par 7 vaut ${c % 7} au lieu de ${rem7} !`);
      }
    });

    // Multiples pairs de 9 dans l'intervalle
    [144, 162, 180].forEach(ev => {
      addTrap(ev, `La balise ${ev} est bien divisible par 9, mais c’est un nombre <strong>pair</strong> alors que l’indice précise qu’il est <strong>impair</strong> !`);
    });

    // Multiples de 3 non divisibles par 9
    [138, 141, 147, 156, 165, 174, 183].forEach(m3 => {
      addTrap(m3, `Attention : ${m3} est divisible par 3, mais la somme de ses chiffres ne vaut pas un multiple de 9 !`);
    });

    // Nombres hors de l'encadrement 130 < N < 195
    addTrap(117, `117 est divisible par 9 et impair, mais il est inférieur à 130 !`);
    addTrap(207, `207 est divisible par 9 et impair, mais il dépasse 195 !`);

    while (Object.keys(trapMap).length < 15) {
      const r = MathFmt.randInt(131, 194);
      if (r % 9 !== 0) {
        addTrap(r, `La somme des chiffres de ${r} n’est pas un multiple de 9 : ce nombre n’est pas divisible par 9.`);
      }
    }

    const allNums = MathFmt.shuffle([targetNum, ...Object.keys(trapMap).map(Number).slice(0, 15)]);
    const coords = [
      [78, 56],  [215, 48], [365, 54], [510, 62],
      [68, 134], [202, 126],[345, 136],[492, 130],
      [82, 212], [225, 206],[375, 214],[515, 208],
      [74, 286], [210, 282],[358, 288],[498, 284]
    ];

    const targets = allNums.map((num, idx) => ({
      id: String(num),
      label: `N°${num}`,
      display: `Balise N°${num}`,
      x: coords[idx][0],
      y: coords[idx][1]
    }));

    const mapSvg = SVGTools.treasureMap({ theme: 3, width: 600, height: 340, targets });

    const extraMin = MathFmt.pick([15, 20, 25, 35]);
    const durMin = 60 + extraMin; // 75, 80, 85 ou 95 (2 chiffres)
    const code = `${quot7}${durMin}`;

    return [
      // ACTE I : Localiser la balise sur la carte (3 coups de pelle)
      {
        id: `I7_PIR_ACT1_${targetNum}`,
        skillId: 'I7_DIVISIBILITE',
        skillLabel: 'Énigme du Pirate · Acte I : Triangulation par divisibilité et division euclidienne',
        storyContext: '🏴‍☠️ <strong>Le Sablier du Capitaine Flint — Acte I : La Carte (3 coups de pelle) :</strong> Seize balises numérotées flottent dans l’atoll volcanique. Élimine les fausses balises sur ton <strong>ardoise</strong> avant de cliquer !',
        prompt: `Trouve l’unique balise dont le numéro <strong>N</strong> vérifie ces trois indices :<br>
          <strong>• Indice 1 :</strong> <span class="math-inline">130 &lt; N &lt; 195</span> et <strong>N est impair</strong>.<br>
          <strong>• Indice 2 :</strong> <strong>N est divisible par 9</strong> (la somme de ses chiffres est un multiple de 9).<br>
          <strong>• Indice 3 :</strong> Le <strong>reste</strong> de la division euclidienne de <strong>N par 7</strong> est égal à <strong>${rem7}</strong>.`,
        svgHtml: mapSvg,
        inputType: 'interactive',
        answer: String(targetNum),
        displayAnswer: `Balise N°${targetNum}`,
        diagnoseTarget(clickedId) {
          return trapMap[Number(clickedId)] || null;
        },
        hint: 'Un nombre divisible par 9 et impair entre 130 et 195 ne laisse que 4 candidats : 135, 153, 171 et 189.',
        progressiveHints: [
          `Parmi les 4 multiples impairs de 9 (135, 153, 171, 189), pose la division euclidienne par 7 pour repérer celui dont le reste vaut <strong>${rem7}</strong>.`,
          `On a <span class="math-inline">${targetNum} = 7 × ${quot7} + ${rem7}</span> : le reste vaut bien ${rem7} ! Clique sur la <strong>Balise N°${targetNum}</strong>.`
        ],
        explanation: `• Entre 130 et 195, les nombres impairs divisibles par 9 sont 135, 153, 171 et 189.<br>
          • Division par 7 : <span class="math-inline">${targetNum} = 7 × ${quot7} + <strong>${rem7}</strong></span>.<br>
          Le coffre est amarré sous la <strong>Balise N°${targetNum}</strong> !`
      },

      // ACTE II : Déverrouiller le cadenas à 4 chiffres (3 essais)
      {
        id: `I7_PIR_ACT2_${code}`,
        skillId: 'I7_DUREES_CONVERSION',
        skillLabel: 'Énigme du Pirate · Acte II : Déverrouiller le cadenas à 4 chiffres',
        storyContext: `💰 <strong>Le Sablier du Capitaine Flint — Acte II : Le Cadenas (3 essais) :</strong> Tu as remonté le coffre sous la <strong>Balise N°${targetNum}</strong> !`,
        prompt: `Utilise le numéro <strong>${targetNum}</strong> découvert à l'Acte I pour composer le <strong>code à 4 chiffres</strong> du cadenas en accolant :<br>
          <strong>1.</strong> Le <strong>quotient entier</strong> de la division euclidienne de <strong>${targetNum}</strong> par <strong>7</strong> ;<br>
          <strong>2.</strong> Suivi de la durée <span class="math-inline">1 h ${extraMin} min</span> convertie uniquement en <strong>minutes</strong>.`,
        inputType: 'number',
        keypad: 'number',
        answer: code,
        displayAnswer: `${code} (quotient ${quot7} suivi de ${durMin} min)`,
        hint: `1) Cherche combien de fois 7 rentre dans ${targetNum}. 2) Convertis 1 h ${extraMin} min en minutes (1 h = 60 min).`,
        progressiveHints: [
          `• <span class="math-inline">${targetNum} = 7 × <strong>${quot7}</strong> + ${rem7}</span> : le quotient entier est <strong>${quot7}</strong>.`,
          `• <span class="math-inline">1 h ${extraMin} min = 60 + ${extraMin} = <strong>${durMin} min</strong></span>. Accole <strong>${quot7}</strong> et <strong>${durMin}</strong> !`
        ],
        explanation: `• Quotient entier de ${targetNum} par 7 : <strong>${quot7}</strong>.<br>
          • Conversion en minutes : <span class="math-inline">60 + ${extraMin} = <strong>${durMin} min</strong></span>.<br>
          Le code du cadenas est <strong>${code}</strong> !`
      }
    ];
  }
};
