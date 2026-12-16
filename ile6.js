/**
 * ============================================================================
 * ÎLE 6 — NOMBRES ENTIERS ET DÉCIMAUX (2/2)
 * Programme 6ème (Cycle 3) — Standard V3 : Pioche stratifiée, Fiche Méthode,
 * Coups de pouce progressifs (2 niveaux), Ponton 4 (Choisir / Écrire / Réaliser)
 * et Énigme du Pirate en 2 actes (16 sondes pièges -> Cadenas 5 chiffres).
 * ============================================================================
 */
window.ISLANDS_DATA[6] = {
  voyageTitle: "Le Dédale des Bancs de Sable et la Passe de Zanzibar",
  pirateTitle: "Le Chenal de Zanzibar : Acte I, repère la bonne sonde parmi 16 bouées (3 coups de pelle) ; Acte II, compose le code à 5 chiffres (3 essais).",

  methodSheet: `
    <div style="line-height:1.7;">
      <h4 style="color:#0E7490; margin:0 0 8px;">1. Repérer sur une demi-droite graduée</h4>
      <p style="margin:0 0 10px;">Pour lire l’abscisse d’un point, compte d’abord en combien de parts égales une unité est partagée :<br>
      • <strong>10 parts</strong> dans 1 unité → chaque graduation vaut <span class="math-inline">0,1</span> (un dixième).<br>
      • <strong>10 parts</strong> entre deux dixièmes (ex. entre <span class="math-inline">4,2</span> et <span class="math-inline">4,3</span>) → chaque petite graduation vaut <span class="math-inline">0,01</span> (un centième).</p>

      <h4 style="color:#0E7490; margin:12px 0 8px;">2. Comparer, encadrer et intercaler des décimaux</h4>
      <ul style="margin:0 0 10px; padding-left:20px;">
        <li>On compare d’abord les <strong>parties entières</strong>. Si elles sont égales, on compare chiffre par chiffre à partir des <strong>dixièmes</strong> (on peut ajouter des <strong>zéros utiles</strong> à droite : <span class="math-inline">7,8 = 7,80 &gt; 7,79</span>).</li>
        <li><em>Piège classique :</em> le nombre qui a le plus de chiffres n’est pas forcément le plus grand !</li>
        <li><strong>Intercaler :</strong> Entre deux nombres décimaux, on peut toujours en intercaler d’autres en passant au rang suivant (ex. <span class="math-inline">8,4 &lt; 8,405 &lt; 8,41</span>).</li>
      </ul>

      <h4 style="color:#0E7490; margin:12px 0 8px;">3. Valeur approchée (Arrondi)</h4>
      <p style="margin:0;">Pour arrondir un nombre à un rang donné (à l’unité, au dixième, au centième), on observe le <strong>chiffre situé juste à droite</strong> de ce rang :<br>
      • Si ce chiffre est <strong>0, 1, 2, 3 ou 4</strong>, on garde le chiffre du rang tel quel (arrondi par défaut).<br>
      • Si ce chiffre est <strong>5, 6, 7, 8 ou 9</strong>, on ajoute <strong>1</strong> au chiffre du rang (arrondi par excès).</p>
    </div>
  `,

  generators: {
    // ========================================================================
    // PONTON 1 — AUTOMATISMES DIRECTS (Minuteur souple 08:00, sans coup de pouce)
    // ========================================================================

    lectureAbscisseDirect() {
      const start = MathFmt.randInt(1, 14);
      const tenths = MathFmt.pick([1, 2, 3, 4, 6, 7, 8, 9]);
      const val = +(start + tenths * 0.1).toFixed(1);
      const valStr = MathFmt.formatDec(val);
      const ptLabel = MathFmt.pick(['A', 'B', 'C', 'E', 'K', 'M']);

      const fig = SVGTools.numberLine({
        min: start,
        max: start + 2,
        step: 1,
        subDiv: 10,
        points: [{ val, label: ptLabel, color: '#DC2626' }]
      });

      return {
        id: `I6_P1_ABS_${valStr}`,
        skillId: 'I6_DEMI_DROITE',
        skillLabel: 'Lire l’abscisse d’un point sur une demi-droite graduée au dixième',
        prompt: `Lis sur la demi-droite graduée l’abscisse du point <strong>${ptLabel}</strong> (écris un nombre à virgule) :`,
        svgHtml: fig,
        inputType: 'number',
        keypad: 'decimal',
        answer: valStr,
        displayAnswer: valStr,
        explanation: `Le point ${ptLabel} est placé <strong>${tenths} graduation(s)</strong> après ${start} : son abscisse est <strong>${valStr}</strong>.`,
        diagnose(raw) {
          const complement = MathFmt.formatDec(+(start + 1 - tenths * 0.1).toFixed(1));
          if (MathFmt.normalize(raw) === MathFmt.normalize(complement) && tenths !== 5) {
            return `Tu as compté à rebours depuis ${start + 1} au lieu d’avancer depuis <strong>${start}</strong> !`;
          }
          return null;
        }
      };
    },

    placerPointInteractif() {
      const start = MathFmt.randInt(2, 12);
      const tenths = MathFmt.pick([1, 2, 3, 4, 6, 7, 8, 9]);
      const val = +(start + tenths * 0.1).toFixed(1);
      const valStr = MathFmt.formatDec(val);
      const ptLabel = MathFmt.pick(['M', 'N', 'P', 'R', 'S']);

      const fig = SVGTools.numberLine({
        min: start,
        max: start + 2,
        step: 1,
        subDiv: 10,
        interactive: true
      });

      return {
        id: `I6_P1_PLC_${valStr}`,
        skillId: 'I6_DEMI_DROITE',
        skillLabel: 'Placer un point d’abscisse décimale sur une demi-droite graduée',
        prompt: `Clique sur la graduation exacte pour placer le point <strong>${ptLabel}</strong> d’abscisse <span class="math-inline">${valStr}</span> :`,
        svgHtml: fig,
        inputType: 'interactive',
        answer: valStr,
        displayAnswer: valStr,
        explanation: `L’abscisse <span class="math-inline">${valStr}</span> se situe exactement <strong>${tenths} dixième(s)</strong> après ${start}.`
      };
    },

    comparaisonSimpleDirect() {
      const u = MathFmt.randInt(4, 28);
      const d1 = MathFmt.randInt(1, 8);
      const d2 = d1 + 1;
      const n1 = `${u},${d1}`;
      const n2 = `${u},${d2}`;
      const right = `${n1} < ${n2} car ${d1} dixième${d1 > 1 ? 's' : ''} < ${d2} dixième${d2 > 1 ? 's' : ''}`;

      return {
        id: `I6_P1_CMP_${n1}_${n2}`,
        skillId: 'I6_COMPARER_RANGER',
        skillLabel: 'Comparer deux nombres décimaux ayant la même partie entière',
        prompt: `Compare les deux nombres décimaux <span class="math-inline">${n1}</span> et <span class="math-inline">${n2}</span> :`,
        inputType: 'choice',
        choices: MathFmt.shuffle([
          right,
          `${n1} > ${n2} car ${d1} est avant ${d2}`,
          `${n1} = ${n2} car ils ont la même partie entière ${u}`,
          `${n2} < ${n1} car ${n2} est plus grand`
        ]),
        answer: right,
        displayAnswer: `${n1} < ${n2}`,
        explanation: `Les parties entières sont égales (${u}), et comme <span class="math-inline">${d1} &lt; ${d2}</span>, on a <strong>${n1} &lt; ${n2}</strong>.`
      };
    },

    encadrementUniteDirect() {
      const u = MathFmt.randInt(7, 45);
      const dec = MathFmt.randInt(12, 89);
      const numStr = `${u},${dec}`;
      const right = `${u} < ${numStr} < ${u + 1}`;

      return {
        id: `I6_P1_ENCU_${numStr}`,
        skillId: 'I6_ENCADRER_INTERCALER',
        skillLabel: 'Encadrer un nombre décimal par deux entiers consécutifs',
        prompt: `Quel est l’encadrement à l’<strong>unité près</strong> (par deux entiers consécutifs) du nombre <span class="math-inline">${numStr}</span> ?`,
        inputType: 'choice',
        choices: MathFmt.shuffle([
          right,
          `${u - 1} < ${numStr} < ${u}`,
          `${u + 1} < ${numStr} < ${u + 2}`,
          `${u} < ${numStr} < ${u + 10}`
        ]),
        answer: right,
        displayAnswer: right,
        explanation: `La partie entière est ${u}, donc <span class="math-inline"><strong>${right}</strong></span>.`
      };
    },

    arrondiUniteDirect() {
      const u = MathFmt.randInt(8, 54);
      const d = MathFmt.pick([1, 2, 3, 4, 6, 7, 8, 9]);
      const c = MathFmt.randInt(1, 9);
      const numStr = `${u},${d}${c}`;
      const roundUp = d >= 5;
      const ans = roundUp ? String(u + 1) : String(u);

      return {
        id: `I6_P1_ARRU_${numStr}`,
        skillId: 'I6_ARRONDI',
        skillLabel: 'Déterminer l’arrondi à l’unité d’un nombre décimal',
        prompt: `Quel est l’<strong>arrondi à l’unité</strong> du nombre <span class="math-inline">${numStr}</span> ?`,
        inputType: 'number',
        keypad: 'number',
        answer: ans,
        displayAnswer: ans,
        explanation: `Dans <span class="math-inline">${numStr}</span>, le chiffre des dixièmes est <strong>${d}</strong> (${roundUp ? '≥ 5, on arrondit au-dessus' : '< 5, on garde la partie entière'}) : l’arrondi à l’unité est <strong>${ans}</strong>.`,
        diagnose(raw) {
          if (roundUp && raw.trim() === String(u)) {
            return `Tu as tronqué le nombre au lieu de l’arrondir ! Comme le chiffre des dixièmes est ${d} (≥ 5), <span class="math-inline">${numStr}</span> est plus proche de <strong>${u + 1}</strong> que de ${u}.`;
          }
          return null;
        }
      };
    },

    zerosInutilesDirect() {
      const u = MathFmt.randInt(12, 85);
      const d1 = MathFmt.randInt(1, 9);
      const rawStr = `0${u},${d1}00`;
      const cleanStr = `${u},${d1}`;

      return {
        id: `I6_P1_ZERO_${rawStr}`,
        skillId: 'I6_COMPARER_RANGER',
        skillLabel: 'Supprimer les zéros inutiles d’un nombre décimal',
        prompt: `Réécris le nombre <span class="math-inline">${rawStr}</span> en supprimant tous ses <strong>zéros inutiles</strong> :`,
        inputType: 'number',
        keypad: 'decimal',
        answer: cleanStr,
        displayAnswer: cleanStr,
        explanation: `Le zéro devant ${u} et les deux zéros après ${d1} ne changent pas la valeur du nombre : <span class="math-inline">${rawStr} = <strong>${cleanStr}</strong></span>.`
      };
    },

    // ========================================================================
    // PONTON 2 — APPROFONDISSEMENT & PIÈGES (2 coups de pouce progressifs)
    // ========================================================================

    comparaisonPiegeLongueur() {
      const u = MathFmt.randInt(5, 29);
      const dShort = MathFmt.randInt(3, 9);
      const dLong = dShort - 1;
      const cLong = MathFmt.randInt(4, 9);
      const mLong = MathFmt.randInt(1, 9);
      const nShort = `${u},${dShort}`;
      const nLong = `${u},${dLong}${cLong}${mLong}`;

      const right = `${nShort} > ${nLong} car ${dShort} dixième${dShort > 1 ? 's' : ''} > ${dLong} dixième${dLong > 1 ? 's' : ''}`;
      const trap = `${nLong} > ${nShort} car ${dLong}${cLong}${mLong} > ${dShort}`;

      return {
        id: `I6_P2_CMPP_${nShort}_${nLong}`,
        skillId: 'I6_COMPARER_RANGER',
        skillLabel: 'Déjouer le piège : comparer des décimaux de longueurs différentes',
        prompt: `Compare les deux nombres <span class="math-inline">${nShort}</span> et <span class="math-inline">${nLong}</span> :`,
        inputType: 'choice',
        choices: MathFmt.shuffle([
          right,
          trap,
          `${nShort} = ${nLong} car la partie entière vaut ${u}`,
          `On ne peut pas comparer deux nombres qui n’ont pas le même nombre de chiffres`
        ]),
        answer: right,
        displayAnswer: `${nShort} > ${nLong}`,
        hints: [
          'Le nombre qui a le plus de chiffres après la virgule n’est pas forcément le plus grand : compare rang par rang à partir des dixièmes.',
          `Complète <span class="math-inline">${nShort}</span> avec des zéros utiles (<span class="math-inline">${nShort}00</span>) et compare avec <span class="math-inline">${nLong}</span>.`
        ],
        explanation: `En ajoutant des zéros utiles, <span class="math-inline">${nShort} = ${nShort}00</span>. Comme <span class="math-inline">${dShort}00 &gt; ${dLong}${cLong}${mLong}</span> (ou dès le chiffre des dixièmes <span class="math-inline">${dShort} &gt; ${dLong}</span>), on a <strong>${nShort} &gt; ${nLong}</strong>.`,
        diagnose(raw) {
          if (raw === trap) {
            return `Piège classique ! On ne compare pas les parties décimales comme des nombres entiers. Complète avec des zéros : <span class="math-inline">${nShort} = ${nShort}00</span>, qui est plus grand que <span class="math-inline">${nLong}</span> !`;
          }
          return null;
        }
      };
    },

    lectureAbscisseCentieme() {
      const u = MathFmt.randInt(2, 9);
      const d = MathFmt.randInt(1, 7);
      const c = MathFmt.pick([1, 2, 3, 4, 6, 7, 8, 9]);
      const minVal = +(u + d * 0.1).toFixed(1);
      const maxVal = +(u + (d + 2) * 0.1).toFixed(1);
      const targetVal = +(minVal + c * 0.01).toFixed(2);
      const targetStr = MathFmt.formatDec(targetVal, 2);
      const ptLabel = MathFmt.pick(['B', 'D', 'E', 'G', 'R']);

      const fig = SVGTools.numberLine({
        min: minVal,
        max: maxVal,
        step: 0.1,
        subDiv: 10,
        points: [{ val: targetVal, label: ptLabel, color: '#DC2626' }]
      });

      return {
        id: `I6_P2_ABSC_${targetStr}`,
        skillId: 'I6_DEMI_DROITE',
        skillLabel: 'Lire une abscisse au centième sur une demi-droite zoomée',
        prompt: `Observe l’intervalle entre <span class="math-inline">${MathFmt.formatDec(minVal)}</span> et <span class="math-inline">${MathFmt.formatDec(+(minVal + 0.1).toFixed(1))}</span> partagé en 10 centièmes.<br>Quelle est l’abscisse exacte du point <strong>${ptLabel}</strong> ?`,
        svgHtml: fig,
        inputType: 'number',
        keypad: 'decimal',
        answer: targetStr,
        displayAnswer: targetStr,
        hints: [
          `L’intervalle de 0,1 entre ${MathFmt.formatDec(minVal)} et ${MathFmt.formatDec(+(minVal + 0.1).toFixed(1))} est partagé en 10 parts : chaque petite graduation vaut <strong>0,01</strong> (un centième).`,
          `Pars de <span class="math-inline">${MathFmt.formatDec(minVal)}</span> et ajoute <strong>${c} centième(s)</strong> (<span class="math-inline">0,0${c}</span>).`
        ],
        explanation: `<span class="math-inline">${MathFmt.formatDec(minVal)} + 0,0${c} = <strong>${targetStr}</strong></span>.`,
        diagnose(raw) {
          if (MathFmt.normalize(raw) === `${u},${c}`) {
            return `Tu as oublié le chiffre des dixièmes (${d}) ! Le point est situé après <span class="math-inline">${u},${d}</span>, son abscisse s’écrit donc <strong>${targetStr}</strong>.`;
          }
          return null;
        }
      };
    },

    intercalerDecimalPiege() {
      const u = MathFmt.randInt(4, 19);
      const d = MathFmt.randInt(2, 7);
      const m = MathFmt.randInt(3, 9);
      const low = `${u},${d}`;
      const high = `${u},${d}1`;
      const right = `${u},${d}0${m}`;
      const trapOut = `${u},${d}${m}`;

      return {
        id: `I6_P2_INT_${low}_${high}_${m}`,
        skillId: 'I6_ENCADRER_INTERCALER',
        skillLabel: 'Intercaler un nombre décimal au rang des millièmes',
        prompt: `Lequel de ces quatre nombres peut s’intercaler dans l’encadrement :<br><span class="math-inline">${low} &lt; ? &lt; ${high}</span>`,
        inputType: 'choice',
        choices: MathFmt.shuffle([
          right,
          trapOut,
          `${u},${d - 1}9`,
          `${u},${d}2`
        ]),
        answer: right,
        displayAnswer: right,
        hints: [
          'Il n’y a plus d’entier ni de centième disponible entre les deux bornes : il faut passer au rang des <strong>millièmes</strong>.',
          `Écris les deux bornes avec trois chiffres après la virgule (<span class="math-inline">${low}00</span> et <span class="math-inline">${high}0</span>) pour repérer le nombre compris entre les deux.`
        ],
        explanation: `En passant aux millièmes, on cherche un nombre entre <span class="math-inline">${low}00</span> et <span class="math-inline">${high}0</span> : le nombre <strong>${right}</strong> convient !`,
        diagnose(raw) {
          if (raw === trapOut) {
            return `Attention : <span class="math-inline">${trapOut} = ${trapOut}0</span> est plus grand que <span class="math-inline">${high} = ${high}0</span> ! Pour rester plus petit que ${high}, il faut un <strong>0</strong> aux centièmes (<strong>${right}</strong>).`;
          }
          return null;
        }
      };
    },

    encadrementDixieme() {
      const u = MathFmt.randInt(6, 35);
      const d = MathFmt.randInt(1, 8);
      const c = MathFmt.randInt(1, 9);
      const m = MathFmt.randInt(1, 9);
      const numStr = `${u},${d}${c}${m}`;
      const low = `${u},${d}`;
      const high = `${u},${d + 1}`;
      const right = `${low} < ${numStr} < ${high}`;

      return {
        id: `I6_P2_ENCD_${numStr}`,
        skillId: 'I6_ENCADRER_INTERCALER',
        skillLabel: 'Encadrer un nombre décimal au dixième près',
        prompt: `Quel est l’encadrement au <strong>dixième près</strong> du nombre <span class="math-inline">${numStr}</span> ?`,
        inputType: 'choice',
        choices: MathFmt.shuffle([
          right,
          `${u},${d}${c} < ${numStr} < ${u},${d}${c + 1}`,
          `${u} < ${numStr} < ${u + 1}`,
          `${low} < ${numStr} < ${u},${d}2`
        ]),
        answer: right,
        displayAnswer: right,
        hints: [
          'Un encadrement au dixième près utilise des bornes à 1 chiffre après la virgule (écart de 0,1).',
          `Coupe <span class="math-inline">${numStr}</span> juste après les dixièmes (<span class="math-inline">${low}</span>) pour la borne inférieure, puis ajoute 0,1 (<span class="math-inline">${high}</span>).`
        ],
        explanation: `On coupe au rang des dixièmes (<span class="math-inline">${low}</span>) et on ajoute un dixième (<span class="math-inline">${high}</span>) : <span class="math-inline"><strong>${right}</strong></span>.`
      };
    },

    arrondiDixiemeCentieme() {
      const mode = MathFmt.randInt(0, 2);
      if (mode === 0) {
        const u = MathFmt.randInt(4, 24);
        const d = MathFmt.randInt(1, 8);
        const c = MathFmt.pick([1, 2, 3, 6, 7, 8, 9]);
        const m = MathFmt.randInt(1, 9);
        const numStr = `${u},${d}${c}${m}`;
        const ans = c >= 5 ? `${u},${d + 1}` : `${u},${d}`;
        return {
          id: `I6_P2_ARRD_${numStr}`,
          skillId: 'I6_ARRONDI',
          skillLabel: 'Arrondir un nombre décimal au dixième près',
          prompt: `Donne l’<strong>arrondi au dixième</strong> du nombre <span class="math-inline">${numStr}</span> :`,
          inputType: 'number',
          keypad: 'decimal',
          answer: ans,
          displayAnswer: ans,
          hints: [
            `Pour arrondir au dixième, observe uniquement le chiffre situé juste à droite des dixièmes : celui des <strong>centièmes</strong> (${c}).`,
            `Comme ${c} est ${c >= 5 ? '≥ 5, on ajoute 1 dixième à ' + u + ',' + d : '< 5, on conserve ' + u + ',' + d}.`
          ],
          explanation: `Le chiffre des centièmes est <strong>${c}</strong> (${c >= 5 ? '≥ 5, on ajoute 1 dixième' : '< 5, on conserve ' + d + ' dixième' + (d > 1 ? 's' : '')}) : l’arrondi au dixième est <strong>${ans}</strong>.`
        };
      } else if (mode === 1) {
        const u = MathFmt.randInt(3, 19);
        const d = MathFmt.randInt(1, 8);
        const c = MathFmt.randInt(1, 8);
        const m = MathFmt.pick([1, 2, 3, 4, 5, 6, 7, 8, 9]);
        const numStr = `${u},${d}${c}${m}`;
        const ans = m >= 5 ? `${u},${d}${c + 1}` : `${u},${d}${c}`;
        return {
          id: `I6_P2_ARRC_${numStr}`,
          skillId: 'I6_ARRONDI',
          skillLabel: 'Arrondir un nombre décimal au centième près',
          prompt: `Donne l’<strong>arrondi au centième</strong> du nombre <span class="math-inline">${numStr}</span> :`,
          inputType: 'number',
          keypad: 'decimal',
          answer: ans,
          displayAnswer: ans,
          hints: [
            `Pour arrondir au centième, observe uniquement le chiffre situé juste à droite des centièmes : celui des <strong>millièmes</strong> (${m}).`,
            `Comme ${m} est ${m >= 5 ? '≥ 5, on ajoute 1 centième à ' + u + ',' + d + c : '< 5, on conserve ' + u + ',' + d + c}.`
          ],
          explanation: `Le chiffre des millièmes est <strong>${m}</strong> (${m >= 5 ? '≥ 5, on ajoute 1 centième' : '< 5, on conserve ' + c + ' centième' + (c > 1 ? 's' : '')}) : l’arrondi au centième est <strong>${ans}</strong>.`
        };
      } else {
        const u = MathFmt.randInt(4, 15);
        const c = MathFmt.randInt(6, 9);
        const numStr = `${u},9${c}`;
        const ans = String(u + 1);
        return {
          id: `I6_P2_ARR9_${numStr}`,
          skillId: 'I6_ARRONDI',
          skillLabel: 'Arrondir au dixième avec passage à l’unité supérieure',
          prompt: `Donne l’<strong>arrondi au dixième</strong> du nombre <span class="math-inline">${numStr}</span> :`,
          inputType: 'number',
          keypad: 'decimal',
          answer: [ans, `${ans},0`],
          displayAnswer: `${ans},0 (soit ${ans})`,
          hints: [
            `Le chiffre des centièmes est ${c} (≥ 5) : il faut ajouter 1 dixième (0,1) à <span class="math-inline">${u},9</span>.`,
            `9 dixièmes + 1 dixième = 10 dixièmes = 1 unité : on passe à l’unité suivante (<span class="math-inline">${ans}</span>).`
          ],
          explanation: `<span class="math-inline">${u},9 + 0,1 = ${ans},0 = <strong>${ans}</strong></span>.`
        };
      }
    },

    ordonnerDecimaux() {
      const u = MathFmt.randInt(4, 16);
      const d = MathFmt.randInt(3, 8);
      const n1 = `${u},0${MathFmt.randInt(6, 9)}`;
      const n2 = `${u},${d - 1}${MathFmt.randInt(7, 9)}`;
      const n3 = `${u},${d}`;
      const n4 = `${u},${d}0${MathFmt.randInt(2, 8)}`;

      const right = `${n1} < ${n2} < ${n3} < ${n4}`;
      const listDisplay = MathFmt.shuffle([n1, n2, n3, n4]).join('  ;  ');

      return {
        id: `I6_P2_ORD_${n1}_${n4}`,
        skillId: 'I6_COMPARER_RANGER',
        skillLabel: 'Ranger des nombres décimaux pièges dans l’ordre croissant',
        prompt: `Range ces quatre nombres dans l’<strong>ordre croissant</strong> (du plus petit au plus grand) :<br><span class="math-inline">${listDisplay}</span>`,
        inputType: 'choice',
        choices: MathFmt.shuffle([
          right,
          `${n3} < ${n1} < ${n2} < ${n4}`,
          `${n4} < ${n3} < ${n2} < ${n1}`,
          `${n2} < ${n3} < ${n4} < ${n1}`
        ]),
        answer: right,
        displayAnswer: right,
        hints: [
          'Complète tous les nombres avec des zéros utiles à droite pour qu’ils aient tous 3 chiffres après la virgule.',
          `Compare <span class="math-inline">${n1}0</span> ; <span class="math-inline">${n2}0</span> ; <span class="math-inline">${n3}00</span> ; <span class="math-inline">${n4}</span> du plus petit au plus grand.`
        ],
        explanation: `En comparant au rang des millièmes : <span class="math-inline">${n1}0 &lt; ${n2}0 &lt; ${n3}00 &lt; ${n4}</span>, donc <strong>${right}</strong>.`
      };
    },

    encadrementFractionDecimale() {
      const ent = MathFmt.randInt(3, 18);
      const rem = MathFmt.randInt(14, 96);
      const num = ent * 100 + rem;
      const right = `${ent} < ${num}/100 < ${ent + 1}`;

      return {
        id: `I6_P2_ENCF_${num}`,
        skillId: 'I6_ENCADRER_INTERCALER',
        skillLabel: 'Encadrer une fraction décimale entre deux entiers consécutifs',
        prompt: `Entre quels deux nombres entiers consécutifs la fraction ${MathFmt.fracHtml(num, 100)} est-elle comprise ?`,
        inputType: 'choice',
        choices: MathFmt.shuffle([
          right,
          `${ent - 1} < ${num}/100 < ${ent}`,
          `${ent + 1} < ${num}/100 < ${ent + 2}`,
          `${num} < ${num}/100 < ${num + 1}`
        ]),
        answer: right,
        displayAnswer: right,
        hints: [
          `Commence par écrire la fraction ${num}/100 sous forme d’un nombre décimal à virgule.`,
          `<span class="math-inline">${num}/100 = ${ent},${rem}</span> : repère sa partie entière pour l’encadrer entre deux entiers consécutifs.`
        ],
        explanation: `<span class="math-inline">${num}/100 = ${ent},${rem}</span>, qui est compris entre <strong>${ent}</strong> et <strong>${ent + 1}</strong>.`
      };
    }
  },

  generateStage1() {
    const g = this.generators;
    return [
      g.lectureAbscisseDirect.bind(g),
      g.placerPointInteractif.bind(g),
      g.comparaisonSimpleDirect.bind(g),
      g.encadrementUniteDirect.bind(g),
      g.arrondiUniteDirect.bind(g),
      g.zerosInutilesDirect.bind(g)
    ];
  },

  generateStage2() {
    const g = this.generators;
    return [
      g.comparaisonPiegeLongueur.bind(g),
      g.lectureAbscisseCentieme.bind(g),
      g.intercalerDecimalPiege.bind(g),
      g.encadrementDixieme.bind(g),
      g.arrondiDixiemeCentieme.bind(g),
      g.ordonnerDecimaux.bind(g),
      g.encadrementFractionDecimale.bind(g),
      g.comparaisonPiegeLongueur.bind(g)
    ];
  },

  generateSpiralPool(count) {
    const g = this.generators;
    const fns = [
      g.lectureAbscisseDirect, g.comparaisonSimpleDirect, g.arrondiUniteDirect,
      g.comparaisonPiegeLongueur, g.intercalerDecimalPiege,
      g.encadrementDixieme, g.arrondiDixiemeCentieme
    ];
    return App.buildStratifiedDeck(fns.map(fn => fn.bind(g)), count);
  },

  // ==========================================================================
  // PONTON 4 — LE VOYAGE : LE DÉDALE DES BANCS DE SABLE & PASSE DE ZANZIBAR
  // (Bulletin hydrographique unique + Choisir / Écrire / Réaliser le calcul)
  // ==========================================================================
  generateStage4() {
    const uSonde = MathFmt.randInt(4, 6);
    const dSonde = MathFmt.randInt(2, 6);
    const cSonde = MathFmt.pick([3, 4, 6, 7, 8]);
    const minN = +(uSonde + dSonde * 0.1).toFixed(1);
    const maxN = +(uSonde + (dSonde + 2) * 0.1).toFixed(1);
    const baliseVal = +(minN + cSonde * 0.01).toFixed(2);
    const baliseStr = MathFmt.formatDec(baliseVal, 2);

    const baliseSvg = SVGTools.numberLine({
      min: minN,
      max: maxN,
      step: 0.1,
      subDiv: 10,
      points: [{ val: baliseVal, label: 'E', color: '#DC2626' }]
    });

    // Sondes des 4 passes (la plus profonde est uSonde + 1,7 m)
    const deepVal = +(uSonde + 1.7).toFixed(1);
    const deepStr = MathFmt.formatDec(deepVal);
    const passNord = `${uSonde + 1},68 m`;
    const passEst = `${deepStr} m`;
    const passSud = `${uSonde + 1},695 m`;
    const passOuest = `${uSonde + 1},09 m`;

    // Mouillage intercalé entre uSonde + 2,4 et uSonde + 2,41
    const mouillageStr = `${uSonde + 2},405`;

    // Tirant d'eau du navire et marge de houle pour calculer l'eau libre sous la quille
    const draftVal = +(uSonde - 1 + MathFmt.pick([0.25, 0.35, 0.45])).toFixed(2);
    const draftStr = MathFmt.formatDec(draftVal, 2);
    const swellStr = '0,5';
    const marginVal = +(deepVal - draftVal - 0.5).toFixed(2);
    const marginStr = MathFmt.formatDec(marginVal, 2);

    // Taxe portuaire brute et arrondi à l'unité
    const taxeInt = MathFmt.randInt(34, 68);
    const taxeDec = MathFmt.pick([62, 68, 74, 83, 86]);
    const taxeRaw = `${taxeInt},${taxeDec}`;
    const taxeRounded = taxeInt + 1;

    // Données parasites du bulletin hydrographique
    const tideCoeff = MathFmt.randInt(78, 105);
    const waterTemp = MathFmt.randInt(24, 28);

    const hydroCard = `
      <div style="background:#FFFBEB; border:1.5px solid #D97706; border-radius:10px; padding:10px 12px; margin:8px 0; font-size:0.9rem; color:#132A3E;">
        <strong>🌊 Bulletin hydrographique — Passe de Zanzibar (Marée : coeff. ${tideCoeff} · Eau : ${waterTemp} °C) :</strong><br>
        • <strong>Sondes des 4 chenaux :</strong> Nord = <strong>${passNord}</strong> | Est = <strong>${passEst}</strong> | Sud = <strong>${passSud}</strong> | Ouest = <strong>${passOuest}</strong>.<br>
        • <strong>Zone de mouillage autorisée :</strong> profondeur comprise strictement entre <strong>${uSonde + 2},4 m</strong> et <strong>${uSonde + 2},41 m</strong>.<br>
        • <strong>Caractéristiques du navire :</strong> tirant d'eau = <strong>${draftStr} m</strong> | marge de houle = <strong>${swellStr} m</strong>.<br>
        • <strong>Péage portuaire brut :</strong> <strong>${taxeRaw} €</strong> (arrondi à l'unité par le capitaine du port).
      </div>
    `;

    const rightChoiceP3 = `${deepStr} − ${draftStr} − ${swellStr}`;

    return [
      // PALIER 1 : Lecture d'abscisse zoomée au centième
      {
        id: `I6_VOY_1_${baliseStr}`,
        skillId: 'I6_DEMI_DROITE',
        skillLabel: 'Palier 1/5 — Repérer l’abscisse au centième de la balise E',
        storyContext: '🧭 <strong>Le Voyage — Le Dédale des Bancs de Sable (Palier 1/5) :</strong> À l’approche du récif, le pilote relève la position de la balise d’entrée <strong>E</strong> sur l’échelle graduée.',
        prompt: 'Lis l’abscisse exacte de la balise <strong>E</strong> sur la demi-droite graduée au centième :',
        svgHtml: baliseSvg,
        inputType: 'number',
        keypad: 'decimal',
        answer: baliseStr,
        displayAnswer: baliseStr,
        hints: [
          `Chaque petite graduation entre ${MathFmt.formatDec(minN)} et ${MathFmt.formatDec(+(minN + 0.1).toFixed(1))} vaut <strong>0,01</strong> (un centième).`,
          `Avance de ${cSonde} centième(s) après <span class="math-inline">${MathFmt.formatDec(minN)}</span> pour lire <span class="math-inline"><strong>${baliseStr}</strong></span>.`
        ],
        explanation: `La balise E est à ${cSonde} centième(s) après ${MathFmt.formatDec(minN)} : <strong>${baliseStr}</strong>.`
      },

      // PALIER 2 : Intercalation décimale au rang des millièmes
      {
        id: `I6_VOY_2_${mouillageStr}`,
        skillId: 'I6_ENCADRER_INTERCALER',
        skillLabel: 'Palier 2/5 — Choisir un mouillage intercalé entre deux hauts-fonds',
        storyContext: '⚓ <strong>Le Dédale des Bancs de Sable (Palier 2/5) :</strong> Avant d’engager la passe, le navire doit jeter l’ancre dans la zone autorisée.',
        prompt: `${hydroCard}Parmi ces quatre sondes, choisis l'unique profondeur <strong>P</strong> qui respecte la zone de mouillage (<span class="math-inline">${uSonde + 2},4 &lt; P &lt; ${uSonde + 2},41</span>) :`,
        inputType: 'choice',
        choices: MathFmt.shuffle([
          `${mouillageStr} m`,
          `${uSonde + 2},45 m`,
          `${uSonde + 2},39 m`,
          `${uSonde + 2},42 m`
        ]),
        answer: `${mouillageStr} m`,
        displayAnswer: `${mouillageStr} m`,
        hints: [
          `Ignore le coefficient de marée (${tideCoeff}) et la température (${waterTemp} °C). Écris les deux bornes en millièmes : <span class="math-inline">${uSonde + 2},400</span> et <span class="math-inline">${uSonde + 2},410</span>.`,
          `Entre <span class="math-inline">${uSonde + 2},400</span> et <span class="math-inline">${uSonde + 2},410</span>, la seule sonde valide est <strong>${mouillageStr} m</strong>.`
        ],
        explanation: `<span class="math-inline">${uSonde + 2},400 &lt; <strong>${mouillageStr}</strong> &lt; ${uSonde + 2},410</span>.`
      },

      // PALIER 3 : Modalité A — CHOISIR LE BON CALCUL (Tri des sondes + tri des données parasites)
      {
        id: `I6_VOY_3_${deepStr}_${draftStr}`,
        skillId: 'I6_COMPARER_RANGER',
        skillLabel: 'Palier 3/5 — Choisir le bon calcul de marge d’eau sous la quille',
        storyContext: '⛵ <strong>Le Dédale des Bancs de Sable (Palier 3/5) :</strong> Le navire emprunte le <strong>chenal ayant la plus grande profondeur d’eau</strong> parmi les 4 sondes, puis on retire son tirant d’eau et la marge de houle.',
        prompt: `${hydroCard}Parmi ces quatre expressions, <strong>choisis le bon calcul</strong> qui donne la <strong>marge d'eau nette sous la quille</strong> (en m) dans la passe la plus profonde :`,
        inputType: 'choice',
        choices: MathFmt.shuffle([
          rightChoiceP3,
          `${uSonde + 1},695 − ${draftStr} − ${swellStr}`,
          `${deepStr} + ${draftStr} + ${swellStr}`,
          `${deepStr} − ${draftStr} − ${waterTemp}`
        ]),
        answer: rightChoiceP3,
        displayAnswer: rightChoiceP3,
        hints: [
          `Compare d'abord les 4 sondes au dixième : <span class="math-inline">${passEst} (${deepStr}00 m)</span> est plus profond que ${passSud} et ${passNord} !`,
          `Retire ensuite le tirant d'eau (${draftStr} m) et la marge de houle (${swellStr} m) à la profondeur ${deepStr} m : <span class="math-inline">${deepStr} − ${draftStr} − ${swellStr}</span>.`
        ],
        explanation: `La passe la plus profonde est la <strong>Passe Est (${passEst})</strong> car <span class="math-inline">${deepStr}00 &gt; ${uSonde + 1},695</span>. En retirant le tirant d'eau et la houle : <span class="math-inline"><strong>${rightChoiceP3}</strong></span>.`
      },

      // PALIER 4 : Modalité C — RÉALISER LE CALCUL AFFICHÉ
      {
        id: `I6_VOY_4_${marginStr}`,
        skillId: 'I6_COMPARER_RANGER',
        skillLabel: 'Palier 4/5 — Réaliser le calcul affiché',
        storyContext: '📏 <strong>Le Dédale des Bancs de Sable (Palier 4/5) :</strong> L’expression retenue à l’étape précédente s’affiche ci-dessous.',
        prompt: `Réalise le calcul affiché sur ton ardoise pour vérifier la marge d'eau sous la quille (en m) :<br><span class="math-inline">${rightChoiceP3} = ?</span>`,
        inputType: 'number',
        keypad: 'decimal',
        unitSuffix: 'm',
        answer: [marginStr, MathFmt.formatDec(marginVal)],
        displayAnswer: `${marginStr} m`,
        hints: [
          `Écris <span class="math-inline">${deepStr}0</span> avec deux chiffres après la virgule pour poser <span class="math-inline">${deepStr}0 − ${draftStr} = ${MathFmt.formatDec(+(deepVal - draftVal).toFixed(2), 2)}</span>.`,
          `Soustrais encore <span class="math-inline">${swellStr}0</span> : <span class="math-inline">${MathFmt.formatDec(+(deepVal - draftVal).toFixed(2), 2)} − 0,50 = <strong>${marginStr} m</strong></span>.`
        ],
        explanation: `<span class="math-inline">${deepStr} − ${draftStr} − ${swellStr} = ${MathFmt.formatDec(+(deepVal - draftVal).toFixed(2), 2)} − 0,50 = <strong>${marginStr} m</strong></span>.`
      },

      // PALIER 5 : Modalité B — ÉCRIRE LE CALCUL À FAIRE (Écart d'arrondi à l'unité)
      {
        id: `I6_VOY_5_${taxeRaw}`,
        skillId: 'I6_ARRONDI',
        skillLabel: 'Palier 5/5 — Écrire le calcul de l’écart dû à l’arrondi portuaire',
        storyContext: `🪙 <strong>Le Dédale des Bancs de Sable (Palier 5/5) :</strong> À l'arrivée au port, le péage brut de <span class="math-inline">${taxeRaw} €</span> est <strong>arrondi à l'unité</strong> (soit <strong>${taxeRounded} €</strong>).`,
        prompt: `<strong>Écris le calcul à faire</strong> (avec les signes opératoires, sans le calculer) pour obtenir le <strong>supplément payé</strong> (la différence entre le montant arrondi <strong>${taxeRounded} €</strong> et le montant exact <strong>${taxeRaw} €</strong>) :`,
        inputType: 'expression',
        keypad: 'expression',
        mustContain: [String(taxeRounded), taxeRaw],
        answer: `${taxeRounded} − ${taxeRaw}`,
        displayAnswer: `${taxeRounded} − ${taxeRaw}`,
        hints: [
          'Une différence (un écart) entre deux montants se traduit par une soustraction : du plus grand nombre vers le plus petit.',
          `Utilise la touche <strong>−</strong> du pavé : écris <span class="math-inline">${taxeRounded} − ${taxeRaw}</span>.`
        ],
        explanation: `L'écart entre le péage arrondi (${taxeRounded} €) et le péage exact (${taxeRaw} €) s'écrit : <span class="math-inline"><strong>${taxeRounded} − ${taxeRaw}</strong></span>.`
      }
    ];
  },

  // ==========================================================================
  // ÉPREUVE 5 (BONUS) — L'ÉNIGME DU PIRATE EN 2 ACTES (16 sondes pièges -> Code)
  // ==========================================================================
  generateStage5() {
    const u = MathFmt.randInt(11, 24);
    const d = MathFmt.randInt(2, 7);
    const oddThousandth = MathFmt.pick([5, 7, 9]);
    const lowBound = `${u},${d}`;
    const highBound = `${u},${d}2`;
    const targetSonde = `${u},${d}1${oddThousandth}`;

    const trapDiagMap = {};
    const addTrap = (valStr, diagMsg) => {
      if (valStr !== targetSonde && !trapDiagMap[valStr]) {
        trapDiagMap[valStr] = diagMsg;
      }
    };

    const otherOddLow = MathFmt.pick([1, 3]);
    const evenHigh = MathFmt.pick([6, 8]);

    addTrap(`${u},${d}1${otherOddLow}`, `Cette sonde est bien comprise entre ${lowBound} et ${highBound} avec un millième impair (${otherOddLow}), mais son arrondi au centième vaut ${u},${d}1 au lieu de ${highBound} !`);
    addTrap(`${u},${d}1${evenHigh}`, `Cette sonde s'arrondit bien à ${highBound}, mais son chiffre des millièmes (${evenHigh}) est pair !`);
    addTrap(`${u},${d}12`, `Le chiffre des millièmes (2) est pair et son arrondi au centième vaut ${u},${d}1.`);
    addTrap(`${u},${d}14`, `Le chiffre des millièmes (4) est pair et son arrondi au centième vaut ${u},${d}1.`);
    addTrap(`${u},${d}${oddThousandth}`, `Piège classique ! ${u},${d}${oddThousandth} est plus grand que ${highBound} (${u},${d}${oddThousandth}0 > ${highBound}0) !`);
    addTrap(`${u},${d}2${oddThousandth}`, `Cette sonde dépasse strictement ${highBound} (${u},${d}2${oddThousandth} > ${highBound}0) !`);
    addTrap(`${u},${d}0${oddThousandth}`, `Cette sonde est comprise entre ${lowBound} et ${u},${d}1 : son arrondi au centième vaut ${u},${d}1 et non ${highBound}.`);
    addTrap(`${u},${d - 1}9${oddThousandth}`, `Cette sonde est inférieure à ${lowBound} (${u},${d - 1}9${oddThousandth} < ${lowBound}00).`);
    addTrap(`${u},${d}1`, `Cette sonde n'a pas de chiffre des millièmes impair (0 est pair).`);
    addTrap(`${u},${d}31`, `Cette sonde est supérieure à ${highBound}.`);

    while (Object.keys(trapDiagMap).length < 15) {
      const rC = MathFmt.pick([0, 2, 3, 4, 5, 6]);
      const rM = MathFmt.randInt(1, 9);
      addTrap(`${u},${d}${rC}${rM}`, `Vérifie les 3 conditions sur ton ardoise : encadrement ${lowBound} < S < ${highBound}, millième impair et arrondi au centième égal à ${highBound}.`);
    }

    const allLabels = MathFmt.shuffle([targetSonde, ...Object.keys(trapDiagMap).slice(0, 15)]);
    const coords = [
      [78, 56],  [215, 48], [365, 54], [510, 62],
      [68, 134], [202, 126],[345, 136],[492, 130],
      [82, 212], [225, 206],[375, 214],[515, 208],
      [74, 286], [210, 282],[358, 288],[498, 284]
    ];

    const targets = allLabels.map((lbl, idx) => ({
      id: lbl,
      label: `${lbl} m`,
      display: `Bouée ${lbl} m`,
      x: coords[idx][0],
      y: coords[idx][1]
    }));

    const mapSvg = SVGTools.treasureMap({ theme: 2, width: 600, height: 340, targets });

    const roundUnit = d >= 5 ? u + 1 : u;
    const roundTenthInt = u * 10 + d;
    const code = `${roundUnit}${roundTenthInt}`;

    return [
      {
        id: `I6_PIR_ACT1_${targetSonde}`,
        skillId: 'I6_ENCADRER_INTERCALER',
        skillLabel: 'Énigme du Pirate · Acte I : Triangulation par encadrement et arrondi (16 bouées)',
        storyContext: '🏴‍☠️ <strong>Le Chenal de Zanzibar — Acte I : La Carte (3 coups de pelle) :</strong> Seize bouées indiquent la profondeur d’eau. Élimine les mauvaises sondes sur ton <strong>ardoise</strong> avant de cliquer !',
        prompt: `Trouve l’unique bouée dont la sonde <strong>S</strong> vérifie ces 3 indices :<br>
          <strong>• Indice 1 :</strong> Elle s’intercale strictement dans l’encadrement : <span class="math-inline">${lowBound} &lt; S &lt; ${highBound}</span>.<br>
          <strong>• Indice 2 :</strong> Son chiffre des <strong>millièmes</strong> est <strong>impair</strong>.<br>
          <strong>• Indice 3 :</strong> Son <strong>arrondi au centième</strong> est égal à <span class="math-inline">${highBound}</span>.`,
        svgHtml: mapSvg,
        inputType: 'interactive',
        answer: targetSonde,
        displayAnswer: `Bouée ${targetSonde} m`,
        diagnoseTarget(clickedId) {
          return trapDiagMap[clickedId] || null;
        },
        hint: `Écris les bornes en millièmes : ${lowBound}00 < S < ${highBound}0. Pour que l'arrondi au centième soit ${highBound}, le nombre doit commencer par ${u},${d}1...`,
        progressiveHints: [
          `Entre <span class="math-inline">${lowBound}00</span> et <span class="math-inline">${highBound}0</span>, les nombres qui s'arrondissent à <span class="math-inline">${highBound}</span> commencent par <span class="math-inline">${u},${d}1</span> avec un millième ≥ 5.`,
          `Le seul nombre de la carte commençant par <span class="math-inline">${u},${d}1</span> avec un chiffre des millièmes impair ≥ 5 est <strong>${targetSonde} m</strong>. Clique dessus !`
        ],
        explanation: `• Encadrement en millièmes : <span class="math-inline">${lowBound}00 &lt; S &lt; ${highBound}0</span>.<br>
          • Arrondi au centième égal à <span class="math-inline">${highBound}</span> → <span class="math-inline">S = ${u},${d}1...</span> avec un chiffre des millièmes ≥ 5.<br>
          • Millième impair → <strong>${targetSonde} m</strong> !`
      },
      {
        id: `I6_PIR_ACT2_${code}`,
        skillId: 'I6_ARRONDI',
        skillLabel: 'Énigme du Pirate · Acte II : Calculer les arrondis du cadenas',
        storyContext: `💰 <strong>Le Chenal de Zanzibar — Acte II : Le Cadenas (3 essais) :</strong> Tu as remonté le coffre sous la bouée <strong>S = ${targetSonde} m</strong> !`,
        prompt: `Utilise la sonde <strong>S = ${targetSonde}</strong> trouvée à l'Acte I pour composer le <strong>code à 5 chiffres</strong> du cadenas en accolant :<br>
          <strong>1.</strong> L’<strong>arrondi à l’unité</strong> de <span class="math-inline">${targetSonde}</span> ;<br>
          <strong>2.</strong> Suivi du <strong>nombre entier de dixièmes</strong> contenus dans l’<strong>arrondi au dixième</strong> de <span class="math-inline">${targetSonde}</span> (c’est-à-dire son arrondi au dixième écrit sans la virgule).`,
        inputType: 'number',
        keypad: 'number',
        answer: code,
        displayAnswer: `${code} (${roundUnit} suivi de ${roundTenthInt})`,
        hint: `1) Pour l'arrondi à l'unité de ${targetSonde}, regarde le chiffre des dixièmes (${d}). 2) Pour l'arrondi au dixième, regarde le chiffre des centièmes (1).`,
        progressiveHints: [
          `• Arrondi à l'unité de <span class="math-inline">${targetSonde}</span> : comme ${d} est ${d >= 5 ? '≥ 5' : '< 5'}, on obtient <strong>${roundUnit}</strong>.`,
          `• Arrondi au dixième de <span class="math-inline">${targetSonde}</span> : le chiffre des centièmes est 1 (< 5), donc l'arrondi au dixième vaut <span class="math-inline">${u},${d}</span> (soit <strong>${roundTenthInt}</strong> dixièmes). Accole <strong>${roundUnit}</strong> et <strong>${roundTenthInt}</strong> !`
        ],
        explanation: `• Arrondi à l’unité de <span class="math-inline">${targetSonde}</span> : <strong>${roundUnit}</strong>.<br>
          • Arrondi au dixième de <span class="math-inline">${targetSonde}</span> : <span class="math-inline">${u},${d}</span> (soit <strong>${roundTenthInt}</strong> dixièmes).<br>
          • En accolant les deux résultats, le code du cadenas est <strong>${code}</strong> !`
      }
    ];
  }
};
