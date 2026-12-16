/**
 * ============================================================================
 * ÎLE 18 — INITIATION AUX PROBABILITÉS
 * Programme 6ème (Cycle 3, 2025-2026) — Cours Yvan Monka (Maths & Tiques) &
 * Cahier Sésamath 6e. Standard V3 : Pioche stratifiée, Fiche Méthode,
 * Coups de pouce progressifs (2 niveaux), Ponton 4 (Choisir / Écrire / Réaliser)
 * et Énigme du Pirate en 2 actes (Crique des Falaises -> Cadenas 4 chiffres).
 * ============================================================================
 */
window.ISLANDS_DATA[18] = {
  voyageTitle: "La Taverne des Dés et la Roue de la Fortune",
  pirateTitle: "L'Urne du Corsaire : Acte I, repère sur la carte l'urne où la probabilité de tirer une perle d'or est la plus grande (3 coups de pelle) ; Acte II, compose le code à 4 chiffres (3 essais).",

  methodSheet: `
    <div style="line-height:1.7;">
      <h4 style="color:#0E7490; margin:0 0 8px;">1. Expérience aléatoire et échelle des probabilités</h4>
      <p style="margin:0 0 10px;">Une <strong>expérience aléatoire</strong> est une expérience dont on connaît toutes les issues possibles, sans pouvoir prévoir avec certitude laquelle va se réaliser.<br>
      Une <strong>probabilité</strong> est toujours un nombre compris <strong>entre 0 et 1</strong> (ou entre 0 % et 100 %) :<br>
      • <strong>p = 0</strong> : événement <strong>impossible</strong> (ex : obtenir 7 avec un dé à 6 faces).<br>
      • <strong>p = 1</strong> : événement <strong>certain</strong> (ex : obtenir un nombre inférieur à 10 avec un dé à 6 faces).<br>
      • <strong>p = 1/2 = 0,5</strong> : une chance sur deux (ex : Pile ou Face).</p>

      <h4 style="color:#0E7490; margin:14px 0 8px;">2. Calculer une probabilité en situation d'équiprobabilité</h4>
      <p style="margin:0;">Lorsque toutes les issues ont la <strong>même chance</strong> de se réaliser :<br>
      <span class="math-inline"><strong>Probabilité = (Nombre d'issues favorables) / (Nombre total d'issues)</strong></span>.<br>
      <em>Exemple :</em> Dans un sac de 10 billes dont 3 rouges, la probabilité de tirer une bille rouge est <span class="math-inline"><strong>3/10 = 0,3 = 30 %</strong></span>.</p>
    </div>
  `,

  _gen: {
    vocabulaireImpossibleCertain() {
      const bank = [
        { ev: 'Obtenir le nombre 8 en lançant un dé cubique classique numéroté de 1 à 6.', ans: 'IMP' },
        { ev: 'Obtenir un nombre compris entre 1 et 6 en lançant un dé cubique classique.', ans: 'CERT' },
        { ev: 'Tirer une boule noire dans un sac qui ne contient que des boules blanches.', ans: 'IMP' },
        { ev: 'Tirer une carte rouge ou noire dans un jeu classique de 32 cartes.', ans: 'CERT' },
        { ev: 'Obtenir un nombre pair en lançant un dé cubique numéroté de 1 à 6.', ans: 'POS' }
      ];
      const it = MathFmt.pick(bank);
      return {
        id: `I18_VOC_${it.ans}_${it.ev.slice(0, 12)}`,
        skillId: 'I18_P1_VOC',
        skillLabel: 'Qualifier un événement (impossible, possible, certain)',
        inputType: 'choice',
        prompt: `Comment qualifie-t-on cet événement ?<br>« ${it.ev} »`,
        choices: [
          { label: 'Événement impossible (probabilité = 0)', value: 'IMP' },
          { label: 'Événement possible mais non certain (0 < p < 1)', value: 'POS' },
          { label: 'Événement certain (probabilité = 1)', value: 'CERT' }
        ],
        answer: it.ans,
        hints: [
          'Demande-toi si cet événement ne peut jamais arriver (0), arrive à tous les coups (1), ou seulement parfois.'
        ],
        explanation: it.ans === 'IMP'
          ? `Cet événement ne peut jamais se produire : il est <strong>impossible</strong> (p = 0).`
          : (it.ans === 'CERT'
            ? `Cet événement se réalise à chaque coup : il est <strong>certain</strong> (p = 1).`
            : `Cet événement peut se réaliser ou non : il est <strong>possible</strong> (ici p = 3/6 = 1/2).`)
      };
    },

    probaUrneFraction() {
      const rouge = MathFmt.randInt(2, 5);
      const bleu = MathFmt.randInt(3, 6);
      const tot = rouge + bleu;
      return {
        id: `I18_URNE_${rouge}_${bleu}`,
        skillId: 'I18_P1_URNE',
        skillLabel: 'Calculer une probabilité simple dans une urne',
        inputType: 'fraction',
        prompt: `Un sac opaque contient <strong>${rouge} jetons rouges</strong> et <strong>${bleu} jetons bleus</strong> indiscernables au toucher. On tire un jeton au hasard. Quelle est la probabilité (en fraction) de tirer un jeton <strong>rouge</strong> ?`,
        answer: `${rouge}/${tot}`,
        hints: [
          `Calcule d'abord le nombre total de jetons dans le sac : ${rouge} + ${bleu} = ${tot}.`,
          `Probabilité = (nombre de rouges) / (nombre total) = ${rouge}/${tot}.`
        ],
        diagnose(userRaw) {
          if (String(userRaw).trim() === `${rouge}/${bleu}`) return `Attention au dénominateur ! Il faut diviser par le TOTAL des jetons (${tot}), pas seulement par le nombre de jetons bleus (${bleu}).`;
          return null;
        },
        explanation: `Il y a <span class="math-inline">${rouge} + ${bleu} = ${tot}</span> jetons au total, dont ${rouge} rouges → <span class="math-inline">p = <strong>${rouge}/${tot}</strong></span>.`
      };
    },

    probaDeClassique() {
      const bank = [
        { q: 'obtenir le nombre 6', ans: ['1/6'], exp: '1 face favorable sur 6 → 1/6.' },
        { q: 'obtenir un nombre pair (2, 4 ou 6)', ans: ['3/6', '1/2'], exp: '3 faces favorables (2, 4, 6) sur 6 → 3/6 = 1/2.' },
        { q: 'obtenir un nombre strictement supérieur à 4 (5 ou 6)', ans: ['2/6', '1/3'], exp: '2 faces favorables (5, 6) sur 6 → 2/6 = 1/3.' },
        { q: 'obtenir un nombre inférieur ou égal à 4 (1, 2, 3 ou 4)', ans: ['4/6', '2/3'], exp: '4 faces favorables sur 6 → 4/6 = 2/3.' }
      ];
      const it = MathFmt.pick(bank);
      return {
        id: `I18_DE_${it.ans[0]}`,
        skillId: 'I18_P1_DE',
        skillLabel: 'Probabilité sur un dé équilibré à 6 faces',
        inputType: 'fraction',
        prompt: `On lance un dé équilibré à 6 faces (numérotées de 1 à 6). Quelle est la probabilité d'<strong>${it.q}</strong> ?`,
        answer: it.ans,
        hints: [
          'Compte combien de faces du dé vérifient la condition demandée.',
          'Divise ce nombre par 6 (nombre total de faces).'
        ],
        explanation: it.exp
      };
    },

    probaImpossibleOuCertainVal() {
      const isZero = MathFmt.pick([true, false]);
      return {
        id: `I18_VAL_${isZero ? 0 : 1}`,
        skillId: 'I18_P1_BORNES',
        skillLabel: 'Connaître les valeurs 0 et 1 sur l’échelle des probabilités',
        inputType: 'number',
        prompt: isZero
          ? `Dans un coffre contenant uniquement des pièces d'or, quelle est la probabilité (en nombre) de tirer une pièce d'<strong>argent</strong> ?`
          : `Dans un coffre contenant uniquement des pièces d'or, quelle est la probabilité (en nombre) de tirer une pièce d'<strong>or</strong> ?`,
        answer: isZero ? '0' : '1',
        hints: [
          isZero ? 'Cet événement est impossible : quelle est sa probabilité ?' : 'Cet événement est certain : quelle est sa probabilité ?'
        ],
        explanation: isZero
          ? `Événement impossible → probabilité égale à <strong>0</strong>.`
          : `Événement certain → probabilité égale à <strong>1</strong>.`
      };
    },

    comparerChances() {
      return {
        id: 'I18_COMP_SAC',
        skillId: 'I18_P1_COMP',
        skillLabel: 'Comparer des probabilités',
        inputType: 'choice',
        prompt: `Le Sac A contient <strong>3 boules vertes et 2 rouges</strong>. Le Sac B contient <strong>3 boules vertes et 7 rouges</strong>. Dans quel sac a-t-on le <strong>plus de chances</strong> de tirer une boule verte ?`,
        choices: [
          { label: 'Dans le Sac A', value: 'A' },
          { label: 'Dans le Sac B', value: 'B' },
          { label: 'Autant de chances dans les deux sacs (3 vertes partout)', value: 'EGAL' }
        ],
        answer: 'A',
        hints: [
          'Compare les fractions : 3/5 dans le Sac A et 3/10 dans le Sac B.',
          'Il y a moins de boules au total dans le Sac A pour le même nombre de boules vertes !'
        ],
        explanation: `Sac A : <span class="math-inline">3/5 = 6/10</span> (60 %) contre <span class="math-inline">3/10</span> (30 %) dans le Sac B. On a deux fois plus de chances dans le <strong>Sac A</strong> !`
      };
    },

    probaDecimale() {
      const fav = MathFmt.pick([1, 2, 3, 4, 6, 7, 9]);
      return {
        id: `I18_DEC_${fav}`,
        skillId: 'I18_P1_DEC',
        skillLabel: 'Exprimer une probabilité en nombre décimal',
        inputType: 'number',
        prompt: `Une roue équilibrée est partagée en <strong>10 secteurs égaux</strong> dont <strong>${fav} secteurs gagnants</strong>. Donne la probabilité de gagner sous forme de <strong>nombre décimal</strong> :`,
        answer: `0,${fav}`,
        hints: [
          `En fraction, la probabilité est ${fav}/10.`,
          `Comment s'écrit ${fav} dixièmes en nombre décimal ?`
        ],
        explanation: `<span class="math-inline">${fav}/10 = <strong>0,${fav}</strong></span>.`
      };
    },

    // --- PONTON 2 ---
    evenementContraire() {
      const pPct = MathFmt.pick([15, 25, 30, 35, 40, 65, 72]);
      const ans = 100 - pPct;
      return {
        id: `I18_P2_CONT_${pPct}`,
        skillId: 'I18_P2_CONTRAIRE',
        skillLabel: 'Probabilité de l’événement contraire',
        inputType: 'number',
        unitSuffix: '%',
        prompt: `La probabilité qu'il pleuve demain sur l'archipel est de <strong>${pPct} %</strong>. Quelle est la probabilité qu'il <strong>ne pleuve pas</strong> ?`,
        answer: String(ans),
        hints: [
          'La somme des probabilités d’un événement et de son contraire vaut toujours 100 % (ou 1).',
          `Calcule 100 − ${pPct}.`
        ],
        explanation: `<span class="math-inline">100 % − ${pPct} % = <strong>${ans} %</strong></span>.`
      };
    },

    probaRoueSecteurs() {
      // Roue de 8 secteurs égaux : 3 bleus, 4 verts, 1 jaune
      return {
        id: 'I18_P2_ROUE8',
        skillId: 'I18_P2_ROUE',
        skillLabel: 'Probabilité sur une roue à secteurs égaux',
        inputType: 'fraction',
        prompt: `Une roue équilibrée comporte <strong>8 secteurs égaux</strong> : 3 bleus, 4 verts et 1 doré. Quelle est la probabilité de <strong>ne PAS tomber sur le vert</strong> ?`,
        answer: ['4/8', '1/2'],
        hints: [
          'Les secteurs qui ne sont pas verts sont les 3 bleus et le 1 doré.',
          'Compte 3 + 1 = 4 secteurs favorables sur 8 au total.'
        ],
        explanation: `Il y a <span class="math-inline">3 + 1 = 4</span> secteurs non verts sur 8 → <span class="math-inline"><strong>4/8</strong> = <strong>1/2</strong></span>.`
      };
    },

    hasardSansMemoire() {
      return {
        id: 'I18_P2_MEMOIRE',
        skillId: 'I18_P2_INDEP',
        skillLabel: 'Comprendre que le hasard n’a pas de mémoire',
        inputType: 'choice',
        prompt: `On lance une pièce de monnaie équilibrée 4 fois de suite et on obtient <strong>4 fois « Pile »</strong>. Au 5e lancer, quelle est la probabilité d'obtenir « Face » ?`,
        choices: [
          { label: 'Toujours 1/2 (0,5) : la pièce n’a pas de mémoire', value: 'HALF' },
          { label: 'Beaucoup plus grande que 1/2 car « Face » doit rattraper son retard', value: 'MORE' },
          { label: 'Beaucoup plus petite que 1/2 car la pièce préfère « Pile »', value: 'LESS' }
        ],
        answer: 'HALF',
        hints: [
          'La pièce de monnaie se souvient-elle des lancers précédents ?',
          'Comme la pièce est équilibrée, chaque lancer est indépendant : 1 chance sur 2.'
        ],
        explanation: `Le hasard n'a <strong>pas de mémoire</strong> : à chaque lancer d'une pièce équilibrée, la probabilité d'obtenir Face reste exactement <strong>1/2</strong>.`
      };
    },

    probaPourcentageUrne() {
      const bank = [
        { fav: 3, tot: 20, ans: 15 },
        { fav: 6, tot: 25, ans: 24 },
        { fav: 7, tot: 20, ans: 35 },
        { fav: 9, tot: 50, ans: 18 },
        { fav: 1, tot: 4, ans: 25 }
      ];
      const it = MathFmt.pick(bank);
      return {
        id: `I18_P2_PCT_${it.fav}_${it.tot}`,
        skillId: 'I18_P2_PCT',
        skillLabel: 'Exprimer une probabilité en pourcentage',
        inputType: 'number',
        unitSuffix: '%',
        prompt: `Une loterie maritime comporte <span class="math-inline">${it.tot}</span> tickets dont <span class="math-inline">${it.fav}</span> sont gagnants. Quelle est la probabilité de gagner exprimée en <strong>pourcentage</strong> ?`,
        answer: String(it.ans),
        hints: [
          `Écris la fraction ${it.fav}/${it.tot} puis ramène-la sur 100.`,
          `Multiplie numérateur et dénominateur par ${100 / it.tot}.`
        ],
        explanation: `<span class="math-inline">${it.fav}/${it.tot} = ${it.ans}/100 = <strong>${it.ans} %</strong></span>.`
      };
    },

    probaImpossibleBornePiege() {
      return {
        id: 'I18_P2_BORNE_PIEGE',
        skillId: 'I18_P2_BORNE',
        skillLabel: 'Vérifier qu’une probabilité est comprise entre 0 et 1',
        inputType: 'choice',
        prompt: `Un élève calcule une probabilité et trouve <strong>1,25</strong>. Que peux-tu affirmer immédiatement ?`,
        choices: [
          { label: 'Son calcul est forcément faux car une probabilité est toujours entre 0 et 1', value: 'FAUX' },
          { label: 'C’est un événement très probable (plus que certain)', value: 'VRAI' },
          { label: 'Cela signifie 1,25 % de chances', value: 'PCT' }
        ],
        answer: 'FAUX',
        hints: [
          'Quelle est la valeur maximale possible d’une probabilité ?',
          'Une probabilité ne peut jamais dépasser 1 (soit 100 %).'
        ],
        explanation: `Une probabilité est <strong>toujours comprise entre 0 et 1</strong> : trouver 1,25 est impossible, il y a donc une erreur de calcul.`
      };
    },

    probaMotLettres() {
      const bank = [
        { mot: 'PIRATE', lettre: 'une voyelle (I, A, E)', fav: 3, tot: 6, ans: ['3/6', '1/2'] },
        { mot: 'BATEAU', lettre: 'la lettre A', fav: 2, tot: 6, ans: ['2/6', '1/3'] },
        { mot: 'MARIN', lettre: 'une consonne (M, R, N)', fav: 3, tot: 5, ans: ['3/5'] },
        { mot: 'OCEAN', lettre: 'une voyelle (O, E, A)', fav: 3, tot: 5, ans: ['3/5'] }
      ];
      const it = MathFmt.pick(bank);
      return {
        id: `I18_P2_MOT_${it.mot}`,
        skillId: 'I18_P2_MOT',
        skillLabel: 'Probabilité sur un tirage de lettres',
        inputType: 'fraction',
        prompt: `On découpe les lettres du mot <strong>${it.mot}</strong> et on les place dans un chapeau. On tire une lettre au hasard. Quelle est la probabilité de tirer <strong>${it.lettre}</strong> ?`,
        answer: it.ans,
        hints: [
          `Compte le nombre total de lettres dans « ${it.mot} » (${it.tot}).`,
          `Compte combien de lettres conviennent (${it.fav}).`
        ],
        explanation: `Il y a ${it.fav} lettre(s) favorable(s) sur ${it.tot} au total → <span class="math-inline"><strong>${it.ans[0]}</strong></span>.`
      };
    }
  },

  generateStage1() {
    const g = this._gen;
    return [g.vocabulaireImpossibleCertain, g.probaUrneFraction, g.probaDeClassique, g.probaImpossibleOuCertainVal, g.comparerChances, g.probaDecimale];
  },

  generateStage2() {
    const g = this._gen;
    return [g.evenementContraire, g.probaRoueSecteurs, g.hasardSansMemoire, g.probaPourcentageUrne, g.probaImpossibleBornePiege, g.probaMotLettres];
  },

  generateSpiralPool(n = 6) {
    const g = this._gen;
    return App.buildStratifiedDeck([g.vocabulaireImpossibleCertain, g.probaUrneFraction, g.probaDeClassique, g.evenementContraire, g.probaPourcentageUrne, g.probaMotLettres], n);
  },

  generateStage4() {
    const ctx = "Mission Taverne des Dés : Le jeu de la Roue de la Fortune comporte 20 secteurs égaux : 5 secteurs « Or », 7 secteurs « Argent », 6 secteurs « Cuivre » et 2 secteurs « Requin » (perdu).";
    return [
      {
        id: 'I18_V_1',
        skillId: 'I18_V_CHOISIR',
        skillLabel: 'Vérifier la condition d’équiprobabilité',
        storyContext: ctx,
        inputType: 'choice',
        prompt: `<strong>Palier 1 — Choisir :</strong> Pourquoi peut-on utiliser la formule <span class="math-inline">(secteurs favorables) / 20</span> sur cette roue ?`,
        choices: [
          { label: 'Parce que les 20 secteurs ont exactement la même taille (équiprobabilité)', value: 'OK' },
          { label: 'Parce que 20 est un nombre pair', value: 'PAIR' },
          { label: 'Parce qu’il y a 4 couleurs différentes', value: 'COL' },
          { label: 'Parce que le jeu est gratuit', value: 'GRAT' }
        ],
        answer: 'OK',
        hints: ['Pour que chaque secteur ait la même chance d’être tiré, que faut-il sur leurs tailles ?'],
        explanation: `La formule s'applique car les 20 secteurs sont <strong>égaux</strong> (situation d'équiprobabilité).`
      },
      {
        id: 'I18_V_2',
        skillId: 'I18_V_OR',
        skillLabel: 'Probabilité d’obtenir Or en pourcentage',
        storyContext: ctx,
        inputType: 'number',
        unitSuffix: '%',
        prompt: `<strong>Palier 2 — Réaliser :</strong> Quelle est la probabilité (en <strong>pourcentage</strong>) de tomber sur un secteur <strong>« Or »</strong> (5 secteurs sur 20) ?`,
        answer: '25',
        hints: [
          '5/20 = 1/4.',
          'À quel pourcentage correspond 1/4 ?'
        ],
        explanation: `<span class="math-inline">5/20 = 1/4 = <strong>25 %</strong></span>.`
      },
      {
        id: 'I18_V_3',
        skillId: 'I18_V_REQUIN',
        skillLabel: 'Probabilité de perdre (Requin) en décimal',
        storyContext: ctx,
        inputType: 'number',
        prompt: `<strong>Palier 3 — Réaliser :</strong> Quelle est la probabilité (en <strong>nombre décimal</strong>) de tomber sur un secteur <strong>« Requin »</strong> (2 secteurs sur 20) ?`,
        answer: '0,1',
        hints: [
          '2/20 = 1/10.',
          'Écris 1/10 en nombre décimal.'
        ],
        explanation: `<span class="math-inline">2/20 = 1/10 = <strong>0,1</strong></span> (soit 10 %).`
      },
      {
        id: 'I18_V_4',
        skillId: 'I18_V_ECRIRE',
        skillLabel: 'Écrire le calcul du nombre de secteurs gagnants',
        storyContext: ctx,
        inputType: 'expression',
        prompt: `<strong>Palier 4 — Écrire :</strong> Tous les secteurs sauf « Requin » font gagner un lot. Écris l'expression qui calcule le nombre de secteurs gagnants (soit à partir de 20 et 2, soit en additionnant Or, Argent, Cuivre, sans le signe =).`,
        answer: '20-2',
        hints: ['20 − 2 ou 5 + 7 + 6.'],
        explanation: `<span class="math-inline"><strong>20 − 2</strong></span> (ou <span class="math-inline">5 + 7 + 6</span>) = 18 secteurs gagnants.`
      },
      {
        id: 'I18_V_5',
        skillId: 'I18_V_CONC',
        skillLabel: 'Probabilité de gagner un lot en pourcentage',
        storyContext: ctx,
        inputType: 'number',
        unitSuffix: '%',
        prompt: `<strong>Palier 5 — Conclure :</strong> Quelle est la probabilité (en <strong>pourcentage</strong>) de <strong>gagner un lot</strong> (ne pas tomber sur Requin) ?`,
        answer: '90',
        hints: [
          'C’est l’événement contraire de « Requin » (10 %).',
          '100 % − 10 % = ?'
        ],
        explanation: `<span class="math-inline">18/20 = 90/100 = <strong>90 %</strong></span> (ou <span class="math-inline">100 % − 10 % = 90 %</span>).`
      }
    ];
  },

  generateStage5() {
    // 5 urnes : quelle urne donne la plus grande probabilité de tirer une perle d'or ?
    // U1 : 2 or / 5 tot (40%) | U2 : 3 or / 10 tot (30%) | U3 : 5 or / 8 tot (62,5% - BON) | U4 : 4 or / 10 tot (40%) | U5 : 1 or / 2 tot (50%)
    const targets = [
      { id: 'U1', label: '2 Or / 5',  x: 110, y: 88 },
      { id: 'U2', label: '3 Or / 10', x: 295, y: 82 },
      { id: 'U3', label: '5 Or / 8',  x: 480, y: 92 }, // 62,5% (BON)
      { id: 'U4', label: '4 Or / 10', x: 190, y: 230 },
      { id: 'U5', label: '1 Or / 2',  x: 410, y: 228 }
    ];
    const act1 = {
      id: 'I18_PIRATE_ACT1',
      skillId: 'I18_PIRATE_MAP',
      skillLabel: 'Énigme du Pirate — Comparaison de probabilités',
      storyContext: "🏴‍☠️ Acte I : Cinq coffrets contiennent des perles (le nombre indiqué est « Perles d'Or / Total de perles »). Choisis celui où la probabilité de tirer une perle d'Or est la PLUS GRANDE !",
      inputType: 'interactive',
      prompt: `Compare les 5 proportions et clique sur l'urne qui offre la <strong>plus forte probabilité</strong> de tirer de l'Or :`,
      svgHtml: SVGTools.treasureMap({ theme: 2, targets }),
      answer: 'U3',
      explanation: `2/5 = 40 % · 3/10 = 30 % · <strong>5/8 = 62,5 %</strong> (plus de la moitié !) · 4/10 = 40 % · 1/2 = 50 %. Seule <strong>5 Or / 8</strong> dépasse la moitié !`
    };

    const code = '0165';
    const act2 = {
      id: `I18_PIRATE_ACT2_${code}`,
      skillId: 'I18_PIRATE_CODE',
      skillLabel: 'Énigme du Pirate — Cadenas Probabilités',
      storyContext: "🔐 Acte II : Le cadenas de la Crique demande 4 propriétés clés des probabilités !",
      inputType: 'number',
      padlock: true,
      prompt: `Trouve les <strong>4 chiffres</strong> du cadenas :
        <ul style="margin:8px 0 0; padding-left:20px; line-height:1.7;">
          <li><strong>Chiffre 1 :</strong> La probabilité d'un événement <strong>impossible</strong>.</li>
          <li><strong>Chiffre 2 :</strong> La probabilité d'un événement <strong>certain</strong>.</li>
          <li><strong>Chiffre 3 :</strong> Le nombre d'issues possibles lorsqu'on lance un dé cubique classique.</li>
          <li><strong>Chiffre 4 :</strong> Le chiffre des dixièmes de la probabilité d'obtenir « Pile » avec une pièce équilibrée (<span class="math-inline">0,?</span>).</li>
        </ul>`,
      answer: code,
      explanation: `Impossible = <strong>0</strong> · Certain = <strong>1</strong> · Dé = <strong>6</strong> · Pile = 0,<strong>5</strong> → Code : <strong>0165</strong>.`
    };
    return [act1, act2];
  }
};
