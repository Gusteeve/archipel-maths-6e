/**
 * ============================================================================
 * ÎLE 6 — NOMBRES ENTIERS ET DÉCIMAUX (2/2)
 * Programme 6ème (Cycle 3) — Standard V2 : Pioche stratifiée, Fiche Méthode,
 * Demi-droite graduée interactive et Énigme du Pirate en 2 actes.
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
    // PONTON 1 — AUTOMATISMES DIRECTS (Minuteur souple 08:00)
    // ========================================================================

    // 1. Lire l'abscisse d'un point sur une demi-droite graduée au dixième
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
        hint: `Chaque unité est partagée en 10 parts égales : chaque graduation vaut 0,1. Compte les dixièmes après ${start}.`,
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

    // 2. Placer un point sur la demi-droite graduée interactive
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
        hint: `Repère la grande graduation ${start}, puis avance de ${tenths} petite(s) graduation(s) vers la droite.`,
        explanation: `L’abscisse <span class="math-inline">${valStr}</span> se situe exactement <strong>${tenths} dixième(s)</strong> après ${start}.`
      };
    },

    // 3. Comparaison directe de deux décimaux
    comparaisonSimpleDirect() {
      const u = MathFmt.randInt(4, 28);
      const d1 = MathFmt.randInt(1, 8);
      const d2 = d1 + 1;
      const n1 = `${u},${d1}`;
      const n2 = `${u},${d2}`;
      const right = `${n1} < ${n2} car ${d1} dixièmes < ${d2} dixièmes`;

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
        hint: 'Les parties entières sont égales (' + u + ') : compare le chiffre des dixièmes.',
        explanation: `Les parties entières sont égales (${u}), et comme <span class="math-inline">${d1} &lt; ${d2}</span>, on a <strong>${n1} &lt; ${n2}</strong>.`
      };
    },

    // 4. Encadrement à l'unité près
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
        hint: `La partie entière de ${numStr} est ${u} : il est compris entre ${u} et l'entier juste après.`,
        explanation: `La partie entière est ${u}, donc <span class="math-inline"><strong>${right}</strong></span>.`
      };
    },

    // 5. Arrondi à l'unité près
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
        hint: `Regarde le chiffre des dixièmes (${d}) : s’il vaut 0, 1, 2, 3 ou 4 on garde ${u} ; s’il vaut 5, 6, 7, 8 ou 9 on passe à ${u + 1}.`,
        explanation: `Dans <span class="math-inline">${numStr}</span>, le chiffre des dixièmes est <strong>${d}</strong> (${roundUp ? '≥ 5, on arrondit au-dessus' : '< 5, on garde la partie entière'}) : l’arrondi à l’unité est <strong>${ans}</strong>.`,
        diagnose(raw) {
          if (roundUp && raw.trim() === String(u)) {
            return `Tu as tronqué le nombre au lieu de l’arrondir ! Comme le chiffre des dixièmes est ${d} (≥ 5), <span class="math-inline">${numStr}</span> est plus proche de <strong>${u + 1}</strong> que de ${u}.`;
          }
          return null;
        }
      };
    },

    // 6. Zéros inutiles vs zéros utiles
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
        hint: 'On peut supprimer les zéros placés tout au début de la partie entière et tout à la fin de la partie décimale.',
        explanation: `Le zéro devant ${u} et les deux zéros après ${d1} ne changent pas la valeur du nombre : <span class="math-inline">${rawStr} = <strong>${cleanStr}</strong></span>.`
      };
    },

    // ========================================================================
    // PONTON 2 — APPROFONDISSEMENT, PIÈGES DE COMPARAISON & INTERCALATION
    // ========================================================================

    // 1. Comparaison piège de longueurs différentes (ex. 7,8 > 7,79)
    comparaisonPiegeLongueur() {
      const u = MathFmt.randInt(5, 29);
      const dShort = MathFmt.randInt(3, 9);
      const dLong = dShort - 1;
      const cLong = MathFmt.randInt(4, 9);
      const mLong = MathFmt.randInt(1, 9);
      const nShort = `${u},${dShort}`;
      const nLong = `${u},${dLong}${cLong}${mLong}`;

      const right = `${nShort} > ${nLong} car ${dShort} dixièmes > ${dLong} dixièmes`;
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
        hint: `Complète ${nShort} avec des zéros utiles (${nShort}00) pour comparer le même nombre de décimales !`,
        explanation: `En ajoutant des zéros utiles, <span class="math-inline">${nShort} = ${nShort}00</span>. Comme <span class="math-inline">${dShort}00 &gt; ${dLong}${cLong}${mLong}</span> (ou dès le chiffre des dixièmes <span class="math-inline">${dShort} &gt; ${dLong}</span>), on a <strong>${nShort} &gt; ${nLong}</strong>.`,
        diagnose(raw) {
          if (raw === trap) {
            return `Piège classique ! On ne compare pas les parties décimales comme des nombres entiers. Complète avec des zéros : <span class="math-inline">${nShort} = ${nShort}00</span>, qui est plus grand que <span class="math-inline">${nLong}</span> !`;
          }
          return null;
        }
      };
    },

    // 2. Lecture d'abscisse sur demi-droite graduée zoomée au centième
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
        hint: `Chaque petite graduation vaut 0,01 (un centième). Part de ${MathFmt.formatDec(minVal)} et ajoute ${c} centième(s).`,
        explanation: `<span class="math-inline">${MathFmt.formatDec(minVal)} + 0,0${c} = <strong>${targetStr}</strong></span>.`,
        diagnose(raw) {
          if (MathFmt.normalize(raw) === `${u},${c}`) {
            return `Tu as oublié le chiffre des dixièmes (${d}) ! Le point est situé après <span class="math-inline">${u},${d}</span>, son abscisse s’écrit donc <strong>${targetStr}</strong>.`;
          }
          return null;
        }
      };
    },

    // 3. Intercaler un nombre décimal au rang des millièmes
    intercalerDecimalPiege() {
      const u = MathFmt.randInt(4, 19);
      const d = MathFmt.randInt(2, 7);
      const m = MathFmt.randInt(2, 9);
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
        hint: `Écris les deux bornes avec trois chiffres après la virgule : ${low}00 et ${high}0 !`,
        explanation: `En passant aux millièmes, on cherche un nombre entre <span class="math-inline">${low}00</span> et <span class="math-inline">${high}0</span> : le nombre <strong>${right}</strong> convient !`,
        diagnose(raw) {
          if (raw === trapOut) {
            return `Attention : <span class="math-inline">${trapOut} = ${trapOut}0</span> est plus grand que <span class="math-inline">${high} = ${high}0</span> ! Pour rester plus petit que ${high}, il faut un <strong>0</strong> aux centièmes (<strong>${right}</strong>).`;
          }
          return null;
        }
      };
    },

    // 4. Encadrement au dixième près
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
        hint: `Un encadrement au dixième près utilise des bornes à 1 chiffre après la virgule (écart de 0,1).`,
        explanation: `On coupe au rang des dixièmes (<span class="math-inline">${low}</span>) et on ajoute un dixième (<span class="math-inline">${high}</span>) : <span class="math-inline"><strong>${right}</strong></span>.`
      };
    },

    // 5. Arrondi au dixième ou au centième (incluant retenue sur 9)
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
          hint: `Pour arrondir au dixième, regarde le chiffre des centièmes (${c}).`,
          explanation: `Le chiffre des centièmes est <strong>${c}</strong> (${c >= 5 ? '≥ 5, on ajoute 1 dixième' : '< 5, on conserve ' + d + ' dixièmes'}) : l’arrondi au dixième est <strong>${ans}</strong>.`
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
          hint: `Pour arrondir au centième, regarde le chiffre des millièmes (${m}).`,
          explanation: `Le chiffre des millièmes est <strong>${m}</strong> (${m >= 5 ? '≥ 5, on ajoute 1 centième' : '< 5, on conserve ' + c + ' centièmes'}) : l’arrondi au centième est <strong>${ans}</strong>.`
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
          hint: `Le chiffre des centièmes est ${c} (≥ 5) : ajouter 0,1 à ${u},9 donne l’unité suivante !`,
          explanation: `<span class="math-inline">${u},9 + 0,1 = ${ans},0 = <strong>${ans}</strong></span>.`
        };
      }
    },

    // 6. Ordonner 4 décimaux pièges dans l'ordre croissant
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
        hint: `Écris les 4 nombres avec 3 chiffres après la virgule (${n1}0 ; ${n2}0 ; ${n3}00 ; ${n4}) pour les classer sans erreur.`,
        explanation: `En comparant au rang des millièmes : <span class="math-inline">${n1}0 &lt; ${n2}0 &lt; ${n3}00 &lt; ${n4}</span>, donc <strong>${right}</strong>.`
      };
    },

    // 7. Encadrer une fraction décimale par deux entiers consécutifs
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
        hint: `Convertis d'abord ${num}/100 en écriture à virgule (${ent},${rem}).`,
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
  // PONTON 4 — LE VOYAGE : LE DÉDALE DES BANCS DE SABLE (5 paliers paramétrés)
  // ==========================================================================
  generateStage4() {
    const uSonde = MathFmt.randInt(3, 6);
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

    const deepPass = `${uSonde + 1},7 m`;
    const mouillageStr = `${uSonde + 2},405`;
    const distRaw = `${MathFmt.randInt(14, 28)},${MathFmt.randInt(2, 8)}${MathFmt.randInt(6, 9)}4`;
    const partsD = distRaw.split(',');
    const distRoundDix = `${partsD[0]},${Number(partsD[1][0]) + 1}`;
    const taxeInt = MathFmt.randInt(32, 68);
    const taxeRaw = `${taxeInt},${MathFmt.randInt(6, 9)}${MathFmt.randInt(1, 9)}`;
    const taxeRoundUnit = String(taxeInt + 1);

    return [
      {
        id: `I6_VOY_1_${baliseStr}`,
        skillId: 'I6_DEMI_DROITE',
        skillLabel: 'Palier 1/5 — Repérage de la balise d’entrée E',
        storyContext: '🧭 <strong>Le Voyage — Le Dédale des Bancs de Sable (Palier 1/5) :</strong> À l’approche du récif, le pilote relève la position de la balise d’entrée <strong>E</strong> sur l’échelle graduée.',
        prompt: 'Lis l’abscisse exacte de la balise <strong>E</strong> :',
        svgHtml: baliseSvg,
        inputType: 'number',
        keypad: 'decimal',
        answer: baliseStr,
        displayAnswer: baliseStr,
        hint: `Chaque petite graduation entre ${MathFmt.formatDec(minN)} et ${MathFmt.formatDec(+(minN + 0.1).toFixed(1))} vaut 0,01.`,
        explanation: `La balise E est à ${cSonde} centième(s) après ${MathFmt.formatDec(minN)} : <strong>${baliseStr}</strong>.`
      },
      {
        id: `I6_VOY_2_${uSonde}`,
        skillId: 'I6_COMPARER_RANGER',
        skillLabel: 'Palier 2/5 — Choix de la passe la plus profonde',
        storyContext: '⛵ <strong>Le Dédale des Bancs de Sable (Palier 2/5) :</strong> Pour ne pas toucher le fond, le navire doit emprunter le chenal ayant la <strong>plus grande profondeur d’eau</strong>.',
        prompt: 'Quelle sonde indique la passe la plus profonde ?',
        inputType: 'choice',
        choices: MathFmt.shuffle([
          deepPass,
          `${uSonde + 1},68 m`,
          `${uSonde + 1},695 m`,
          `${uSonde + 1},09 m`
        ]),
        answer: deepPass,
        displayAnswer: deepPass,
        hint: `Compare les chiffres des dixièmes : 7 dixièmes (700 millièmes) contre 6 dixièmes (695 millièmes).`,
        explanation: `<span class="math-inline">${uSonde + 1},700 m &gt; ${uSonde + 1},695 m &gt; ${uSonde + 1},680 m &gt; ${uSonde + 1},090 m</span> : la passe la plus profonde mesure <strong>${deepPass}</strong>.`
      },
      {
        id: `I6_VOY_3_${mouillageStr}`,
        skillId: 'I6_ENCADRER_INTERCALER',
        skillLabel: 'Palier 3/5 — Mouillage intercalé entre deux hauts-fonds',
        storyContext: `⚓ <strong>Le Dédale des Bancs de Sable (Palier 3/5) :</strong> L’ancre doit être jetée à une profondeur <strong>P</strong> strictement comprise entre <span class="math-inline">${uSonde + 2},4 m</span> et <span class="math-inline">${uSonde + 2},41 m</span>.`,
        prompt: `Choisis la sonde valide (<span class="math-inline">${uSonde + 2},4 &lt; P &lt; ${uSonde + 2},41</span>) :`,
        inputType: 'choice',
        choices: MathFmt.shuffle([
          `${mouillageStr} m`,
          `${uSonde + 2},45 m`,
          `${uSonde + 2},39 m`,
          `${uSonde + 2},42 m`
        ]),
        answer: `${mouillageStr} m`,
        displayAnswer: `${mouillageStr} m`,
        hint: `Passe aux millièmes : entre ${uSonde + 2},400 et ${uSonde + 2},410.`,
        explanation: `<span class="math-inline">${uSonde + 2},400 &lt; <strong>${mouillageStr}</strong> &lt; ${uSonde + 2},410</span>.`
      },
      {
        id: `I6_VOY_4_${distRoundDix}`,
        skillId: 'I6_ARRONDI',
        skillLabel: 'Palier 4/5 — Rapport radio arrondi au dixième',
        storyContext: `📡 <strong>Le Dédale des Bancs de Sable (Palier 4/5) :</strong> Le loch du navire indique une distance parcourue de <span class="math-inline">${distRaw} milles</span>.`,
        prompt: 'Donne l’<strong>arrondi au dixième</strong> de cette distance (en milles) :',
        inputType: 'number',
        keypad: 'decimal',
        unitSuffix: 'milles',
        answer: distRoundDix,
        displayAnswer: `${distRoundDix} milles`,
        hint: `Regarde le chiffre des centièmes (${partsD[1][1]}) : il est supérieur ou égal à 5.`,
        explanation: `Le chiffre des centièmes est ${partsD[1][1]} (≥ 5), donc l’arrondi au dixième est <strong>${distRoundDix} milles</strong>.`
      },
      {
        id: `I6_VOY_5_${taxeRoundUnit}`,
        skillId: 'I6_ARRONDI',
        skillLabel: 'Palier 5/5 — Taxe portuaire arrondie à l’unité',
        storyContext: `🪙 <strong>Le Dédale des Bancs de Sable (Palier 5/5) :</strong> Le péage du port s’élève à <span class="math-inline">${taxeRaw} €</span>, arrondi à l’euro le plus proche.`,
        prompt: 'Donne l’<strong>arrondi à l’unité</strong> de cette somme (en €) :',
        inputType: 'number',
        keypad: 'number',
        unitSuffix: '€',
        answer: taxeRoundUnit,
        displayAnswer: `${taxeRoundUnit} €`,
        hint: `Le chiffre des dixièmes est ${taxeRaw.split(',')[1][0]} (≥ 5).`,
        explanation: `L’arrondi à l’unité de <span class="math-inline">${taxeRaw} €</span> est <strong>${taxeRoundUnit} €</strong>.`
      }
    ];
  },

  // ==========================================================================
  // ÉPREUVE 5 (BONUS) — L'ÉNIGME DU PIRATE EN 2 ACTES (16 sondes pièges -> Code)
  // ==========================================================================
  generateStage5() {
    const u = MathFmt.randInt(11, 24);
    const d = MathFmt.randInt(2, 7);
    const oddThousandth = MathFmt.pick([5, 7, 9]); // garantit arrondi au centième = u,d2 et millième impair
    const lowBound = `${u},${d}`;
    const highBound = `${u},${d}2`;
    const targetSonde = `${u},${d}1${oddThousandth}`; // ex. 14,617

    // 15 sondes pièges calibrées sur les confusions d'encadrement, parité et arrondi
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

    const mapSvg = SVGTools.treasureMap({ width: 600, height: 340, targets });

    // Acte II : Code à 5 chiffres = arrondi à l'unité de targetSonde (2 chiffres) suivi du nombre de dixièmes de son arrondi au dixième (3 chiffres)
    const roundUnit = d >= 5 ? u + 1 : u; // 2 chiffres (11 à 25)
    const roundTenthInt = u * 10 + d;    // 3 chiffres (112 à 247)
    const code = `${roundUnit}${roundTenthInt}`;

    return [
      // ACTE I — LA CARTE (3 coups de pelle parmi 16 bouées)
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
      // ACTE II — LE CADENAS DU COFFRE (3 essais)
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
