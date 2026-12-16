/**
 * ============================================================================
 * ÎLE 15 — POURCENTAGES
 * Programme 6ème (Cycle 3, 2025-2026) — Cours Yvan Monka (Maths & Tiques) &
 * Cahier Sésamath 6e. Standard V3 : Pioche stratifiée, Fiche Méthode,
 * Coups de pouce progressifs (2 niveaux), Ponton 4 (Choisir / Écrire / Réaliser)
 * et Énigme du Pirate en 2 actes (Atoll -> Cadenas 4 chiffres).
 * ============================================================================
 */
window.ISLANDS_DATA[15] = {
  voyageTitle: "Les Soldes au Comptoir des Épices",
  pirateTitle: "La Remise du Négociant : Acte I, repère sur la carte la caisse ayant la plus forte remise en euros (3 coups de pelle) ; Acte II, compose le code à 4 chiffres (3 essais).",

  methodSheet: `
    <div style="line-height:1.7;">
      <h4 style="color:#0E7490; margin:0 0 8px;">1. Sens d'un pourcentage</h4>
      <p style="margin:0 0 10px;">Un pourcentage est une <strong>fraction de dénominateur 100</strong> : <span class="math-inline">t % = t / 100</span>.<br>
      Dire que <strong>35 %</strong> des marins sont novices signifie que sur <strong>100 marins</strong>, il y a <strong>35 novices</strong>.</p>

      <h4 style="color:#0E7490; margin:14px 0 8px;">2. Pourcentages usuels à connaître par cœur</h4>
      <ul style="margin:0 0 10px; padding-left:20px;">
        <li><strong>50 %</strong> = la moitié (<span class="math-inline">÷ 2</span>)</li>
        <li><strong>25 %</strong> = le quart (<span class="math-inline">÷ 4</span>)</li>
        <li><strong>75 %</strong> = les trois quarts (<span class="math-inline">÷ 4 × 3</span>)</li>
        <li><strong>10 %</strong> = le dixième (<span class="math-inline">÷ 10</span>)</li>
        <li><strong>20 %</strong> = le cinquième (<span class="math-inline">÷ 5</span>, ou le double de 10 %)</li>
      </ul>

      <h4 style="color:#0E7490; margin:14px 0 8px;">3. Appliquer un pourcentage quelconque &amp; calculer un prix soldé</h4>
      <p style="margin:0;">• Calculer <span class="math-inline">t %</span> d'une quantité <span class="math-inline">Q</span> : <span class="math-inline"><strong>(t ÷ 100) × Q</strong></span> (ou <span class="math-inline">(Q × t) ÷ 100</span>).<br>
      • <strong>Réduction (solde) :</strong> on calcule d'abord le montant de la remise, puis on la <strong>soustrait</strong> au prix initial.<br>
      • <strong>Augmentation :</strong> on calcule le montant de la hausse, puis on l'<strong>ajoute</strong> au prix initial.</p>
    </div>
  `,

  _gen: {
    pourcentageUsual50_25_10() {
      const bank = [
        { p: 50, q: 46, ans: 23, tip: '50 %, c’est la moitié (÷ 2).' },
        { p: 50, q: 84, ans: 42, tip: '50 %, c’est la moitié (÷ 2).' },
        { p: 25, q: 40, ans: 10, tip: '25 %, c’est le quart (÷ 4).' },
        { p: 25, q: 60, ans: 15, tip: '25 %, c’est le quart (÷ 4).' },
        { p: 10, q: 70, ans: 7, tip: '10 %, c’est le dixième (÷ 10).' },
        { p: 10, q: 130, ans: 13, tip: '10 %, c’est le dixième (÷ 10).' },
        { p: 20, q: 50, ans: 10, tip: '20 %, c’est le cinquième (÷ 5) ou 2 × 10 %.' }
      ];
      const it = MathFmt.pick(bank);
      return {
        id: `I15_US_${it.p}_${it.q}`,
        skillId: 'I15_P1_USUEL',
        skillLabel: 'Calculer un pourcentage usuel (10%, 20%, 25%, 50%)',
        inputType: 'number',
        unitSuffix: '€',
        prompt: `Calcule <strong>${it.p} %</strong> de <span class="math-inline">${it.q} €</span> :`,
        answer: String(it.ans),
        hints: [
          it.tip,
          `Applique cette division mentale à ${it.q}.`
        ],
        explanation: `${it.tip} Donc <span class="math-inline">${it.p} % de ${it.q} € = <strong>${it.ans} €</strong></span>.`
      };
    },

    fractionVersPourcentage() {
      const bank = [
        { f: '1/2', ans: '50', why: '1/2 = 50/100 = 50 %.' },
        { f: '1/4', ans: '25', why: '1/4 = 25/100 = 25 %.' },
        { f: '3/4', ans: '75', why: '3/4 = 75/100 = 75 %.' },
        { f: '1/10', ans: '10', why: '1/10 = 10/100 = 10 %.' },
        { f: '1/5', ans: '20', why: '1/5 = 20/100 = 20 %.' },
        { f: '3/10', ans: '30', why: '3/10 = 30/100 = 30 %.' }
      ];
      const it = MathFmt.pick(bank);
      return {
        id: `I15_FRAC_${it.ans}`,
        skillId: 'I15_P1_FRAC_PCT',
        skillLabel: 'Associer une fraction simple à un pourcentage',
        inputType: 'number',
        unitSuffix: '%',
        prompt: `À quel <strong>pourcentage</strong> correspond la fraction <span class="math-inline">${it.f}</span> ?`,
        answer: it.ans,
        hints: [
          'Un pourcentage est une fraction sur 100.',
          `Transforme ${it.f} en une fraction de dénominateur 100.`
        ],
        explanation: it.why
      };
    },

    pourcentageDe100_200() {
      const p = MathFmt.pick([15, 22, 35, 42, 65, 80]);
      const base = MathFmt.pick([100, 200, 300]);
      const ans = (p * base) / 100;
      return {
        id: `I15_B100_${p}_${base}`,
        skillId: 'I15_P1_BASE100',
        skillLabel: 'Appliquer un pourcentage sur 100, 200 ou 300',
        inputType: 'number',
        prompt: `Calcule <strong>${p} %</strong> de <span class="math-inline">${base}</span> :`,
        answer: String(ans),
        hints: [
          `${p} % signifie ${p} pour chaque tranche de 100.`,
          `Dans ${base}, il y a ${base / 100} tranche(s) de 100, donc ${p} × ${base / 100}.`
        ],
        explanation: `<span class="math-inline">${p} × ${base / 100} = <strong>${ans}</strong></span>.`
      };
    },

    complement100Pct() {
      const p = MathFmt.pick([15, 25, 30, 35, 40, 62, 75, 85]);
      const ans = 100 - p;
      return {
        id: `I15_COMP_${p}`,
        skillId: 'I15_P1_COMP',
        skillLabel: 'Calculer un pourcentage complémentaire à 100 %',
        inputType: 'number',
        unitSuffix: '%',
        prompt: `Dans une cargaison, <strong>${p} %</strong> des caisses contiennent des épices et le reste contient du tissu. Quel pourcentage des caisses contient du <strong>tissu</strong> ?`,
        answer: String(ans),
        hints: [
          'La totalité de la cargaison représente 100 %.',
          `Calcule 100 − ${p}.`
        ],
        explanation: `<span class="math-inline">100 % − ${p} % = <strong>${ans} %</strong></span>.`
      };
    },

    pourcentage75() {
      const q = MathFmt.pick([20, 40, 80, 120, 200]);
      const ans = (3 * q) / 4;
      return {
        id: `I15_75_${q}`,
        skillId: 'I15_P1_75',
        skillLabel: 'Calculer 75 % d’une quantité',
        inputType: 'number',
        unitSuffix: 'L',
        prompt: `Une citerne de <span class="math-inline">${q} L</span> est remplie à <strong>75 %</strong>. Combien de litres d'eau contient-elle ?`,
        answer: String(ans),
        hints: [
          '75 %, c’est les trois quarts (3/4).',
          `Divise ${q} par 4 (= ${q / 4}), puis multiplie par 3.`
        ],
        explanation: `<span class="math-inline">75 % = 3/4</span> : <span class="math-inline">(${q} ÷ 4) × 3 = ${q / 4} × 3 = <strong>${ans} L</strong></span>.`
      };
    },

    decimalVersPourcentage() {
      const bank = [
        { d: '0,5', ans: '50' }, { d: '0,25', ans: '25' }, { d: '0,15', ans: '15' },
        { d: '0,4', ans: '40' }, { d: '0,08', ans: '8' }, { d: '0,75', ans: '75' }
      ];
      const it = MathFmt.pick(bank);
      return {
        id: `I15_DEC_${it.ans}`,
        skillId: 'I15_P1_DEC_PCT',
        skillLabel: 'Convertir un décimal en pourcentage',
        inputType: 'number',
        unitSuffix: '%',
        prompt: `Écris le nombre décimal <span class="math-inline">${it.d}</span> sous forme de <strong>pourcentage</strong> :`,
        answer: it.ans,
        hints: [
          'Multiplie le nombre décimal par 100 pour trouver le pourcentage.',
          `${it.d} × 100 = ?`
        ],
        explanation: `<span class="math-inline">${it.d} = ${it.ans}/100 = <strong>${it.ans} %</strong></span>.`
      };
    },

    // --- PONTON 2 ---
    prixSolde() {
      const bank = [
        { p0: 80, pct: 25, rem: 20, fin: 60 },
        { p0: 60, pct: 20, rem: 12, fin: 48 },
        { p0: 120, pct: 10, rem: 12, fin: 108 },
        { p0: 90, pct: 50, rem: 45, fin: 45 },
        { p0: 150, pct: 20, rem: 30, fin: 120 },
        { p0: 40, pct: 30, rem: 12, fin: 28 }
      ];
      const it = MathFmt.pick(bank);
      return {
        id: `I15_P2_SOLDE_${it.p0}_${it.pct}`,
        skillId: 'I15_P2_SOLDE',
        skillLabel: 'Calculer un prix après réduction (solde)',
        inputType: 'number',
        unitSuffix: '€',
        prompt: `Une longue-vue affichée à <span class="math-inline">${it.p0} €</span> bénéficie d'une réduction de <strong>${it.pct} %</strong>. Quel est son <strong>nouveau prix</strong> ?`,
        answer: String(it.fin),
        hints: [
          `Calcule d'abord le montant de la réduction : ${it.pct} % de ${it.p0} € = ${it.rem} €.`,
          `Soustrais ensuite cette réduction au prix de départ : ${it.p0} − ${it.rem}.`
        ],
        diagnose(userRaw) {
          const v = parseFloat(String(userRaw).replace(',', '.'));
          if (v === it.rem) return `Tu as calculé la RÉDUCTION (${it.rem} €), mais on te demande le NOUVEAU PRIX après remise (${it.p0} − ${it.rem}) !`;
          if (v === it.p0 - it.pct) return `Attention ! Une réduction de ${it.pct} % ne veut pas dire « moins ${it.pct} € » : calcule d'abord ${it.pct} % de ${it.p0} €.`;
          return null;
        },
        explanation: `Réduction : <span class="math-inline">${it.pct} % de ${it.p0} € = ${it.rem} €</span>. Nouveau prix : <span class="math-inline">${it.p0} − ${it.rem} = <strong>${it.fin} €</strong></span>.`
      };
    },

    prixAugmentation() {
      const bank = [
        { p0: 50, pct: 10, h: 5, fin: 55 },
        { p0: 80, pct: 25, h: 20, fin: 100 },
        { p0: 120, pct: 20, h: 24, fin: 144 },
        { p0: 200, pct: 15, h: 30, fin: 230 }
      ];
      const it = MathFmt.pick(bank);
      return {
        id: `I15_P2_AUG_${it.p0}_${it.pct}`,
        skillId: 'I15_P2_AUGM',
        skillLabel: 'Calculer une quantité après augmentation',
        inputType: 'number',
        unitSuffix: '€',
        prompt: `Le prix d'un coffre en chêne de <span class="math-inline">${it.p0} €</span> augmente de <strong>${it.pct} %</strong>. Quel est son nouveau prix ?`,
        answer: String(it.fin),
        hints: [
          `Calcule la hausse : ${it.pct} % de ${it.p0} € = ${it.h} €.`,
          `Ajoute la hausse au prix initial : ${it.p0} + ${it.h}.`
        ],
        diagnose(userRaw) {
          const v = parseFloat(String(userRaw).replace(',', '.'));
          if (v === it.h) return `Tu as donné le montant de la hausse (${it.h} €) : ajoute-la au prix de départ (${it.p0} + ${it.h}) !`;
          return null;
        },
        explanation: `Hausse : <span class="math-inline">${it.pct} % de ${it.p0} € = ${it.h} €</span>. Nouveau prix : <span class="math-inline">${it.p0} + ${it.h} = <strong>${it.fin} €</strong></span>.`
      };
    },

    calculerPourcentageTaux() {
      const bank = [
        { part: 12, tot: 50, ans: 24 },
        { part: 9, tot: 25, ans: 36 },
        { part: 7, tot: 20, ans: 35 },
        { part: 6, tot: 24, ans: 25 },
        { part: 15, tot: 30, ans: 50 },
        { part: 12, tot: 40, ans: 30 }
      ];
      const it = MathFmt.pick(bank);
      return {
        id: `I15_P2_TAUX_${it.part}_${it.tot}`,
        skillId: 'I15_P2_TAUX',
        skillLabel: 'Exprimer une proportion en pourcentage',
        inputType: 'number',
        unitSuffix: '%',
        prompt: `Sur <span class="math-inline">${it.tot}</span> marins à bord, <span class="math-inline">${it.part}</span> savent lire la boussole. Quel <strong>pourcentage</strong> de l'équipage cela représente-t-il ?`,
        answer: String(it.ans),
        hints: [
          `Écris la proportion sous forme de fraction ${it.part}/${it.tot}, puis ramène-la sur 100.`,
          `Ou calcule (${it.part} ÷ ${it.tot}) × 100.`
        ],
        explanation: `<span class="math-inline">${it.part}/${it.tot} = ${it.ans}/100 = <strong>${it.ans} %</strong></span>.`
      };
    },

    pourcentageQuelconque() {
      const bank = [
        { p: 30, q: 70, ans: 21 },
        { p: 40, q: 60, ans: 24 },
        { p: 15, q: 80, ans: 12 },
        { p: 35, q: 200, ans: 70 },
        { p: 60, q: 45, ans: 27 }
      ];
      const it = MathFmt.pick(bank);
      return {
        id: `I15_P2_Q_${it.p}_${it.q}`,
        skillId: 'I15_P2_APPLIQ',
        skillLabel: 'Appliquer un pourcentage quelconque',
        inputType: 'number',
        prompt: `Calcule <strong>${it.p} %</strong> de <span class="math-inline">${it.q}</span> :`,
        answer: String(it.ans),
        hints: [
          `Calcule (${it.p} × ${it.q}) ÷ 100.`,
          `Ou bien trouve 10 % de ${it.q} (= ${it.q / 10}) et utilise la proportionnalité !`
        ],
        explanation: `<span class="math-inline">(${it.p} × ${it.q}) ÷ 100 = ${it.p * it.q} ÷ 100 = <strong>${it.ans}</strong></span>.`
      };
    },

    comparerRemises() {
      return {
        id: 'I15_P2_COMP_REM',
        skillId: 'I15_P2_COMP',
        skillLabel: 'Comparer deux pourcentages sur des prix différents',
        inputType: 'choice',
        prompt: `Un compas à <span class="math-inline">60 €</span> a <strong>20 %</strong> de remise. Une carte à <span class="math-inline">40 €</span> a <strong>25 %</strong> de remise. Quel objet offre la plus grande <strong>remise en euros</strong> ?`,
        choices: [
          { label: 'Le compas (20 % de 60 €)', value: 'COMPAS' },
          { label: 'La carte (25 % de 40 €)', value: 'CARTE' },
          { label: 'Les deux remises sont égales', value: 'EGAL' }
        ],
        answer: 'COMPAS',
        hints: [
          'Ne te fie pas seulement au pourcentage : calcule les deux remises en euros !',
          'Compas : 20 % de 60 € = 12 € ; Carte : 25 % de 40 € = 10 €.'
        ],
        explanation: `Compas : <span class="math-inline">20 % de 60 € = <strong>12 €</strong></span> ; Carte : <span class="math-inline">25 % de 40 € = 10 €</span>. Le compas offre la plus grande remise.`
      };
    },

    retrouverTotalSimple() {
      const bank = [
        { p: 25, part: 12, tot: 48 },
        { p: 50, part: 35, tot: 70 },
        { p: 10, part: 9, tot: 90 },
        { p: 20, part: 14, tot: 70 }
      ];
      const it = MathFmt.pick(bank);
      return {
        id: `I15_P2_INV_${it.p}_${it.part}`,
        skillId: 'I15_P2_INV',
        skillLabel: 'Retrouver une quantité totale à partir d’un pourcentage simple',
        inputType: 'number',
        prompt: `<strong>${it.p} %</strong> des élèves d'un club représentent <span class="math-inline">${it.part} élèves</span>. Combien y a-t-il d'élèves au <strong>total</strong> dans ce club ?`,
        answer: String(it.tot),
        hints: [
          `Combien de fois y a-t-il ${it.p} % dans 100 % ? (${100 / it.p} fois).`,
          `Multiplie ${it.part} par ${100 / it.p}.`
        ],
        explanation: `<span class="math-inline">100 % = ${100 / it.p} × ${it.p} %</span>, donc le total est <span class="math-inline">${it.part} × ${100 / it.p} = <strong>${it.tot} élèves</strong></span>.`
      };
    }
  },

  generateStage1() {
    const g = this._gen;
    return [g.pourcentageUsual50_25_10, g.fractionVersPourcentage, g.pourcentageDe100_200, g.complement100Pct, g.pourcentage75, g.decimalVersPourcentage];
  },

  generateStage2() {
    const g = this._gen;
    return [g.prixSolde, g.prixAugmentation, g.calculerPourcentageTaux, g.pourcentageQuelconque, g.comparerRemises, g.retrouverTotalSimple];
  },

  generateSpiralPool(n = 6) {
    const g = this._gen;
    return App.buildStratifiedDeck([g.pourcentageUsual50_25_10, g.fractionVersPourcentage, g.prixSolde, g.calculerPourcentageTaux, g.pourcentageQuelconque, g.prixAugmentation], n);
  },

  generateStage4() {
    const ctx = "Mission Comptoir des Épices : Le capitaine achète une voile à 240 € (soldée à −25 %) et un coffre d'épices à 80 € (soldé à −10 %).";
    return [
      {
        id: 'I15_V_1',
        skillId: 'I15_V_CHOISIR',
        skillLabel: 'Choisir la méthode pour appliquer −25 %',
        storyContext: ctx,
        inputType: 'choice',
        prompt: `<strong>Palier 1 — Choisir :</strong> Pour calculer la réduction de <strong>25 %</strong> sur la voile de <span class="math-inline">240 €</span>, quelle opération rapide suffit ?`,
        choices: [
          { label: 'Diviser 240 par 4', value: 'OK' },
          { label: 'Soustraire 25 à 240', value: 'SUB' },
          { label: 'Diviser 240 par 25', value: 'D25' },
          { label: 'Diviser 240 par 2', value: 'D2' }
        ],
        answer: 'OK',
        hints: [
          'Rappelle-toi la fraction égale à 25 %.',
          '25 % = 1/4, donc on divise par 4.'
        ],
        explanation: `<span class="math-inline">25 % = 1/4</span> : il suffit de diviser 240 par 4.`
      },
      {
        id: 'I15_V_2',
        skillId: 'I15_V_VOILE',
        skillLabel: 'Calculer le prix soldé de la voile',
        storyContext: ctx,
        inputType: 'number',
        unitSuffix: '€',
        prompt: `<strong>Palier 2 — Réaliser :</strong> Calcule le <strong>prix soldé</strong> de la voile (<span class="math-inline">240 €</span> avec <strong>−25 %</strong>).`,
        answer: '180',
        hints: [
          'Réduction : 240 ÷ 4 = 60 €.',
          'Prix soldé : 240 − 60 = ?'
        ],
        explanation: `Réduction = 60 €. Prix soldé = <span class="math-inline">240 − 60 = <strong>180 €</strong></span>.`
      },
      {
        id: 'I15_V_3',
        skillId: 'I15_V_EPICES',
        skillLabel: 'Calculer le prix soldé du coffre d’épices',
        storyContext: ctx,
        inputType: 'number',
        unitSuffix: '€',
        prompt: `<strong>Palier 3 — Réaliser :</strong> Calcule le <strong>prix soldé</strong> du coffre d'épices (<span class="math-inline">80 €</span> avec <strong>−10 %</strong>).`,
        answer: '72',
        hints: [
          '10 % de 80 € = 80 ÷ 10 = 8 €.',
          '80 − 8 = ?'
        ],
        explanation: `Réduction = 8 €. Prix soldé = <span class="math-inline">80 − 8 = <strong>72 €</strong></span>.`
      },
      {
        id: 'I15_V_4',
        skillId: 'I15_V_ECRIRE',
        skillLabel: 'Écrire l’expression de la facture totale soldée',
        storyContext: ctx,
        inputType: 'expression',
        prompt: `<strong>Palier 4 — Écrire :</strong> Le capitaine paye la voile soldée (<span class="math-inline">180 €</span>) et le coffre soldé (<span class="math-inline">72 €</span>) avec un billet de <span class="math-inline">300 €</span>. Écris l'expression qui calcule la <strong>monnaie rendue</strong> (sans le signe =).`,
        answer: '300-(180+72)',
        hints: [
          'Total dépensé : 180 + 72.',
          'Monnaie rendue : 300 − (180 + 72) ou 300 − 180 − 72.'
        ],
        explanation: `<span class="math-inline"><strong>300 − (180 + 72)</strong></span>.`
      },
      {
        id: 'I15_V_5',
        skillId: 'I15_V_CONC',
        skillLabel: 'Conclure la monnaie rendue',
        storyContext: ctx,
        inputType: 'number',
        unitSuffix: '€',
        prompt: `<strong>Palier 5 — Conclure :</strong> Combien le négociant rend-il de monnaie au capitaine ?`,
        answer: '48',
        hints: [
          '180 + 72 = 252 €.',
          '300 − 252 = ?'
        ],
        explanation: `<span class="math-inline">300 − 252 = <strong>48 €</strong></span>.`
      }
    ];
  },

  generateStage5() {
    // 5 caisses : quelle caisse offre la plus grande remise EN EUROS ?
    // C1 : 10% de 140€ = 14€ | C2 : 25% de 80€ = 20€ | C3 : 50% de 34€ = 17€ | C4 : 20% de 120€ = 24€ (BON) | C5 : 15% de 100€ = 15€
    const targets = [
      { id: 'C1', label: '10% de 140€', x: 115, y: 88 },
      { id: 'C2', label: '25% de 80€',  x: 300, y: 82 },
      { id: 'C3', label: '50% de 34€',  x: 480, y: 92 },
      { id: 'C4', label: '20% de 120€', x: 195, y: 232 }, // 24 € (BON)
      { id: 'C5', label: '15% de 100€', x: 410, y: 228 }
    ];
    const act1 = {
      id: 'I15_PIRATE_ACT1',
      skillId: 'I15_PIRATE_MAP',
      skillLabel: 'Énigme du Pirate — Plus forte remise en euros',
      storyContext: "🏴‍☠️ Acte I : Cinq caisses du comptoir affichent des remises. Le trésor est caché sous celle qui fait économiser le PLUS d'euros !",
      inputType: 'interactive',
      prompt: `Calcule chaque remise en euros et clique sur la caisse qui offre la <strong>plus grande économie</strong> :`,
      svgHtml: SVGTools.treasureMap({ theme: 3, targets }),
      answer: 'C4',
      explanation: `14 € · 20 € · 17 € · <strong>24 € (20 % de 120 €)</strong> · 15 €. Le trésor est sous <strong>20 % de 120 €</strong> !`
    };

    const c1 = 5; // 50% de 10
    const c2 = 6; // 25% de 24
    const c3 = 8; // 10% de 80
    const c4 = 9; // 75% de 12
    const code = `${c1}${c2}${c3}${c4}`;
    const act2 = {
      id: `I15_PIRATE_ACT2_${code}`,
      skillId: 'I15_PIRATE_CODE',
      skillLabel: 'Énigme du Pirate — Cadenas Pourcentages',
      storyContext: "🔐 Acte II : Résous les 4 pourcentages usuels pour déverrouiller le coffre des épices !",
      inputType: 'number',
      padlock: true,
      prompt: `Trouve les <strong>4 chiffres</strong> du cadenas :
        <ul style="margin:8px 0 0; padding-left:20px; line-height:1.7;">
          <li><strong>Chiffre 1 :</strong> <span class="math-inline">50 %</span> de <span class="math-inline">10</span>.</li>
          <li><strong>Chiffre 2 :</strong> <span class="math-inline">25 %</span> de <span class="math-inline">24</span>.</li>
          <li><strong>Chiffre 3 :</strong> <span class="math-inline">10 %</span> de <span class="math-inline">80</span>.</li>
          <li><strong>Chiffre 4 :</strong> <span class="math-inline">75 %</span> de <span class="math-inline">12</span>.</li>
        </ul>`,
      answer: code,
      explanation: `50 % de 10 = <strong>5</strong> · 25 % de 24 = <strong>6</strong> · 10 % de 80 = <strong>8</strong> · 75 % de 12 = <strong>9</strong> → Code : <strong>5689</strong>.`
    };
    return [act1, act2];
  }
};
