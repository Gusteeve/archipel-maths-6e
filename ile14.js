/**
 * ============================================================================
 * ÎLE 14 — LES FRACTIONS (2/2) : OPÉRATIONS
 * Programme 6ème (Cycle 3, 2025-2026) — Cours Yvan Monka (Maths & Tiques) &
 * Cahier Sésamath 6e. Standard V3 : Pioche stratifiée, Fiche Méthode,
 * Coups de pouce progressifs (2 niveaux), Ponton 4 (Choisir / Écrire / Réaliser)
 * et Énigme du Pirate en 2 actes (Crique des Falaises -> Cadenas 4 chiffres).
 * ============================================================================
 */
window.ISLANDS_DATA[14] = {
  voyageTitle: "Le Partage du Butin et les Rations de l'Équipage",
  pirateTitle: "Le Coffre Fractionné : Acte I, localise sur la carte la bouée dont la fraction est égale à 3/4 (3 coups de pelle) ; Acte II, compose le code à 4 chiffres (3 essais).",

  methodSheet: `
    <div style="line-height:1.7;">
      <h4 style="color:#0E7490; margin:0 0 8px;">1. Fractions égales et simplification</h4>
      <p style="margin:0 0 10px;">Un quotient ne change pas lorsqu'on <strong>multiplie ou divise le numérateur et le dénominateur par un même nombre non nul</strong>.<br>
      <em>Exemple :</em> <span class="math-inline">3/4 = (3×3)/(4×3) = 9/12</span> · <span class="math-inline">15/20 = (15÷5)/(20÷5) = 3/4</span>.</p>

      <h4 style="color:#0E7490; margin:14px 0 8px;">2. Additionner ou soustraire des fractions (même dénominateur)</h4>
      <p style="margin:0 0 10px;">On additionne (ou soustrait) les <strong>numérateurs</strong> et on <strong>garde le même dénominateur</strong>.<br>
      ⚠️ On n'additionne <strong>JAMAIS</strong> les dénominateurs !<br>
      <em>Exemple :</em> <span class="math-inline">3/7 + 2/7 = 5/7</span> (et non 5/14).</p>

      <h4 style="color:#0E7490; margin:14px 0 8px;">3. Prendre une fraction d'une quantité</h4>
      <p style="margin:0;">Prendre <span class="math-inline">a/b</span> d'une quantité <span class="math-inline">Q</span>, c'est calculer <span class="math-inline"><strong>(Q ÷ b) × a</strong></span> (ou <span class="math-inline">(Q × a) ÷ b</span>).<br>
      <em>Exemple :</em> Les <span class="math-inline">3/5</span> de <span class="math-inline">40 €</span> : un cinquième vaut <span class="math-inline">40 ÷ 5 = 8 €</span>, donc trois cinquièmes valent <span class="math-inline">3 × 8 = <strong>24 €</strong></span>.</p>
    </div>
  `,

  _gen: {
    fractionEgaleTrou() {
      const bank = [
        [2, 3, 4], [3, 4, 3], [2, 5, 4], [3, 5, 3], [4, 7, 2], [5, 6, 3], [3, 8, 2]
      ];
      const [a, b, k] = MathFmt.pick(bank);
      return {
        id: `I14_EQ_${a}_${b}_${k}`,
        skillId: 'I14_P1_EGAL',
        skillLabel: 'Compléter une égalité de fractions',
        inputType: 'number',
        prompt: `Complète le numérateur manquant pour que les fractions soient égales :<br><span class="math-inline">${a}/${b} = <strong>?</strong>/${b * k}</span>`,
        answer: String(a * k),
        hints: [
          `Par combien a-t-on multiplié le dénominateur ${b} pour obtenir ${b * k} ?`,
          `On a multiplié par ${k}, donc multiplie aussi ${a} par ${k}.`
        ],
        explanation: `<span class="math-inline">${b} × ${k} = ${b * k}</span>, donc <span class="math-inline">${a} × ${k} = <strong>${a * k}</strong></span>.`
      };
    },

    additionMemeDenom() {
      const d = MathFmt.pick([5, 7, 8, 9, 10, 11, 12]);
      const a = MathFmt.randInt(1, Math.floor(d / 2));
      const b = MathFmt.randInt(1, d - a - 1);
      const ans = `${a + b}/${d}`;
      return {
        id: `I14_ADD_${a}_${b}_${d}`,
        skillId: 'I14_P1_ADD',
        skillLabel: 'Additionner deux fractions de même dénominateur',
        inputType: 'fraction',
        prompt: `Calcule : <span class="math-inline">${a}/${d} + ${b}/${d}</span>`,
        answer: ans,
        hints: [
          'Les deux fractions ont le même dénominateur : garde-le !',
          `Additionne seulement les numérateurs : ${a} + ${b}.`
        ],
        diagnose(userRaw) {
          if (String(userRaw).trim() === `${a + b}/${2 * d}`) return `Attention ! On n'additionne JAMAIS les dénominateurs : le dénominateur reste ${d}, pas ${2 * d}.`;
          return null;
        },
        explanation: `<span class="math-inline">${a}/${d} + ${b}/${d} = (${a}+${b})/${d} = <strong>${ans}</strong></span>.`
      };
    },

    soustractionMemeDenom() {
      const d = MathFmt.pick([6, 7, 8, 9, 10, 12]);
      const a = MathFmt.randInt(4, d - 1);
      const b = MathFmt.randInt(1, a - 1);
      const ans = `${a - b}/${d}`;
      return {
        id: `I14_SUB_${a}_${b}_${d}`,
        skillId: 'I14_P1_SUB',
        skillLabel: 'Soustraire deux fractions de même dénominateur',
        inputType: 'fraction',
        prompt: `Calcule : <span class="math-inline">${a}/${d} − ${b}/${d}</span>`,
        answer: ans,
        hints: [
          `Garde le dénominateur commun ${d}.`,
          `Soustrais les numérateurs : ${a} − ${b}.`
        ],
        explanation: `<span class="math-inline">${a}/${d} − ${b}/${d} = (${a}−${b})/${d} = <strong>${ans}</strong></span>.`
      };
    },

    fractionQuantiteSimple() {
      const bank = [
        { num: 1, den: 4, q: 24, u: '€' },
        { num: 1, den: 3, q: 27, u: 'L' },
        { num: 1, den: 5, q: 35, u: 'kg' },
        { num: 2, den: 3, q: 18, u: '€' },
        { num: 3, den: 4, q: 20, u: 'km' },
        { num: 2, den: 5, q: 30, u: 'min' }
      ];
      const it = MathFmt.pick(bank);
      const ans = (it.q / it.den) * it.num;
      return {
        id: `I14_Q1_${it.num}_${it.den}_${it.q}`,
        skillId: 'I14_P1_QUANT',
        skillLabel: 'Prendre une fraction simple d’une quantité',
        inputType: 'number',
        unitSuffix: it.u,
        prompt: `Combien font les <span class="math-inline">${it.num}/${it.den}</span> de <span class="math-inline">${it.q} ${it.u}</span> ?`,
        answer: String(ans),
        hints: [
          `Partage d'abord ${it.q} en ${it.den} parts égales : ${it.q} ÷ ${it.den} = ${it.q / it.den}.`,
          `Multiplie ensuite par ${it.num}.`
        ],
        explanation: `<span class="math-inline">(${it.q} ÷ ${it.den}) × ${it.num} = ${it.q / it.den} × ${it.num} = <strong>${ans} ${it.u}</strong></span>.`
      };
    },

    simplifierFraction() {
      const bank = [
        ['6/8', '3/4', 2], ['10/15', '2/3', 5], ['12/16', '3/4', 4],
        ['14/21', '2/3', 7], ['9/12', '3/4', 3], ['8/20', '2/5', 4]
      ];
      const [raw, simp, div] = MathFmt.pick(bank);
      return {
        id: `I14_SIMP_${raw}`,
        skillId: 'I14_P1_SIMP',
        skillLabel: 'Simplifier une fraction',
        inputType: 'fraction',
        prompt: `Simplifie la fraction <span class="math-inline">${raw}</span> le plus possible (forme irréductible) :`,
        answer: simp,
        hints: [
          `Cherche un diviseur commun au numérateur et au dénominateur.`,
          `Divise le haut et le bas par ${div}.`
        ],
        explanation: `En divisant le numérateur et le dénominateur par ${div}, on obtient <span class="math-inline"><strong>${simp}</strong></span>.`
      };
    },

    entierPlusFraction() {
      const n = MathFmt.pick([1, 2, 3]);
      const d = MathFmt.pick([3, 4, 5, 6]);
      const a = MathFmt.randInt(1, d - 1);
      const ans = `${n * d + a}/${d}`;
      return {
        id: `I14_ENT_${n}_${a}_${d}`,
        skillId: 'I14_P1_ENTIER',
        skillLabel: 'Écrire entier + fraction sous forme d’une seule fraction',
        inputType: 'fraction',
        prompt: `Écris <span class="math-inline">${n} + ${a}/${d}</span> sous la forme d'une <strong>seule fraction</strong> :`,
        answer: ans,
        hints: [
          `Transforme l'entier ${n} en fraction sur ${d} : ${n} = ${n * d}/${d}.`,
          `Additionne ensuite ${n * d}/${d} + ${a}/${d}.`
        ],
        explanation: `<span class="math-inline">${n} = ${n * d}/${d}</span>, donc <span class="math-inline">${n} + ${a}/${d} = (${n * d} + ${a})/${d} = <strong>${ans}</strong></span>.`
      };
    },

    // --- PONTON 2 ---
    fractionQuantiteProbleme() {
      const bank = [
        { num: 3, den: 5, tot: 45, obj: 'pièces d’or', unit: 'pièces' },
        { num: 4, den: 7, tot: 56, obj: 'litres d’eau', unit: 'L' },
        { num: 5, den: 8, tot: 64, obj: 'kg de vivres', unit: 'kg' },
        { num: 3, den: 4, tot: 60, obj: 'minutes de quart', unit: 'min' },
        { num: 5, den: 6, tot: 42, obj: 'mètres de cordage', unit: 'm' }
      ];
      const it = MathFmt.pick(bank);
      const ans = (it.tot / it.den) * it.num;
      return {
        id: `I14_P2_Q_${it.num}_${it.den}_${it.tot}`,
        skillId: 'I14_P2_QUANT_PB',
        skillLabel: 'Calculer une fraction d’une grandeur dans un problème',
        inputType: 'number',
        unitSuffix: it.unit,
        prompt: `Le capitaine utilise les <span class="math-inline">${it.num}/${it.den}</span> d'une réserve de <span class="math-inline">${it.tot} ${it.obj}</span>. Quelle quantité a-t-il utilisée ?`,
        answer: String(ans),
        hints: [
          `Calcule d'abord 1/${it.den} de ${it.tot} : ${it.tot} ÷ ${it.den} = ${it.tot / it.den}.`,
          `Multiplie ensuite par ${it.num}.`
        ],
        explanation: `<span class="math-inline">(${it.tot} ÷ ${it.den}) × ${it.num} = ${it.tot / it.den} × ${it.num} = <strong>${ans} ${it.unit}</strong></span>.`
      };
    },

    resteFractionnaire() {
      const bank = [
        { num: 2, den: 5, tot: 35, u: 'L' },
        { num: 3, den: 8, tot: 48, u: '€' },
        { num: 3, den: 7, tot: 42, u: 'kg' },
        { num: 1, den: 4, tot: 60, u: 'km' }
      ];
      const it = MathFmt.pick(bank);
      const used = (it.tot / it.den) * it.num;
      const rest = it.tot - used;
      return {
        id: `I14_P2_REST_${it.num}_${it.den}_${it.tot}`,
        skillId: 'I14_P2_RESTE',
        skillLabel: 'Calculer le reste après une fraction consommée',
        inputType: 'number',
        unitSuffix: it.u,
        prompt: `Un tonneau contient <span class="math-inline">${it.tot} ${it.u}</span>. L'équipage consomme les <span class="math-inline">${it.num}/${it.den}</span> du tonneau. Combien <strong>reste-t-il</strong> ?`,
        answer: String(rest),
        hints: [
          `Calcule d'abord la quantité consommée (${it.num}/${it.den} de ${it.tot}), puis soustrais-la de ${it.tot}.`,
          `Ou bien remarque qu'il reste ${it.den - it.num}/${it.den} du tonneau !`
        ],
        diagnose(userRaw) {
          const v = parseFloat(String(userRaw).replace(',', '.'));
          if (v === used) return `Tu as calculé la quantité CONSOMMÉE (${used} ${it.u}), mais on te demande ce qu'il RESTE (${it.tot} − ${used}) !`;
          return null;
        },
        explanation: `Consommé : <span class="math-inline">(${it.tot} ÷ ${it.den}) × ${it.num} = ${used} ${it.u}</span>. Reste : <span class="math-inline">${it.tot} − ${used} = <strong>${rest} ${it.u}</strong></span>.`
      };
    },

    additionDenomMultiple() {
      const bank = [
        { a: 1, b: 2, c: 1, d: 4, ans: '3/4', mul: 2 },
        { a: 1, b: 3, c: 1, d: 6, ans: '3/6', alt: ['1/2'], mul: 2 },
        { a: 2, b: 5, c: 1, d: 10, ans: '5/10', alt: ['1/2'], mul: 2 },
        { a: 3, b: 4, c: 1, d: 8, ans: '7/8', mul: 2 },
        { a: 2, b: 3, c: 2, d: 9, ans: '8/9', mul: 3 }
      ];
      const it = MathFmt.pick(bank);
      const ansArr = it.alt ? [it.ans, ...it.alt] : it.ans;
      return {
        id: `I14_P2_ADDM_${it.a}_${it.b}_${it.c}_${it.d}`,
        skillId: 'I14_P2_ADD_MULT',
        skillLabel: 'Additionner deux fractions (dénominateur multiple)',
        inputType: 'fraction',
        prompt: `Calcule (en mettant d'abord au même dénominateur) :<br><span class="math-inline">${it.a}/${it.b} + ${it.c}/${it.d}</span>`,
        answer: ansArr,
        hints: [
          `Transforme ${it.a}/${it.b} en une fraction sur ${it.d} en multipliant haut et bas par ${it.mul}.`,
          `${it.a}/${it.b} = ${it.a * it.mul}/${it.d}. Additionne ensuite avec ${it.c}/${it.d}.`
        ],
        explanation: `<span class="math-inline">${it.a}/${it.b} = ${it.a * it.mul}/${it.d}</span>, donc <span class="math-inline">${it.a * it.mul}/${it.d} + ${it.c}/${it.d} = <strong>${it.ans}</strong></span>.`
      };
    },

    fractionDecimaleSomme() {
      const u = MathFmt.randInt(1, 5);
      const dix = MathFmt.randInt(1, 8);
      const cent = MathFmt.randInt(1, 9);
      const ans = `${u},${dix}${cent}`;
      return {
        id: `I14_P2_DEC_${u}_${dix}_${cent}`,
        skillId: 'I14_P2_FRAC_DEC',
        skillLabel: 'Passer d’une somme de fractions décimales au décimal',
        inputType: 'number',
        prompt: `Donne l'écriture décimale de : <span class="math-inline">${u} + ${dix}/10 + ${cent}/100</span>`,
        answer: ans,
        hints: [
          `${dix}/10 est le chiffre des dixièmes et ${cent}/100 celui des centièmes.`,
          `Assemble la partie entière (${u}) et les deux chiffres après la virgule.`
        ],
        explanation: `<span class="math-inline">${u} + ${dix}/10 + ${cent}/100 = <strong>${ans}</strong></span>.`
      };
    },

    comparerFractionsEgales() {
      const bank = [
        { target: '3/4', ok: '12/16', bad: ['9/16', '6/12', '15/18'] },
        { target: '2/5', ok: '8/20', bad: ['4/15', '6/10', '10/20'] },
        { target: '2/3', ok: '10/15', bad: ['8/15', '6/12', '12/15'] },
        { target: '4/5', ok: '16/20', bad: ['12/20', '8/15', '14/20'] }
      ];
      const it = MathFmt.pick(bank);
      const choices = MathFmt.shuffle([
        { label: it.ok, value: it.ok },
        ...it.bad.map(b => ({ label: b, value: b }))
      ]);
      return {
        id: `I14_P2_EQC_${it.target}`,
        skillId: 'I14_P2_EQ_CHOICE',
        skillLabel: 'Identifier une fraction égale',
        inputType: 'choice',
        prompt: `Parmi ces quatre fractions, laquelle est <strong>égale à ${it.target}</strong> ?`,
        choices,
        answer: it.ok,
        hints: [
          `Vérifie par quel même nombre il faut multiplier le numérateur et le dénominateur de ${it.target}.`,
          'Si le facteur multiplicateur n’est pas le même en haut et en bas, les fractions ne sont pas égales.'
        ],
        explanation: `Seule <span class="math-inline"><strong>${it.ok}</strong></span> est égale à <span class="math-inline">${it.target}</span> (on multiplie haut et bas par le même nombre).`
      };
    },

    complementAUn() {
      const d = MathFmt.pick([7, 8, 9, 10, 12, 15]);
      const a = MathFmt.randInt(2, d - 3);
      const ans = `${d - a}/${d}`;
      return {
        id: `I14_P2_COMP1_${a}_${d}`,
        skillId: 'I14_P2_COMP_UN',
        skillLabel: 'Compléter une fraction jusqu’à 1',
        inputType: 'fraction',
        prompt: `Un navire a déjà parcouru les <span class="math-inline">${a}/${d}</span> de son trajet. Quelle <strong>fraction du trajet</strong> lui reste-t-il à parcourir ?`,
        answer: ans,
        hints: [
          `Le trajet complet correspond à 1 = ${d}/${d}.`,
          `Calcule ${d}/${d} − ${a}/${d}.`
        ],
        explanation: `<span class="math-inline">1 − ${a}/${d} = ${d}/${d} − ${a}/${d} = <strong>${ans}</strong></span>.`
      };
    }
  },

  generateStage1() {
    const g = this._gen;
    return [g.fractionEgaleTrou, g.additionMemeDenom, g.soustractionMemeDenom, g.fractionQuantiteSimple, g.simplifierFraction, g.entierPlusFraction];
  },

  generateStage2() {
    const g = this._gen;
    return [g.fractionQuantiteProbleme, g.resteFractionnaire, g.additionDenomMultiple, g.fractionDecimaleSomme, g.comparerFractionsEgales, g.complementAUn];
  },

  generateSpiralPool(n = 6) {
    const g = this._gen;
    return App.buildStratifiedDeck([g.fractionEgaleTrou, g.additionMemeDenom, g.fractionQuantiteSimple, g.fractionQuantiteProbleme, g.resteFractionnaire, g.additionDenomMultiple], n);
  },

  generateStage4() {
    const ctx = "Mission Partage du Butin : Le coffre contient 120 doublons. Les 2/5 reviennent à l'entretien du navire, 1/4 à l'avitaillement, et le reste est partagé entre l'équipage.";
    return [
      {
        id: 'I14_V_1',
        skillId: 'I14_V_CHOISIR',
        skillLabel: 'Choisir le bon calcul de fraction d’une quantité',
        storyContext: ctx,
        inputType: 'choice',
        prompt: `<strong>Palier 1 — Choisir :</strong> Comment calculer les <span class="math-inline">2/5</span> des <span class="math-inline">120 doublons</span> consacrés à l'entretien ?`,
        choices: [
          { label: 'Diviser 120 par 5, puis multiplier par 2', value: 'OK' },
          { label: 'Diviser 120 par 2, puis multiplier par 5', value: 'INV' },
          { label: 'Ajouter 2 et 5 puis diviser 120 par 7', value: 'ADD' },
          { label: 'Soustraire 2/5 à 120', value: 'SUB' }
        ],
        answer: 'OK',
        hints: [
          'Le dénominateur (5) indique en combien de parts égales on partage 120.',
          'Le numérateur (2) indique combien de parts on prend.'
        ],
        explanation: `Pour prendre <span class="math-inline">2/5</span> de 120, on calcule <span class="math-inline">(120 ÷ 5) × 2</span>.`
      },
      {
        id: 'I14_V_2',
        skillId: 'I14_V_REAL1',
        skillLabel: 'Calculer les 2/5 de 120',
        storyContext: ctx,
        inputType: 'number',
        unitSuffix: 'doublons',
        prompt: `<strong>Palier 2 — Réaliser :</strong> Calcule le nombre de doublons consacrés à l'<strong>entretien</strong> (<span class="math-inline">2/5</span> de <span class="math-inline">120</span>).`,
        answer: '48',
        hints: [
          '120 ÷ 5 = 24.',
          '24 × 2 = ?'
        ],
        explanation: `<span class="math-inline">(120 ÷ 5) × 2 = 24 × 2 = <strong>48 doublons</strong></span>.`
      },
      {
        id: 'I14_V_3',
        skillId: 'I14_V_REAL2',
        skillLabel: 'Calculer le quart de 120',
        storyContext: ctx,
        inputType: 'number',
        unitSuffix: 'doublons',
        prompt: `<strong>Palier 3 — Réaliser :</strong> Calcule le nombre de doublons consacrés à l'<strong>avitaillement</strong> (<span class="math-inline">1/4</span> de <span class="math-inline">120</span>).`,
        answer: '30',
        hints: [
          'Prendre le quart (1/4), c’est diviser par 4.',
          '120 ÷ 4 = ?'
        ],
        explanation: `<span class="math-inline">120 ÷ 4 = <strong>30 doublons</strong></span>.`
      },
      {
        id: 'I14_V_4',
        skillId: 'I14_V_ECRIRE',
        skillLabel: 'Écrire l’expression du reste pour l’équipage',
        storyContext: ctx,
        inputType: 'expression',
        prompt: `<strong>Palier 4 — Écrire :</strong> Écris l'expression numérique qui donne le nombre de doublons restant pour l'équipage (à partir de 120, 48 et 30, sans le signe =).`,
        answer: '120-(48+30)',
        hints: [
          'Retranche les 48 doublons d’entretien et les 30 doublons d’avitaillement aux 120 doublons.',
          'Tu peux écrire 120 − (48 + 30) ou 120 − 48 − 30.'
        ],
        explanation: `<span class="math-inline"><strong>120 − (48 + 30)</strong></span> (ou <span class="math-inline">120 − 48 − 30</span>).`
      },
      {
        id: 'I14_V_5',
        skillId: 'I14_V_CONC',
        skillLabel: 'Conclure le partage final',
        storyContext: ctx,
        inputType: 'number',
        unitSuffix: 'doublons',
        prompt: `<strong>Palier 5 — Conclure :</strong> Les doublons restants (<span class="math-inline">42 doublons</span>) sont partagés équitablement entre les <strong>6 marins</strong>. Combien reçoit chaque marin ?`,
        answer: '7',
        hints: [
          'Vérifie d’abord : 120 − 48 − 30 = 42.',
          'Divise 42 par 6.'
        ],
        explanation: `<span class="math-inline">42 ÷ 6 = <strong>7 doublons</strong></span> par marin.`
      }
    ];
  },

  generateStage5() {
    const targets = [
      { id: 'B1', label: '14/20', x: 105, y: 88 },
      { id: 'B2', label: '15/20', x: 265, y: 82 }, // = 3/4 (BON)
      { id: 'B3', label: '16/20', x: 435, y: 92 },
      { id: 'B4', label: '9/16',  x: 155, y: 228 },
      { id: 'B5', label: '12/18', x: 325, y: 235 },
      { id: 'B6', label: '18/25', x: 485, y: 222 }
    ];
    const act1 = {
      id: 'I14_PIRATE_ACT1',
      skillId: 'I14_PIRATE_MAP',
      skillLabel: 'Énigme du Pirate — Fraction égale sur la carte',
      storyContext: "🏴‍☠️ Acte I : Six bouées portent des fractions dans la Crique des Falaises. Le trésor est sous la seule bouée dont la fraction est exactement égale à 3/4 !",
      inputType: 'interactive',
      prompt: `Repère et clique sur la bouée dont la fraction est <strong>égale à 3/4</strong> :`,
      svgHtml: SVGTools.treasureMap({ theme: 2, targets }),
      answer: 'B2',
      explanation: `<span class="math-inline">3/4 = (3×5)/(4×5) = <strong>15/20</strong></span> ! Les autres fractions ne valent pas 0,75.`
    };

    const c1 = 7; // 3/9 + 4/9 = 7/9 -> num = 7
    const c2 = MathFmt.pick([4, 6, 8]); // 1/5 de 5*c2
    const c3 = 3; // 12/16 = 3/4 -> num = 3
    const c4 = MathFmt.pick([5, 7, 9]); // 2/3 de (3/2)... faisons 1/3 de 3*c4
    const code = `${c1}${c2}${c3}${c4}`;
    const act2 = {
      id: `I14_PIRATE_ACT2_${code}`,
      skillId: 'I14_PIRATE_CODE',
      skillLabel: 'Énigme du Pirate — Cadenas Fractions',
      storyContext: "🔐 Acte II : Ouvre le cadenas à 4 chiffres grâce aux opérations sur les fractions !",
      inputType: 'number',
      padlock: true,
      prompt: `Trouve les <strong>4 chiffres</strong> du code :
        <ul style="margin:8px 0 0; padding-left:20px; line-height:1.7;">
          <li><strong>Chiffre 1 :</strong> Le numérateur de la somme <span class="math-inline">3/9 + 4/9</span>.</li>
          <li><strong>Chiffre 2 :</strong> Le cinquième (<span class="math-inline">1/5</span>) de <span class="math-inline">${5 * c2}</span>.</li>
          <li><strong>Chiffre 3 :</strong> Le numérateur de la fraction simplifiée au maximum de <span class="math-inline">12/16</span>.</li>
          <li><strong>Chiffre 4 :</strong> Le tiers (<span class="math-inline">1/3</span>) de <span class="math-inline">${3 * c4}</span>.</li>
        </ul>`,
      answer: code,
      explanation: `1er : 3+4 = <strong>7</strong> · 2e : ${5 * c2}÷5 = <strong>${c2}</strong> · 3e : 12/16 = <strong>3</strong>/4 · 4e : ${3 * c4}÷3 = <strong>${c4}</strong> → Code : <strong>${code}</strong>.`
    };
    return [act1, act2];
  }
};
