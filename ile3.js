/**
 * ============================================================================
 * ÎLE 3 — OPÉRATIONS (+, −, ×) ET ORDRES DE GRANDEUR
 * Programme 6ème (Cycle 3) — Standard V2 : Pioche stratifiée, Fiche Méthode,
 * Diagnostic d'erreurs et Énigme du Pirate en 2 actes (Carte 16 caisses -> Code).
 * ============================================================================
 */
window.ISLANDS_DATA[3] = {
  voyageTitle: "L'Expédition de Ravitaillement du Galion",
  pirateTitle: "La Caisse du Capitaine Morgan : Acte I, localise la bonne caisse sur la carte (3 coups de pelle) ; Acte II, déchiffre le code à 4 chiffres (3 essais).",

  methodSheet: `
    <div style="line-height:1.7;">
      <h4 style="color:#0E7490; margin:0 0 8px;">1. Vocabulaire des opérations</h4>
      <ul style="margin:0 0 10px; padding-left:20px;">
        <li>Le résultat d’une <strong>addition</strong> est une <strong>somme</strong> (les nombres ajoutés sont les <strong>termes</strong>).</li>
        <li>Le résultat d’une <strong>soustraction</strong> est une <strong>différence</strong> (les nombres sont les <strong>termes</strong>).</li>
        <li>Le résultat d’une <strong>multiplication</strong> est un <strong>produit</strong> (les nombres multipliés sont les <strong>facteurs</strong>).</li>
      </ul>

      <h4 style="color:#0E7490; margin:12px 0 8px;">2. Priorités opératoires</h4>
      <ol style="margin:0 0 10px; padding-left:20px;">
        <li>On effectue d’abord les calculs entre <strong>parenthèses</strong> (en commençant par les plus intérieures).</li>
        <li>Ensuite, on effectue les <strong>multiplications</strong> avant les additions et les soustractions.</li>
        <li>Lorsqu’il n’y a que des additions et des soustractions, on calcule <strong>de gauche à droite</strong>.</li>
      </ol>

      <h4 style="color:#0E7490; margin:12px 0 8px;">3. Multiplier deux décimaux & Ordre de grandeur</h4>
      <p style="margin:0;">• <strong>Virgule dans un produit :</strong> On effectue le calcul sans les virgules, puis on place la virgule au résultat en comptant le <strong>nombre total de chiffres après la virgule</strong> des deux facteurs (ex. <span class="math-inline">2,4 × 1,35</span> → <span class="math-inline">1 + 2 = 3</span> chiffres après la virgule).<br>
      • <strong>Ordre de grandeur :</strong> On remplace chaque nombre par un nombre proche facile à calculer mentalement pour vérifier si un résultat est cohérent.</p>
    </div>
  `,

  generators: {
    // ========================================================================
    // PONTON 1 — AUTOMATISMES DIRECTS (Minuteur souple 08:00)
    // ========================================================================

    // 1. Vocabulaire opératoire direct (somme, différence, produit, termes, facteurs)
    vocabulaireDirect() {
      const a = MathFmt.randInt(7, 19);
      const b = MathFmt.randInt(3, 12);
      const mode = MathFmt.randInt(0, 3);

      if (mode === 0) {
        const right = 'Les facteurs';
        return {
          id: `I3_P1_VOC_FAC_${a}_${b}`,
          skillId: 'I3_VOCABULAIRE_OP',
          skillLabel: 'Identifier le vocabulaire de la multiplication (facteurs / produit)',
          prompt: `Dans l’égalité <span class="math-inline">${a} × ${b} = ${a * b}</span>, comment appelle-t-on les nombres <strong>${a}</strong> et <strong>${b}</strong> ?`,
          inputType: 'choice',
          choices: MathFmt.shuffle([right, 'Les termes', 'Les sommes', 'Les quotients']),
          answer: right,
          displayAnswer: right,
          hint: 'Dans une addition ou une soustraction on parle de termes ; dans une multiplication on parle de...',
          explanation: `Dans un <strong>produit</strong> (<span class="math-inline">${a} × ${b}</span>), les nombres que l’on multiplie s’appellent <strong>les facteurs</strong>.`,
          diagnose(raw) {
            if (raw === 'Les termes') {
              return 'Attention : les <em>termes</em> appartiennent à une addition ou une soustraction. Pour une multiplication, on utilise le mot <strong>facteurs</strong>.';
            }
            return null;
          }
        };
      } else if (mode === 1) {
        const right = 'Les termes';
        return {
          id: `I3_P1_VOC_TER_${a}_${b}`,
          skillId: 'I3_VOCABULAIRE_OP',
          skillLabel: 'Identifier le vocabulaire de l’addition et de la soustraction',
          prompt: `Dans l’égalité <span class="math-inline">${a + b} − ${b} = ${a}</span>, comment appelle-t-on les nombres <strong>${a + b}</strong> et <strong>${b}</strong> ?`,
          inputType: 'choice',
          choices: MathFmt.shuffle([right, 'Les facteurs', 'Les produits', 'Les différences']),
          answer: right,
          displayAnswer: right,
          hint: 'Le résultat s’appelle la différence, et les deux nombres utilisés s’appellent les...',
          explanation: `Dans une addition ou une soustraction, les nombres engagés dans le calcul sont <strong>les termes</strong>.`
        };
      } else if (mode === 2) {
        const right = 'La différence';
        return {
          id: `I3_P1_VOC_DIF_${a}_${b}`,
          skillId: 'I3_VOCABULAIRE_OP',
          skillLabel: 'Nommer le résultat d’une soustraction',
          prompt: `Comment appelle-t-on le résultat d’une <strong>soustraction</strong> ?`,
          inputType: 'choice',
          choices: MathFmt.shuffle([right, 'La somme', 'Le produit', 'Le facteur']),
          answer: right,
          displayAnswer: right,
          hint: 'Addition → somme ; Multiplication → produit ; Soustraction → ...',
          explanation: `Le résultat d’une soustraction est <strong>la différence</strong>.`
        };
      } else {
        const right = `${a} × ${b}`;
        return {
          id: `I3_P1_VOC_EXP_${a}_${b}`,
          skillId: 'I3_VOCABULAIRE_OP',
          skillLabel: 'Traduire « le produit de... par... »',
          prompt: `Quelle expression mathématique traduit : <em>« Le produit de ${a} par ${b} »</em> ?`,
          inputType: 'choice',
          choices: MathFmt.shuffle([right, `${a} + ${b}`, `${a} − ${b}`, `${a} ÷ ${b}`]),
          answer: right,
          displayAnswer: right,
          hint: 'Le mot « produit » correspond à la multiplication (×).',
          explanation: `Le <strong>produit</strong> de ${a} par ${b} s’écrit <span class="math-inline">${a} × ${b}</span>.`
        };
      }
    },

    // 2. Automatismes × 10 / 100 et × 0,1 / 0,01
    autoDixDirect() {
      const u = MathFmt.randInt(12, 89);
      const d = MathFmt.randInt(1, 9);
      const baseVal = +(u + d * 0.1).toFixed(1);
      const baseStr = MathFmt.formatDec(baseVal);
      const factor = MathFmt.pick([10, 100, 0.1, 0.01]);
      const factorStr = MathFmt.formatDec(factor);
      const resVal = Number((baseVal * factor).toFixed(4));
      const ansStr = MathFmt.formatDec(resVal);

      return {
        id: `I3_P1_D10_${baseStr}_${factorStr}`,
        skillId: 'I3_AUTO_DIX',
        skillLabel: 'Multiplier par 10 ; 100 ou par 0,1 ; 0,01',
        prompt: `Calcule mentalement :<br><span class="math-inline">${baseStr} × ${factorStr} = ?</span>`,
        inputType: 'number',
        keypad: 'decimal',
        answer: ansStr,
        displayAnswer: ansStr,
        hint: factor >= 1
          ? `Multiplier par ${factorStr} décale la virgule de ${factor === 10 ? 1 : 2} rang(s) vers la droite.`
          : `Multiplier par ${factorStr} revient à diviser par ${factor === 0.1 ? 10 : 100} (virgule décalée vers la gauche).`,
        explanation: `<span class="math-inline">${baseStr} × ${factorStr} = <strong>${ansStr}</strong></span>.`,
        diagnose(raw) {
          const wrongDir = MathFmt.formatDec(Number((baseVal / factor).toFixed(4)));
          if (MathFmt.normalize(raw) === MathFmt.normalize(wrongDir)) {
            return factor >= 1
              ? `Tu as décalé la virgule dans le mauvais sens ! Multiplier par ${factorStr} donne un nombre plus grand.`
              : `Tu as rendu le nombre plus grand ! Multiplier par ${factorStr} (un dixième ou un centième) donne un nombre plus petit.`;
          }
          return null;
        }
      };
    },

    // 3. Regroupements astucieux (addition et multiplication)
    regroupementAstucieux() {
      if (MathFmt.randInt(0, 1) === 0) {
        const pair = MathFmt.pick([[25, 4, 100], [50, 2, 100], [125, 8, 1000], [20, 5, 100]]);
        const mid = MathFmt.randInt(7, 29);
        const ans = pair[2] * mid;
        const ansFmt = MathFmt.formatInt(ans);
        return {
          id: `I3_P1_REG_MUL_${pair[0]}_${mid}`,
          skillId: 'I3_AUTO_DIX',
          skillLabel: 'Regrouper astucieusement les facteurs d’un produit',
          prompt: `Calcule astucieusement en regroupant les bons facteurs :<br><span class="math-inline">${pair[0]} × ${mid} × ${pair[1]} = ?</span>`,
          inputType: 'number',
          keypad: 'number',
          answer: [ansFmt, String(ans)],
          displayAnswer: ansFmt,
          hint: `Change l'ordre des facteurs : commence par calculer ${pair[0]} × ${pair[1]}.`,
          explanation: `<span class="math-inline">(${pair[0]} × ${pair[1]}) × ${mid} = ${MathFmt.formatInt(pair[2])} × ${mid} = <strong>${ansFmt}</strong></span>.`
        };
      } else {
        const u1 = MathFmt.randInt(3, 14);
        const d1 = MathFmt.randInt(2, 8);
        const d2 = 10 - d1;
        const u2 = MathFmt.randInt(4, 15);
        const mid = MathFmt.randInt(6, 19);
        const n1 = `${u1},${d1}`;
        const n2 = `${u2},${d2}`;
        const ans = u1 + u2 + 1 + mid;
        return {
          id: `I3_P1_REG_ADD_${u1}_${d1}_${mid}`,
          skillId: 'I3_AUTO_DIX',
          skillLabel: 'Regrouper astucieusement les termes d’une somme',
          prompt: `Calcule astucieusement en regroupant les nombres décimaux qui s'assemblent bien :<br><span class="math-inline">${n1} + ${mid} + ${n2} = ?</span>`,
          inputType: 'number',
          keypad: 'decimal',
          answer: String(ans),
          displayAnswer: String(ans),
          hint: `Regroupe ${n1} et ${n2} : ${d1} dixièmes + ${d2} dixièmes forment une unité entière !`,
          explanation: `<span class="math-inline">(${n1} + ${n2}) + ${mid} = ${u1 + u2 + 1} + ${mid} = <strong>${ans}</strong></span>.`
        };
      }
    },

    // 4. Priorités sans parenthèses : multiplication prioritaire sur + et −
    prioriteMultiplication() {
      const a = MathFmt.randInt(6, 25);
      const b = MathFmt.randInt(3, 9);
      const c = MathFmt.randInt(4, 9);
      const isAdd = MathFmt.randInt(0, 1) === 0;
      const base = isAdd ? a : (b * c + MathFmt.randInt(4, 18));
      const op = isAdd ? '+' : '−';
      const ans = isAdd ? (base + b * c) : (base - b * c);
      const trapLeftToRight = isAdd ? ((base + b) * c) : ((base - b) * c);

      return {
        id: `I3_P1_PRIO_M_${base}_${op}_${b}_${c}`,
        skillId: 'I3_PRIORITES',
        skillLabel: 'Appliquer la priorité de la multiplication sur l’addition/soustraction',
        prompt: `Calcule en respectant les priorités opératoires :<br><span class="math-inline">${base} ${op} ${b} × ${c} = ?</span>`,
        inputType: 'number',
        keypad: 'number',
        answer: String(ans),
        displayAnswer: String(ans),
        hint: `La multiplication (${b} × ${c}) est prioritaire sur ${isAdd ? 'l’addition' : 'la soustraction'}.`,
        explanation: `On commence par la multiplication :<br><span class="math-inline">${base} ${op} <strong>${b * c}</strong> = <strong>${ans}</strong></span>.`,
        diagnose(raw) {
          if (Number(raw) === trapLeftToRight) {
            return `Tu as calculé de gauche à droite (<span class="math-inline">${base} ${op} ${b}</span> d'abord) ! Or la <strong>multiplication est toujours prioritaire</strong> sur l'addition et la soustraction.`;
          }
          return null;
        }
      };
    },

    // 5. Priorités gauche -> droite (enchaînement de soustractions et additions)
    prioriteGaucheDroite() {
      const a = MathFmt.randInt(28, 65);
      const b = MathFmt.randInt(8, 19);
      const c = MathFmt.randInt(4, 14);
      const ans = a - b + c;
      const trapRightFirst = a - (b + c);

      return {
        id: `I3_P1_PRIO_GD_${a}_${b}_${c}`,
        skillId: 'I3_PRIORITES',
        skillLabel: 'Calculer de gauche à droite une suite d’additions et soustractions',
        prompt: `Calcule en respectant le sens de lecture :<br><span class="math-inline">${a} − ${b} + ${c} = ?</span>`,
        inputType: 'number',
        keypad: 'number',
        answer: String(ans),
        displayAnswer: String(ans),
        hint: 'Il n’y a que des soustractions et des additions : calcule de gauche à droite !',
        explanation: `De gauche à droite :<br><span class="math-inline">(<strong>${a} − ${b}</strong>) + ${c} = ${a - b} + ${c} = <strong>${ans}</strong></span>.`,
        diagnose(raw) {
          if (Number(raw) === trapRightFirst) {
            return `Piège classique ! Tu as fait <span class="math-inline">${b} + ${c}</span> en premier, ce qui revient à soustraire ${b + c}. Sans parenthèses, on calcule <strong>de gauche à droite</strong>.`;
          }
          return null;
        }
      };
    },

    // 6. Ordre de grandeur direct
    ordreGrandeurDirect() {
      const a = MathFmt.pick([19, 21, 29, 31, 39, 41, 49]);
      const aRound = Math.round(a / 10) * 10;
      const b = MathFmt.pick([4.9, 5.1, 9.8, 10.2, 19.9]);
      const bRound = Math.round(b);
      const right = MathFmt.formatInt(aRound * bRound);
      const d1 = MathFmt.formatInt(aRound * bRound * 10);
      const d2 = MathFmt.formatInt(Math.round((aRound * bRound) / 10));
      const d3 = MathFmt.formatInt(aRound + bRound);

      return {
        id: `I3_P1_OG_${a}_${b}`,
        skillId: 'I3_ALGORITHMES_DEC',
        skillLabel: 'Donner un ordre de grandeur d’un produit',
        prompt: `Quel est le meilleur <strong>ordre de grandeur</strong> du produit :<br><span class="math-inline">${a} × ${MathFmt.formatDec(b)}</span> ?`,
        inputType: 'choice',
        choices: MathFmt.shuffle([right, d1, d2, d3]),
        answer: right,
        displayAnswer: right,
        hint: `Remplace ${a} par ${aRound} et ${MathFmt.formatDec(b)} par ${bRound}.`,
        explanation: `<span class="math-inline">${a} ≈ ${aRound}</span> et <span class="math-inline">${MathFmt.formatDec(b)} ≈ ${bRound}</span>, donc <span class="math-inline">${aRound} × ${bRound} = <strong>${right}</strong></span>.`
      };
    },

    // ========================================================================
    // PONTON 2 — APPROFONDISSEMENT, PARENTHÈSES EMBOÎTÉES & DÉCIMAUX (Chrono libre)
    // ========================================================================

    // 1. Traduire une phrase complexe en expression avec parenthèses
    traduirePhraseComplexe() {
      const a = MathFmt.randInt(4, 9);
      const b = MathFmt.randInt(14, 28);
      const c = MathFmt.randInt(3, 11);

      if (MathFmt.randInt(0, 1) === 0) {
        const right = `${a} × (${b} − ${c})`;
        return {
          id: `I3_P2_TRAD1_${a}_${b}_${c}`,
          skillId: 'I3_VOCABULAIRE_OP',
          skillLabel: 'Traduire une phrase complexe par une expression avec parenthèses',
          prompt: `Quelle expression mathématique traduit la phrase :<br><em>« Le produit de ${a} par la différence entre ${b} et ${c} »</em> ?`,
          inputType: 'choice',
          choices: MathFmt.shuffle([
            right,
            `${a} × ${b} − ${c}`,
            `(${a} × ${b}) − ${c}`,
            `${a} − (${b} × ${c})`
          ]),
          answer: right,
          displayAnswer: right,
          hint: 'On multiplie a par TOUTE la différence (b − c) : les parenthèses sont indispensables !',
          explanation: `La différence entre ${b} et ${c} s’écrit <span class="math-inline">(${b} − ${c})</span>. Le produit de ${a} par cette différence est donc <span class="math-inline"><strong>${right}</strong></span>.`
        };
      } else {
        const right = `(${b} + ${c}) × ${a}`;
        return {
          id: `I3_P2_TRAD2_${a}_${b}_${c}`,
          skillId: 'I3_VOCABULAIRE_OP',
          skillLabel: 'Traduire « le produit de la somme de... par... »',
          prompt: `Quelle expression mathématique traduit la phrase :<br><em>« Le produit de la somme de ${b} et ${c} par ${a} »</em> ?`,
          inputType: 'choice',
          choices: MathFmt.shuffle([
            right,
            `${b} + ${c} × ${a}`,
            `${b} × (${c} + ${a})`,
            `(${b} × ${c}) + ${a}`
          ]),
          answer: right,
          displayAnswer: right,
          hint: 'Sans parenthèses autour de (b + c), la multiplication se ferait avant l’addition !',
          explanation: `La somme de ${b} et ${c} doit être calculée en premier grâce aux parenthèses : <span class="math-inline"><strong>${right}</strong></span>.`
        };
      }
    },

    // 2. Parenthèses emboîtées (Règle des parenthèses intérieures)
    parenthesesEmboitees() {
      const d = MathFmt.randInt(2, 6);
      const e = MathFmt.randInt(3, 7);
      const c = MathFmt.randInt(2, 5);
      const b = MathFmt.randInt(2, 4);
      const inner = d + e;
      const bracket = c * inner;
      const a = b * bracket + MathFmt.randInt(7, 25);
      const ans = a - b * bracket;

      return {
        id: `I3_P2_EMB_${a}_${b}_${c}_${d}_${e}`,
        skillId: 'I3_PRIORITES',
        skillLabel: 'Calculer une expression avec parenthèses emboîtées',
        prompt: `Calcule étape par étape sur ton ardoise :<br><span class="math-inline">A = ${a} − ${b} × [${c} × (${d} + ${e})]</span>`,
        inputType: 'number',
        keypad: 'number',
        answer: String(ans),
        displayAnswer: String(ans),
        hint: `Commence par les parenthèses les plus intérieures (${d} + ${e}), puis les crochets [${c} × ...], puis la multiplication par ${b}.`,
        explanation: `• <span class="math-inline">(${d} + ${e}) = ${inner}</span><br>
          • <span class="math-inline">[${c} × ${inner}] = ${bracket}</span><br>
          • <span class="math-inline">A = ${a} − ${b} × ${bracket} = ${a} − ${b * bracket} = <strong>${ans}</strong></span>.`
      };
    },

    // 3. Soustraction décimale à zéros utiles (piège classique de retenue)
    soustractionDecimalZero() {
      const whole = MathFmt.randInt(25, 68);
      const subInt = MathFmt.randInt(6, 18);
      const subDec = MathFmt.randInt(14, 89);
      if (subDec % 10 === 0) return this.soustractionDecimalZero();
      const subVal = Number(`${subInt}.${subDec}`);
      const resVal = Number((whole - subVal).toFixed(2));
      const ansStr = MathFmt.formatDec(resVal, 2);
      const trapNoZeroBorrow = `${whole - subInt},${subDec}`;

      return {
        id: `I3_P2_SUBZ_${whole}_${subInt}_${subDec}`,
        skillId: 'I3_ALGORITHMES_DEC',
        skillLabel: 'Poser une soustraction décimale avec zéros utiles',
        prompt: `Pose et effectue cette soustraction sur ton ardoise :<br><span class="math-inline">${whole} − ${MathFmt.formatDec(subVal, 2)} = ?</span>`,
        inputType: 'number',
        keypad: 'decimal',
        answer: ansStr,
        displayAnswer: ansStr,
        hint: `Écris ${whole} sous la forme ${whole},00 pour bien aligner les virgules et poser les retenues !`,
        explanation: `En écrivant <span class="math-inline">${whole},00 − ${MathFmt.formatDec(subVal, 2)}</span>, on obtient <strong>${ansStr}</strong>.`,
        diagnose(raw) {
          if (MathFmt.normalize(raw) === MathFmt.normalize(trapNoZeroBorrow)) {
            return `Piège classique ! Tu as soustrait les parties entières (${whole} − ${subInt}) et recopié ,${subDec} tel quel. Il faut écrire <strong>${whole},00</strong> et soustraire aussi les centièmes !`;
          }
          return null;
        }
      };
    },

    // 4. Placement de la virgule dans un produit de décimaux
    placementVirguleProduit() {
      const f1 = MathFmt.randInt(124, 486);
      const f2 = MathFmt.randInt(13, 47);
      if (f1 % 10 === 0 || f2 % 10 === 0) return this.placementVirguleProduit();
      const exactInt = f1 * f2;
      const exactIntFmt = MathFmt.formatInt(exactInt);

      const d1 = f1 / 100; // 2 décimales
      const d2 = f2 / 10;  // 1 décimale -> total 3 décimales
      const ansVal = Number((d1 * d2).toFixed(3));
      const ansStr = MathFmt.formatDec(ansVal, 3);

      return {
        id: `I3_P2_VIRG_${f1}_${f2}`,
        skillId: 'I3_ALGORITHMES_DEC',
        skillLabel: 'Placer la virgule dans le produit de deux nombres décimaux',
        prompt: `On sait que <span class="math-inline">${f1} × ${f2} = ${exactIntFmt}</span>.<br>Sans poser l’opération, déduis-en la valeur exacte de :<br><span class="math-inline">${MathFmt.formatDec(d1, 2)} × ${MathFmt.formatDec(d2, 1)} = ?</span>`,
        inputType: 'number',
        keypad: 'decimal',
        answer: ansStr,
        displayAnswer: ansStr,
        hint: `Compte le nombre total de chiffres après la virgule dans ${MathFmt.formatDec(d1, 2)} (2 chiffres) et ${MathFmt.formatDec(d2, 1)} (1 chiffre).`,
        explanation: `Il y a <span class="math-inline">2 + 1 = <strong>3 chiffres</strong></span> après la virgule au total : on place donc la virgule 3 rangs avant la fin de ${exactIntFmt}, soit <strong>${ansStr}</strong>.`
      };
    },

    // 5. Contrôle d'erreur par ordre de grandeur
    diagnosticOrdreGrandeur() {
      const a = MathFmt.pick([19.8, 29.7, 39.6, 49.5]);
      const b = MathFmt.pick([4.9, 5.1, 3.9, 6.1]);
      const trueProd = Number((a * b).toFixed(2));
      const wrongProd = MathFmt.formatDec(Number((trueProd * 10).toFixed(1)));
      const aRound = Math.round(a);
      const bRound = Math.round(b);
      const og = aRound * bRound;

      const right = `Faux, car l’ordre de grandeur vaut ${aRound} × ${bRound} = ${og} (soit 10 fois moins)`;
      return {
        id: `I3_P2_DIAGOG_${a}_${b}`,
        skillId: 'I3_ALGORITHMES_DEC',
        skillLabel: 'Critiquer un résultat à l’aide d’un ordre de grandeur',
        prompt: `Un élève écrit sur sa copie : <span class="math-inline">${MathFmt.formatDec(a)} × ${MathFmt.formatDec(b)} = ${wrongProd}</span>.<br>Grâce à un <strong>ordre de grandeur</strong>, que peux-tu affirmer sans poser le calcul ?`,
        inputType: 'choice',
        choices: MathFmt.shuffle([
          right,
          `Juste, car ${wrongProd} se termine par le bon chiffre`,
          `Faux, car l’ordre de grandeur vaut ${aRound} + ${bRound} = ${aRound + bRound}`,
          `Faux, car le résultat devrait être autour de ${og * 100}`
        ]),
        answer: right,
        displayAnswer: right,
        hint: `Arrondis ${MathFmt.formatDec(a)} à ${aRound} et ${MathFmt.formatDec(b)} à ${bRound} pour estimer le produit.`,
        explanation: `<span class="math-inline">${MathFmt.formatDec(a)} ≈ ${aRound}</span> et <span class="math-inline">${MathFmt.formatDec(b)} ≈ ${bRound}</span>. Leur produit est proche de <span class="math-inline">${aRound} × ${bRound} = <strong>${og}</strong></span> : ${wrongProd} est donc 10 fois trop grand !`
      };
    },

    // 6. Multiplication astucieuse avec 0,5 ou 2,5 × 4
    produitAstucieuxDecimal() {
      if (MathFmt.randInt(0, 1) === 0) {
        const evenN = MathFmt.randInt(14, 48) * 2;
        const ans = evenN / 2;
        return {
          id: `I3_P2_HALF_${evenN}`,
          skillId: 'I3_AUTO_DIX',
          skillLabel: 'Multiplier astucieusement par 0,5 (prendre la moitié)',
          prompt: `Calcule mentalement :<br><span class="math-inline">${evenN} × 0,5 = ?</span>`,
          inputType: 'number',
          keypad: 'number',
          answer: String(ans),
          displayAnswer: String(ans),
          hint: '0,5 = 1/2 : multiplier un nombre par 0,5 revient à prendre sa moitié (÷ 2) !',
          explanation: `Multiplier par <strong>0,5</strong> revient à diviser par 2 : <span class="math-inline">${evenN} ÷ 2 = <strong>${ans}</strong></span>.`
        };
      } else {
        const mid = MathFmt.randInt(7, 24);
        const ans = 10 * mid;
        return {
          id: `I3_P2_25X4_${mid}`,
          skillId: 'I3_AUTO_DIX',
          skillLabel: 'Regroupement décimal astucieux (2,5 × 4 = 10)',
          prompt: `Calcule astucieusement en regroupant deux facteurs :<br><span class="math-inline">2,5 × ${mid} × 4 = ?</span>`,
          inputType: 'number',
          keypad: 'number',
          answer: String(ans),
          displayAnswer: String(ans),
          hint: 'Commence par calculer 2,5 × 4 !',
          explanation: `<span class="math-inline">(2,5 × 4) × ${mid} = 10 × ${mid} = <strong>${ans}</strong></span>.`
        };
      }
    },

    // 7. Programme de calcul -> écriture en ligne avec parenthèses
    programmeCalcul() {
      const start = MathFmt.randInt(5, 14);
      const addV = MathFmt.randInt(3, 9);
      const mulV = MathFmt.randInt(3, 7);
      const subV = MathFmt.randInt(4, 15);
      const ans = (start + addV) * mulV - subV;

      return {
        id: `I3_P2_PROG_${start}_${addV}_${mulV}_${subV}`,
        skillId: 'I3_PRIORITES',
        skillLabel: 'Exécuter un programme de calcul à plusieurs étapes',
        prompt: `Applique ce programme de calcul en partant du nombre <strong>${start}</strong> :<br>
          • <em>Étape 1 :</em> Choisis <strong>${start}</strong> et ajoute <strong>${addV}</strong>.<br>
          • <em>Étape 2 :</em> Multiplie le résultat obtenu par <strong>${mulV}</strong>.<br>
          • <em>Étape 3 :</em> Soustrais <strong>${subV}</strong>.<br>
          Quel nombre obtiens-tu à la fin ?`,
        inputType: 'number',
        keypad: 'number',
        answer: String(ans),
        displayAnswer: String(ans),
        hint: `Ce programme correspond à l'expression : (${start} + ${addV}) × ${mulV} − ${subV}.`,
        explanation: `• Étape 1 : <span class="math-inline">${start} + ${addV} = ${start + addV}</span><br>
          • Étape 2 : <span class="math-inline">${start + addV} × ${mulV} = ${(start + addV) * mulV}</span><br>
          • Étape 3 : <span class="math-inline">${(start + addV) * mulV} − ${subV} = <strong>${ans}</strong></span>.`
      };
    }
  },

  generateStage1() {
    const g = this.generators;
    return [
      g.vocabulaireDirect.bind(g),
      g.autoDixDirect.bind(g),
      g.regroupementAstucieux.bind(g),
      g.prioriteMultiplication.bind(g),
      g.prioriteGaucheDroite.bind(g),
      g.ordreGrandeurDirect.bind(g)
    ];
  },

  generateStage2() {
    const g = this.generators;
    return [
      g.traduirePhraseComplexe.bind(g),
      g.parenthesesEmboitees.bind(g),
      g.soustractionDecimalZero.bind(g),
      g.placementVirguleProduit.bind(g),
      g.diagnosticOrdreGrandeur.bind(g),
      g.produitAstucieuxDecimal.bind(g),
      g.programmeCalcul.bind(g),
      g.soustractionDecimalZero.bind(g)
    ];
  },

  generateSpiralPool(count) {
    const g = this.generators;
    const fns = [
      g.vocabulaireDirect, g.autoDixDirect, g.regroupementAstucieux,
      g.prioriteMultiplication, g.parenthesesEmboitees,
      g.soustractionDecimalZero, g.placementVirguleProduit
    ];
    return App.buildStratifiedDeck(fns.map(fn => fn.bind(g)), count);
  },

  // ==========================================================================
  // PONTON 4 — LE VOYAGE : L'EXPÉDITION DE RAVITAILLEMENT DU GALION (5 paliers)
  // ==========================================================================
  generateStage4() {
    const nbCaisses = MathFmt.pick([19, 21, 29, 31]);
    const prixCaisse = MathFmt.pick([14.8, 15.2, 19.9]);
    const nbRound = Math.round(nbCaisses / 10) * 10;
    const prixRound = Math.round(prixCaisse);
    const ogEst = nbRound * prixRound;

    // 4 barils dont les décimaux s'assemblent par paires entières
    const m1 = 14.3, m2 = 22.8, m3 = 15.7, m4 = 17.2; // 30 + 40 = 70 kg
    const shift = MathFmt.randInt(0, 6);
    const b1 = MathFmt.formatDec(m1 + shift);
    const b2 = MathFmt.formatDec(m2 + shift);
    const b3 = MathFmt.formatDec(m3);
    const b4 = MathFmt.formatDec(m4);
    const totalBarils = 70 + 2 * shift;

    // Facture avec parenthèses et remise
    const qVoiles = MathFmt.randInt(3, 5);
    const pVoile = MathFmt.randInt(24, 32);
    const qCordes = MathFmt.randInt(4, 7);
    const pCorde = MathFmt.randInt(8, 12);
    const remise = MathFmt.randInt(12, 20);
    const facture = (qVoiles * pVoile + qCordes * pCorde) - remise;

    // Cordage 3D d'un coffre parallélépipédique (2L + 2l + 4h + nœud)
    const L = MathFmt.randInt(45, 65);
    const l = MathFmt.randInt(25, 38);
    const h = MathFmt.randInt(20, 32);
    const noeud = MathFmt.pick([25, 30, 35]);
    const cordageTotal = 2 * L + 2 * l + 4 * h + noeud;

    // Bourse initiale
    const bourse = facture + MathFmt.randInt(45, 95) + 0.65;
    const bourseInt = Math.ceil(bourse + 20);
    const resteBourse = Number((bourseInt - (facture + 14.35)).toFixed(2));
    const resteBourseStr = MathFmt.formatDec(resteBourse, 2);

    return [
      {
        id: `I3_VOY_1_${nbCaisses}_${prixCaisse}`,
        skillId: 'I3_ALGORITHMES_DEC',
        skillLabel: 'Palier 1/5 — Estimation du budget au port',
        storyContext: `⚓ <strong>Le Voyage — L’Expédition de Ravitaillement (Palier 1/5) :</strong> Avant de signer le bon de commande, l’intendant veut estimer le prix de <strong>${nbCaisses} caisses</strong> de biscuits à <strong>${MathFmt.formatDec(prixCaisse)} €</strong> l’unité.`,
        prompt: 'Donne un <strong>ordre de grandeur</strong> (en €) de cette dépense en arrondissant chaque nombre à l’unité ou à la dizaine la plus proche :',
        inputType: 'number',
        keypad: 'number',
        unitSuffix: '€',
        answer: [String(ogEst), MathFmt.formatInt(ogEst)],
        displayAnswer: `${MathFmt.formatInt(ogEst)} €`,
        hint: `Arrondis ${nbCaisses} à ${nbRound} et ${MathFmt.formatDec(prixCaisse)} à ${prixRound}.`,
        explanation: `<span class="math-inline">${nbCaisses} ≈ ${nbRound}</span> et <span class="math-inline">${MathFmt.formatDec(prixCaisse)} ≈ ${prixRound}</span> → <span class="math-inline">${nbRound} × ${prixRound} = <strong>${MathFmt.formatInt(ogEst)} €</strong></span>.`
      },
      {
        id: `I3_VOY_2_${totalBarils}`,
        skillId: 'I3_AUTO_DIX',
        skillLabel: 'Palier 2/5 — Pesée astucieuse des barils d’eau douce',
        storyContext: '🛢️ <strong>L’Expédition de Ravitaillement (Palier 2/5) :</strong> Quatre barils d’eau douce sont chargés à bord.',
        prompt: `Calcule astucieusement (sans poser l’opération) la masse totale (en kg) des quatre barils :<br><span class="math-inline">${b1} kg + ${b2} kg + ${b3} kg + ${b4} kg = ?</span>`,
        inputType: 'number',
        keypad: 'decimal',
        unitSuffix: 'kg',
        answer: String(totalBarils),
        displayAnswer: `${totalBarils} kg`,
        hint: `Regroupe ${b1} avec ${b3} (,3 + ,7 = 1) et ${b2} avec ${b4} (,8 + ,2 = 1) !`,
        explanation: `<span class="math-inline">(${b1} + ${b3}) + (${b2} + ${b4}) = ${m1 + shift + m3} + ${m2 + shift + m4} = <strong>${totalBarils} kg</strong></span>.`
      },
      {
        id: `I3_VOY_3_${facture}`,
        skillId: 'I3_PRIORITES',
        skillLabel: 'Palier 3/5 — Calcul de la facture d’accastillage avec remise',
        storyContext: `⛵ <strong>L’Expédition de Ravitaillement (Palier 3/5) :</strong> Le capitaine achète <strong>${qVoiles} voiles</strong> à <strong>${pVoile} €</strong> l’une et <strong>${qCordes} rouleaux de cordage</strong> à <strong>${pCorde} €</strong> l’un. Le marchand accorde une remise globale de <strong>${remise} €</strong>.`,
        prompt: `Calcule le montant final de la facture :<br><span class="math-inline">(${qVoiles} × ${pVoile} + ${qCordes} × ${pCorde}) − ${remise} = ?</span>`,
        inputType: 'number',
        keypad: 'number',
        unitSuffix: '€',
        answer: String(facture),
        displayAnswer: `${facture} €`,
        hint: 'Dans la parenthèse, effectue d’abord les deux multiplications avant de les additionner, puis retire la remise.',
        explanation: `<span class="math-inline">(${qVoiles * pVoile} + ${qCordes * pCorde}) − ${remise} = ${qVoiles * pVoile + qCordes * pCorde} − ${remise} = <strong>${facture} €</strong></span>.`
      },
      {
        id: `I3_VOY_4_${cordageTotal}`,
        skillId: 'I3_PRIORITES',
        skillLabel: 'Palier 4/5 — Cordage du coffre aux épices (modélisation 3D)',
        storyContext: `📦 <strong>L’Expédition de Ravitaillement (Palier 4/5) :</strong> Pour arrimer un coffre rectangulaire de longueur <span class="math-inline">L = ${L} cm</span>, largeur <span class="math-inline">l = ${l} cm</span> et hauteur <span class="math-inline">h = ${h} cm</span>, on l’entoure dans les deux sens (2 longueurs, 2 largeurs et 4 hauteurs) en prévoyant <strong>${noeud} cm</strong> pour le nœud.`,
        prompt: `Calcule la longueur totale de corde nécessaire (en cm) :<br><span class="math-inline">2 × ${L} + 2 × ${l} + 4 × ${h} + ${noeud} = ?</span>`,
        inputType: 'number',
        keypad: 'number',
        unitSuffix: 'cm',
        answer: String(cordageTotal),
        displayAnswer: `${cordageTotal} cm`,
        hint: 'Effectue d’abord les trois multiplications (2×L, 2×l et 4×h), puis additionne tous les morceaux.',
        explanation: `<span class="math-inline">${2 * L} + ${2 * l} + ${4 * h} + ${noeud} = <strong>${cordageTotal} cm</strong></span>.`
      },
      {
        id: `I3_VOY_5_${resteBourseStr}`,
        skillId: 'I3_ALGORITHMES_DEC',
        skillLabel: 'Palier 5/5 — Solde de la bourse du capitaine',
        storyContext: `💰 <strong>L’Expédition de Ravitaillement (Palier 5/5) :</strong> Le capitaine disposait d’une bourse de <strong>${bourseInt} €</strong>. Il règle la facture de <strong>${facture} €</strong> plus <strong>14,35 €</strong> de taxe portuaire (soit <strong>${facture + 14},35 €</strong> au total).`,
        prompt: `Pose la soustraction sur ton ardoise pour trouver combien d’argent il reste dans sa bourse :<br><span class="math-inline">${bourseInt} − ${facture + 14},35 = ?</span>`,
        inputType: 'number',
        keypad: 'decimal',
        unitSuffix: '€',
        answer: resteBourseStr,
        displayAnswer: `${resteBourseStr} €`,
        hint: `Écris ${bourseInt},00 − ${facture + 14},35 en alignant bien les virgules.`,
        explanation: `<span class="math-inline">${bourseInt},00 − ${facture + 14},35 = <strong>${resteBourseStr} €</strong></span>.`
      }
    ];
  },

  // ==========================================================================
  // ÉPREUVE 5 (BONUS) — L'ÉNIGME DU PIRATE EN 2 ACTES (Carte 16 caisses -> Code)
  // ==========================================================================
  generateStage5() {
    // Expression à priorités : N = A - B * (C + D) + E
    const C = MathFmt.randInt(3, 6);
    const D = MathFmt.randInt(2, 5);
    const B = MathFmt.randInt(3, 6);
    const E = MathFmt.randInt(4, 9);
    const A = B * (C + D) + MathFmt.randInt(18, 42);
    const targetN = A - B * (C + D) + E; // Valeur cible entre 22 et 51
    const targetStr = String(targetN);

    // 15 valeurs pièges calibrées sur les erreurs classiques de priorités
    const trapDiagMap = {};
    const addTrap = (val, diagMsg) => {
      const s = String(val);
      if (s !== targetStr && val > 0 && !trapDiagMap[s]) {
        trapDiagMap[s] = diagMsg;
      }
    };

    // Erreurs de priorité spécifiques aux nombres de l'énoncé
    addTrap((A - B) * (C + D) + E, `Piège classique ! Tu as fait la soustraction (${A} − ${B}) avant la multiplication. La multiplication est prioritaire !`);
    addTrap(A - B * C + D + E, `Attention aux parenthèses ! Tu as calculé ${B} × ${C} sans ajouter ${D} à l'intérieur des parenthèses.`);
    addTrap(A - (B * (C + D) + E), `Attention : la soustraction ne porte que sur le produit ${B} × (${C} + ${D}). Il faut ensuite ajouter ${E} (de gauche à droite) !`);
    addTrap(A + B * (C + D) + E, `Tu as additionné ${B} × (${C} + ${D}) au lieu de le soustraire à ${A} !`);
    addTrap(A - B * (C + D) - E, `Tu as soustrait ${E} à la fin au lieu de l'ajouter (+ ${E}).`);
    addTrap(A - (B + C + D) + E, `Tu as additionné ${B} + ${C} + ${D} au lieu de multiplier ${B} par (${C} + ${D}) !`);
    addTrap(targetN + 10, `Erreur de dizaine (+10) dans ton calcul mental. Vérifie ${A} − ${B * (C + D)} + ${E} sur ton ardoise.`);
    addTrap(Math.max(1, targetN - 10), `Erreur de dizaine (−10) dans ton calcul mental. Vérifie ${A} − ${B * (C + D)} + ${E} sur ton ardoise.`);

    while (Object.keys(trapDiagMap).length < 15) {
      const cand = targetN + MathFmt.pick([-14, -8, -6, -4, -2, 2, 4, 6, 8, 12, 15, 18]);
      addTrap(cand, `Ce numéro ne correspond pas au résultat de l'expression E = ${A} − ${B} × (${C} + ${D}) + ${E}. Recalcule étape par étape !`);
    }

    const allLabels = MathFmt.shuffle([targetStr, ...Object.keys(trapDiagMap).slice(0, 15)]);
    const coords = [
      [78, 56],  [215, 48], [365, 54], [510, 62],
      [68, 134], [202, 126],[345, 136],[492, 130],
      [82, 212], [225, 206],[375, 214],[515, 208],
      [74, 286], [210, 282],[358, 288],[498, 284]
    ];

    const targets = allLabels.map((lbl, idx) => ({
      id: lbl,
      label: `N° ${lbl}`,
      display: `Caisse N° ${lbl}`,
      x: coords[idx][0],
      y: coords[idx][1]
    }));

    const mapSvg = SVGTools.treasureMap({ width: 600, height: 340, targets });

    // Acte II : Code à 4 chiffres dépendant directement de targetN
    const mulTwo = targetN * 2; // 2 chiffres (44 à 102 -> garantissons < 100)
    const safeTargetN = targetN <= 49 ? targetN : targetN;
    const part1 = safeTargetN * 2;
    const subConst = MathFmt.randInt(11, 29);
    const part2 = 100 - subConst; // 2 chiffres (71 à 89)
    const part1Str = String(part1).padStart(2, '0');
    const code = `${part1Str}${part2}`;

    return [
      // ACTE I — LA CARTE (3 coups de pelle parmi 16 caisses)
      {
        id: `I3_PIR_ACT1_${targetStr}`,
        skillId: 'I3_PRIORITES',
        skillLabel: 'Énigme du Pirate · Acte I : Identifier la caisse par priorités opératoires',
        storyContext: '🏴‍☠️ <strong>La Caisse du Capitaine Morgan — Acte I : La Carte (3 coups de pelle) :</strong> Seize caisses numérotées sont dissimulées dans la crique. Calcule le numéro exact sur ton <strong>ardoise</strong> avant de cliquer !',
        prompt: `Le numéro de la caisse contenant le coffre est égal au résultat de l'expression suivante :<br>
          <div style="text-align:center; margin:10px 0;"><span class="math-inline" style="font-size:1.15rem;">E = ${A} − ${B} × (${C} + ${D}) + ${E}</span></div>
          Calcule <strong>E</strong> en respectant les priorités, puis <strong>clique sur la bonne caisse</strong> :`,
        svgHtml: mapSvg,
        inputType: 'interactive',
        answer: targetStr,
        displayAnswer: `Caisse N° ${targetStr}`,
        diagnoseTarget(clickedId) {
          return trapDiagMap[clickedId] || null;
        },
        hint: `Commence par l'intérieur des parenthèses (${C} + ${D}), puis effectue la multiplication par ${B}.`,
        progressiveHints: [
          `1) Parenthèses : <span class="math-inline">${C} + ${D} = <strong>${C + D}</strong></span>.<br>2) Multiplication : <span class="math-inline">${B} × ${C + D} = <strong>${B * (C + D)}</strong></span>.`,
          `Il reste <span class="math-inline">E = ${A} − ${B * (C + D)} + ${E} = <strong>${targetStr}</strong></span> (de gauche à droite). Clique sur la <strong>Caisse N° ${targetStr}</strong> !`
        ],
        explanation: `• Parenthèses : <span class="math-inline">${C} + ${D} = ${C + D}</span><br>
          • Multiplication : <span class="math-inline">${B} × ${C + D} = ${B * (C + D)}</span><br>
          • De gauche à droite : <span class="math-inline">${A} − ${B * (C + D)} + ${E} = <strong>${targetStr}</strong></span>.<br>
          Le coffre se trouve dans la <strong>Caisse N° ${targetStr}</strong> !`
      },
      // ACTE II — LE CADENAS DU COFFRE (3 essais)
      {
        id: `I3_PIR_ACT2_${code}`,
        skillId: 'I3_AUTO_DIX',
        skillLabel: 'Énigme du Pirate · Acte II : Calculer le code du cadenas',
        storyContext: `💰 <strong>La Caisse du Capitaine Morgan — Acte II : Le Cadenas (3 essais) :</strong> Tu as ouvert la <strong>Caisse N° ${targetStr}</strong> !`,
        prompt: `Utilise le numéro <strong>N = ${targetStr}</strong> découvert à l'Acte I pour former le <strong>code secret</strong> du cadenas en accolant les résultats de ces deux calculs :<br>
          <strong>1.</strong> Le double de N : <span class="math-inline">N × 2</span> (ou <span class="math-inline">N ÷ 0,5</span>) ;<br>
          <strong>2.</strong> Suivi de la différence : <span class="math-inline">100 − ${subConst}</span>.`,
        inputType: 'number',
        keypad: 'number',
        answer: code,
        displayAnswer: `${code} (${part1Str} suivi de ${part2})`,
        hint: `Calcule ${targetStr} × 2, puis calcule 100 − ${subConst}, et accole les deux résultats.`,
        progressiveHints: [
          `• Premier calcul : <span class="math-inline">${targetStr} × 2 = <strong>${part1Str}</strong></span>.`,
          `• Deuxième calcul : <span class="math-inline">100 − ${subConst} = <strong>${part2}</strong></span>. Accole <strong>${part1Str}</strong> et <strong>${part2}</strong> !`
        ],
        explanation: `• <span class="math-inline">${targetStr} × 2 = <strong>${part1Str}</strong></span><br>
          • <span class="math-inline">100 − ${subConst} = <strong>${part2}</strong></span><br>
          • En accolant les deux nombres, le code du cadenas est <strong>${code}</strong> !`
      }
    ];
  }
};
