/**
 * ============================================================================
 * ÎLE 3 — OPÉRATIONS (+, −, ×) ET ORDRES DE GRANDEUR
 * Programme 6ème (Cycle 3) — Standard V3 : Pioche stratifiée, Fiche Méthode,
 * Coups de pouce progressifs (2 niveaux), Ponton 4 (Choisir / Écrire / Réaliser)
 * et Énigme du Pirate en 2 actes (Carte Atoll Volcanique -> Cadenas 4 chiffres).
 * ============================================================================
 */
window.ISLANDS_DATA[3] = {
  voyageTitle: "L'Expédition de Ravitaillement du Galion",
  pirateTitle: "Les Caisses de l'Atoll : Acte I, résous l'expression à priorités pour trouver la bonne caisse (3 essais) ; Acte II, déchiffre le code à 4 chiffres (3 essais).",

  methodSheet: `
    <div style="line-height:1.7;">
      <h4 style="color:#0E7490; margin:0 0 8px;">1. Vocabulaire des opérations</h4>
      <ul style="margin:0 0 10px; padding-left:20px;">
        <li><strong>Addition :</strong> le résultat d’une addition est une <strong>somme</strong> ; les nombres additionnés sont les <strong>termes</strong>.</li>
        <li><strong>Soustraction :</strong> le résultat d’une soustraction est une <strong>différence</strong> ; les nombres sont les <strong>termes</strong>.</li>
        <li><strong>Multiplication :</strong> le résultat d’une multiplication est un <strong>produit</strong> ; les nombres multipliés sont les <strong>facteurs</strong>.</li>
      </ul>

      <h4 style="color:#0E7490; margin:14px 0 8px;">2. Priorités opératoires (règle d’or)</h4>
      <ol style="margin:0 0 10px; padding-left:20px;">
        <li>On commence toujours par les calculs entre <strong>parenthèses</strong> (en partant des plus intérieures).</li>
        <li>Ensuite, on effectue les <strong>multiplications</strong> avant les additions et les soustractions :<br>
        <span class="math-inline">4 + 5 × 3 = 4 + 15 = 19</span> (et non <span class="math-inline">9 × 3 = 27</span> !).</li>
        <li>Quand il n’y a que des additions et des soustractions, on calcule de la <strong>gauche vers la droite</strong> :<br>
        <span class="math-inline">20 − 7 + 3 = 13 + 3 = 16</span>.</li>
      </ol>

      <h4 style="color:#0E7490; margin:14px 0 8px;">3. Multiplier par 0,1 ; 0,01 ou placer la virgule</h4>
      <p style="margin:0;">• Multiplier par <span class="math-inline">0,1</span> revient à diviser par <span class="math-inline">10</span> ; multiplier par <span class="math-inline">0,01</span> revient à diviser par <span class="math-inline">100</span>.<br>
      • Dans un produit de deux nombres décimaux, le résultat a autant de <strong>chiffres après la virgule</strong> que la somme des chiffres après la virgule des deux facteurs.</p>
    </div>
  `,

  generators: {
    // ========================================================================
    // PONTON 1 — AUTOMATISMES DIRECTS (Minuteur souple 08:00, sans coup de pouce)
    // ========================================================================

    vocabulaireDirect() {
      const a = MathFmt.randInt(4, 15);
      let b = MathFmt.randInt(3, 12);
      while (b === a) b = MathFmt.randInt(3, 12);
      const bank = [
        {
          prompt: `Dans l’égalité <span class="math-inline">${a} × ${b} = ${a * b}</span>, comment appelle-t-on le nombre <strong>${a * b}</strong> ?`,
          ans: 'Le produit',
          distractors: ['La somme', 'La différence', 'Un terme'],
          expl: `Le résultat d’une multiplication est un <strong>produit</strong> (et ${a} et ${b} sont les <em>facteurs</em>).`
        },
        {
          prompt: `Dans l’égalité <span class="math-inline">${a} + ${b} = ${a + b}</span>, comment appelle-t-on les nombres <strong>${a}</strong> et <strong>${b}</strong> ?`,
          ans: 'Les termes',
          distractors: ['Les facteurs', 'Les produits', 'Les quotients'],
          expl: `Dans une addition ou une soustraction, les nombres utilisés s’appellent les <strong>termes</strong>.`
        },
        {
          prompt: `Quelle expression correspond à <em>« la <strong>somme</strong> de ${a} et de ${b} »</em> ?`,
          ans: `${a} + ${b}`,
          distractors: [`${a} × ${b}`, `${a} − ${b}`, `${b} − ${a}`],
          expl: `Une <strong>somme</strong> est le résultat d’une addition : <span class="math-inline"><strong>${a} + ${b}</strong></span>.`
        },
        {
          prompt: `Quelle expression correspond à <em>« le <strong>produit</strong> de ${a} par ${b} »</em> ?`,
          ans: `${a} × ${b}`,
          distractors: [`${a} + ${b}`, `${a} − ${b}`, `${a} ÷ ${b}`],
          expl: `Un <strong>produit</strong> est le résultat d’une multiplication : <span class="math-inline"><strong>${a} × ${b}</strong></span>.`
        }
      ];
      const item = MathFmt.pick(bank);
      return {
        id: `I3_P1_VOC_${a}_${b}_${item.ans}`,
        skillId: 'I3_VOCABULAIRE',
        skillLabel: 'Maîtriser le vocabulaire des opérations (somme, différence, produit)',
        prompt: item.prompt,
        inputType: 'choice',
        choices: MathFmt.shuffle([item.ans, ...item.distractors]),
        answer: item.ans,
        displayAnswer: item.ans,
        explanation: item.expl
      };
    },

    mulDixCentDirect() {
      const d1 = MathFmt.randInt(2, 9);
      const d2 = MathFmt.randInt(1, 9);
      const d3 = MathFmt.randInt(1, 9);
      const base = +(d1 + d2 * 0.1 + d3 * 0.01).toFixed(2);
      const baseStr = MathFmt.formatDec(base);
      const factor = MathFmt.pick([10, 100, 0.1, 0.01]);
      const factorStr = MathFmt.formatDec(factor);
      const res = Number((base * factor).toFixed(4));
      const resStr = MathFmt.formatDec(res);

      return {
        id: `I3_P1_M10_${baseStr}_${factorStr}`,
        skillId: 'I3_MUL_10_01',
        skillLabel: 'Multiplier par 10 ; 100 ; 0,1 ou 0,01',
        prompt: `Calcule mentalement :<br><span class="math-inline">${baseStr} × ${factorStr} = ?</span>`,
        inputType: 'number',
        keypad: 'decimal',
        answer: resStr,
        displayAnswer: resStr,
        explanation: `<span class="math-inline">${baseStr} × ${factorStr} = <strong>${resStr}</strong></span>.`
      };
    },

    regroupementAstucieuxDirect() {
      const isAdd = MathFmt.randInt(0, 1) === 0;
      if (isAdd) {
        const comp = MathFmt.pick([
          [3.6, 6.4], [2.7, 7.3], [4.8, 5.2], [1.9, 8.1], [6.5, 3.5]
        ]);
        const mid = MathFmt.pick([4.3, 5.7, 6.2, 7.8, 8.4]);
        const ans = MathFmt.formatDec(+(10 + mid).toFixed(1));
        return {
          id: `I3_P1_REG_ADD_${comp[0]}_${mid}`,
          skillId: 'I3_CALCUL_ASTUCIEUX',
          skillLabel: 'Regrouper astucieusement les termes d’une somme',
          prompt: `Calcule astucieusement en regroupant les termes qui se complètent :<br><span class="math-inline">${MathFmt.formatDec(comp[0])} + ${MathFmt.formatDec(mid)} + ${MathFmt.formatDec(comp[1])} = ?</span>`,
          inputType: 'number',
          keypad: 'decimal',
          answer: ans,
          displayAnswer: ans,
          explanation: `On regroupe <span class="math-inline">${MathFmt.formatDec(comp[0])} + ${MathFmt.formatDec(comp[1])} = 10</span>, puis <span class="math-inline">10 + ${MathFmt.formatDec(mid)} = <strong>${ans}</strong></span>.`
        };
      } else {
        const mid = MathFmt.randInt(7, 29);
        const ans = 100 * mid;
        return {
          id: `I3_P1_REG_MUL_${mid}`,
          skillId: 'I3_CALCUL_ASTUCIEUX',
          skillLabel: 'Regrouper astucieusement les facteurs d’un produit',
          prompt: `Calcule astucieusement en regroupant les facteurs :<br><span class="math-inline">4 × ${mid} × 25 = ?</span>`,
          inputType: 'number',
          keypad: 'number',
          answer: [String(ans), MathFmt.formatInt(ans)],
          displayAnswer: MathFmt.formatInt(ans),
          explanation: `On regroupe <span class="math-inline">4 × 25 = 100</span>, puis <span class="math-inline">100 × ${mid} = <strong>${MathFmt.formatInt(ans)}</strong></span>.`
        };
      }
    },

    prioritesSansParenthesesDirect() {
      const a = MathFmt.randInt(3, 14);
      const b = MathFmt.randInt(2, 8);
      const c = MathFmt.randInt(3, 9);
      const ans = a + b * c;
      const trap = (a + b) * c;

      return {
        id: `I3_P1_PRIO_${a}_${b}_${c}`,
        skillId: 'I3_PRIORITES',
        skillLabel: 'Appliquer la priorité de la multiplication sur l’addition',
        prompt: `Calcule en respectant les priorités opératoires :<br><span class="math-inline">${a} + ${b} × ${c} = ?</span>`,
        inputType: 'number',
        keypad: 'number',
        answer: String(ans),
        displayAnswer: String(ans),
        explanation: `La multiplication est prioritaire sur l'addition : <span class="math-inline">${a} + (${b} × ${c}) = ${a} + ${b * c} = <strong>${ans}</strong></span>.`,
        diagnose(raw) {
          if (Number(raw) === trap) {
            return `Tu as calculé de gauche à droite (<span class="math-inline">${a} + ${b} = ${a + b}</span>, puis <span class="math-inline">× ${c}</span>) ! Or la <strong>multiplication est toujours prioritaire</strong> sur l'addition.`;
          }
          return null;
        }
      };
    },

    gaucheDroiteDirect() {
      const a = MathFmt.randInt(22, 45);
      const b = MathFmt.randInt(6, 14);
      const c = MathFmt.randInt(3, 9);
      const ans = a - b + c;
      const trap = a - (b + c);

      return {
        id: `I3_P1_GD_${a}_${b}_${c}`,
        skillId: 'I3_PRIORITES',
        skillLabel: 'Calculer de gauche à droite une suite d’additions et soustractions',
        prompt: `Calcule de la gauche vers la droite :<br><span class="math-inline">${a} − ${b} + ${c} = ?</span>`,
        inputType: 'number',
        keypad: 'number',
        answer: String(ans),
        displayAnswer: String(ans),
        explanation: `Sans parenthèses, avec uniquement − et +, on calcule de la gauche vers la droite : <span class="math-inline">(${a} − ${b}) + ${c} = ${a - b} + ${c} = <strong>${ans}</strong></span>.`,
        diagnose(raw) {
          if (Number(raw) === trap) {
            return `Attention : tu as commencé par additionner ${b} + ${c} à droite ! Quand il n'y a que des + et des − sans parenthèses, on calcule toujours de la <strong>gauche vers la droite</strong>.`;
          }
          return null;
        }
      };
    },

    ordreGrandeurDirect() {
      const n1 = MathFmt.randInt(385, 418); // ~ 400
      const n2 = MathFmt.randInt(288, 315); // ~ 300
      const og = 700;

      return {
        id: `I3_P1_OG_${n1}_${n2}`,
        skillId: 'I3_ORDRE_GRANDEUR',
        skillLabel: 'Déterminer un ordre de grandeur d’une somme',
        prompt: `Quel est le meilleur <strong>ordre de grandeur</strong> de la somme <span class="math-inline">${n1} + ${n2}</span> ?`,
        inputType: 'choice',
        choices: MathFmt.shuffle(['700', '500', '900', '1 200']),
        answer: String(og),
        displayAnswer: String(og),
        explanation: `<span class="math-inline">${n1}</span> est proche de <strong>400</strong> et <span class="math-inline">${n2}</span> est proche de <strong>300</strong> : <span class="math-inline">400 + 300 = <strong>700</strong></span>.`
      };
    },

    // ========================================================================
    // PONTON 2 — APPROFONDISSEMENT & PIÈGES (2 coups de pouce progressifs)
    // ========================================================================

    traduirePhraseComplexe() {
      const a = MathFmt.randInt(4, 9);
      const b = MathFmt.randInt(3, 8);
      const c = MathFmt.randInt(2, 6);
      const ans = `(${a} + ${b}) × ${c}`;

      return {
        id: `I3_P2_TRAD_${a}_${b}_${c}`,
        skillId: 'I3_VOCABULAIRE',
        skillLabel: 'Traduire une phrase complexe par une expression avec parenthèses',
        prompt: `Quelle expression traduit la phrase :<br><em>« Le <strong>produit</strong> de la <strong>somme de ${a} et ${b}</strong> par <strong>${c}</strong> »</em> ?`,
        inputType: 'choice',
        choices: MathFmt.shuffle([
          `(${a} + ${b}) × ${c}`,
          `${a} + ${b} × ${c}`,
          `${a} × (${b} + ${c})`,
          `(${a} × ${b}) + ${c}`
        ]),
        answer: ans,
        displayAnswer: ans,
        hints: [
          'L’opération principale annoncée en premier est le <strong>produit</strong> (une multiplication ×).',
          `Le premier facteur est <em>« la somme de ${a} et ${b} »</em> : il faut mettre <span class="math-inline">(${a} + ${b})</span> entre parenthèses pour qu’elle soit calculée avant la multiplication par ${c}.`
        ],
        explanation: `Pour multiplier toute la somme <span class="math-inline">${a} + ${b}</span> par ${c}, les parenthèses sont indispensables : <span class="math-inline"><strong>(${a} + ${b}) × ${c}</strong></span>.`
      };
    },

    parenthesesEmboitees() {
      const total = MathFmt.randInt(45, 70);
      const k = MathFmt.randInt(2, 4);
      const x = MathFmt.randInt(4, 9);
      const y = MathFmt.randInt(2, 6);
      const inner = x + y;
      const prod = k * inner;
      const ans = total - prod;

      return {
        id: `I3_P2_EMB_${total}_${k}_${x}_${y}`,
        skillId: 'I3_PRIORITES',
        skillLabel: 'Calculer une expression avec parenthèses emboîtées',
        prompt: `Calcule en détaillant les étapes sur ton ardoise :<br><span class="math-inline">${total} − [${k} × (${x} + ${y})] = ?</span>`,
        inputType: 'number',
        keypad: 'number',
        answer: String(ans),
        displayAnswer: String(ans),
        hints: [
          `Commence par la parenthèse la plus intérieure : <span class="math-inline">(${x} + ${y})</span>.`,
          `Tu obtiens <span class="math-inline">${total} − [${k} × ${inner}]</span>. Calcule ensuite la multiplication entre crochets avant de soustraire à ${total}.`
        ],
        explanation: `<span class="math-inline">${total} − [${k} × (${x} + ${y})] = ${total} − [${k} × ${inner}] = ${total} − ${prod} = <strong>${ans}</strong></span>.`
      };
    },

    soustractionZerosUtiles() {
      const ent = MathFmt.randInt(14, 32);
      const dec1 = MathFmt.randInt(4, 11);
      const c1 = MathFmt.randInt(2, 8);
      const c2 = MathFmt.randInt(2, 9);
      const subVal = +(dec1 + c1 * 0.1 + c2 * 0.01).toFixed(2);
      const ans = +(ent - subVal).toFixed(2);
      const ansStr = MathFmt.formatDec(ans);
      const subStr = MathFmt.formatDec(subVal);
      const trapStr = MathFmt.formatDec(+(ent - dec1 + c1 * 0.1 + c2 * 0.01).toFixed(2));

      return {
        id: `I3_P2_SUBZ_${ent}_${subStr}`,
        skillId: 'I3_OPERATIONS_DEC',
        skillLabel: 'Poser une soustraction d’un entier et d’un décimal (zéros utiles)',
        prompt: `Pose sur ton ardoise et calcule :<br><span class="math-inline">${ent} − ${subStr} = ?</span>`,
        inputType: 'number',
        keypad: 'decimal',
        answer: ansStr,
        displayAnswer: ansStr,
        hints: [
          `Écris ${ent} avec deux zéros utiles après la virgule (<span class="math-inline">${ent},00</span>) pour bien aligner les virgules.`,
          `N’oublie pas les retenues : tu soustrais ${c2} centièmes à 0 centième (10 − ${c2}), puis avance colonne par colonne.`
        ],
        explanation: `En posant <span class="math-inline">${ent},00 − ${subStr}</span> avec les retenues, on obtient <strong>${ansStr}</strong>.`,
        diagnose(raw) {
          if (MathFmt.normalize(raw) === MathFmt.normalize(trapStr)) {
            return `Piège classique ! Tu as soustrait les parties entières (${ent} − ${dec1}) et recopié directement <strong>,${c1}${c2}</strong> derrière sans le soustraire à ,00 !`;
          }
          return null;
        }
      };
    },

    placementVirguleProduit() {
      const a = MathFmt.randInt(23, 47);
      const b = MathFmt.randInt(14, 36);
      const prodInt = a * b;
      const prodFmt = MathFmt.formatInt(prodInt);
      const aDec = +(a / 10).toFixed(1);
      const bDec = +(b / 100).toFixed(2);
      const ans = +(prodInt / 1000).toFixed(3);
      const ansStr = MathFmt.formatDec(ans);

      return {
        id: `I3_P2_VIRG_${a}_${b}`,
        skillId: 'I3_OPERATIONS_DEC',
        skillLabel: 'Placer la virgule dans un produit de nombres décimaux',
        prompt: `Sachant que <span class="math-inline">${a} × ${b} = ${prodFmt}</span>, déduis sans poser l'opération la valeur exacte de :<br><span class="math-inline">${MathFmt.formatDec(aDec)} × ${MathFmt.formatDec(bDec)} = ?</span>`,
        inputType: 'number',
        keypad: 'decimal',
        answer: ansStr,
        displayAnswer: ansStr,
        hints: [
          `Compte le nombre de chiffres après la virgule dans chaque facteur : <strong>1</strong> dans ${MathFmt.formatDec(aDec)} et <strong>2</strong> dans ${MathFmt.formatDec(bDec)}.`,
          `Il y a au total <span class="math-inline">1 + 2 = <strong>3 chiffres</strong></span> après la virgule dans le résultat ${prodFmt}.`
        ],
        explanation: `${MathFmt.formatDec(aDec)} a 1 décimale et ${MathFmt.formatDec(bDec)} en a 2 : le produit a donc <span class="math-inline">1 + 2 = 3</span> chiffres après la virgule → <strong>${ansStr}</strong>.`
      };
    },

    detectionErreurOrdreGrandeur() {
      const bank = [
        { a: '19,8', b: '4,9', ra: 20, rb: 5, right: '97,02', wrongs: ['9,702', '970,2', '24,7'] },
        { a: '39,6', b: '5,1', ra: 40, rb: 5, right: '201,96', wrongs: ['20,196', '2 019,6', '44,7'] },
        { a: '29,7', b: '9,8', ra: 30, rb: 10, right: '291,06', wrongs: ['29,106', '2 910,6', '39,5'] },
        { a: '49,5', b: '4,2', ra: 50, rb: 4, right: '207,9', wrongs: ['20,79', '2 079', '53,7'] }
      ];
      const item = MathFmt.pick(bank);
      const og = item.ra * item.rb;
      return {
        id: `I3_P2_OG_ERR_${item.a}_${item.b}`,
        skillId: 'I3_ORDRE_GRANDEUR',
        skillLabel: 'Contrôler la vraisemblance d’un produit par ordre de grandeur',
        prompt: `Un élève a calculé <span class="math-inline">${item.a} × ${item.b}</span> et hésite entre quatre résultats. Grâce à un <strong>ordre de grandeur</strong>, lequel est le seul plausible ?`,
        inputType: 'choice',
        choices: MathFmt.shuffle([item.right, ...item.wrongs]),
        answer: item.right,
        displayAnswer: item.right,
        hints: [
          `Remplace ${item.a} par ${item.ra} et ${item.b} par ${item.rb} pour obtenir un ordre de grandeur mental.`,
          `${item.ra} × ${item.rb} = ${og} : le résultat exact doit être proche de ${og}.`
        ],
        explanation: `<span class="math-inline">${item.a} ≈ ${item.ra}</span> et <span class="math-inline">${item.b} ≈ ${item.rb}</span>. Comme <span class="math-inline">${item.ra} × ${item.rb} = ${og}</span>, le seul résultat plausible est <strong>${item.right}</strong>.`
      };
    },

    multiplicationAstucieuseDecimaux() {
      const k = MathFmt.randInt(13, 37);
      const isHalf = MathFmt.randInt(0, 1) === 0;
      if (isHalf) {
        const even = k * 2;
        return {
          id: `I3_P2_AST05_${even}`,
          skillId: 'I3_CALCUL_ASTUCIEUX',
          skillLabel: 'Calculer astucieusement un produit avec 0,5 ou 2,5',
          prompt: `Calcule astucieusement (sans poser) :<br><span class="math-inline">${even} × 0,5 = ?</span>`,
          inputType: 'number',
          keypad: 'number',
          answer: String(k),
          displayAnswer: String(k),
          hints: [
            'Multiplier un nombre par 0,5 revient à en prendre la moitié (÷ 2).',
            `La moitié de ${even} est <span class="math-inline">${even} ÷ 2 = <strong>${k}</strong></span>.`
          ],
          explanation: `Multiplier par <span class="math-inline">0,5</span> revient à diviser par 2 : <span class="math-inline">${even} ÷ 2 = <strong>${k}</strong></span>.`
        };
      } else {
        const ans = k * 10;
        return {
          id: `I3_P2_AST25_${k}`,
          skillId: 'I3_CALCUL_ASTUCIEUX',
          skillLabel: 'Calculer astucieusement un produit avec 0,5 ou 2,5',
          prompt: `Calcule astucieusement en regroupant deux facteurs :<br><span class="math-inline">2,5 × ${k} × 4 = ?</span>`,
          inputType: 'number',
          keypad: 'number',
          answer: String(ans),
          displayAnswer: String(ans),
          hints: [
            'Regroupe d’abord les deux facteurs décimal et entier qui donnent 10.',
            `<span class="math-inline">2,5 × 4 = 10</span>, puis multiplie par ${k}.`
          ],
          explanation: `<span class="math-inline">(2,5 × 4) × ${k} = 10 × ${k} = <strong>${ans}</strong></span>.`
        };
      }
    },

    programmeCalculExpression() {
      const start = MathFmt.randInt(5, 12);
      const add = MathFmt.randInt(3, 8);
      const mul = MathFmt.randInt(3, 6);
      const sub = MathFmt.randInt(4, 15);
      const ans = (start + add) * mul - sub;

      return {
        id: `I3_P2_PROG_${start}_${add}_${mul}_${sub}`,
        skillId: 'I3_PRIORITES',
        skillLabel: 'Exécuter un programme de calcul à plusieurs étapes',
        prompt: `Applique ce programme de calcul au nombre de départ <strong>${start}</strong> :<br>
          <em>• Choisir un nombre ;<br>
          • Ajouter ${add} ;<br>
          • Multiplier le résultat obtenu par ${mul} ;<br>
          • Soustraire ${sub}.</em><br>
          Quel nombre final obtient-on ?`,
        inputType: 'number',
        keypad: 'number',
        answer: String(ans),
        displayAnswer: String(ans),
        hints: [
          `Étape 1 : ajoute ${add} à ${start} (<span class="math-inline">${start} + ${add} = ${start + add}</span>).`,
          `Étape 2 : multiplie ce résultat (${start + add}) par ${mul}, puis soustrais ${sub}.`
        ],
        explanation: `<span class="math-inline">(${start} + ${add}) × ${mul} − ${sub} = ${start + add} × ${mul} − ${sub} = ${(start + add) * mul} − ${sub} = <strong>${ans}</strong></span>.`
      };
    },

    piegePrioriteParentheses() {
      const a = MathFmt.randInt(6, 15);
      const b = MathFmt.randInt(2, 7);
      const c = MathFmt.randInt(3, 6);
      const ans = (a - b) * c;

      return {
        id: `I3_P2_PAR_${a}_${b}_${c}`,
        skillId: 'I3_PRIORITES',
        skillLabel: 'Respecter la priorité des parenthèses sur la multiplication',
        prompt: `Calcule :<br><span class="math-inline">(${a} − ${b}) × ${c} = ?</span>`,
        inputType: 'number',
        keypad: 'number',
        answer: String(ans),
        displayAnswer: String(ans),
        hints: [
          'Les parenthèses rendent la soustraction prioritaire sur la multiplication.',
          `Calcule d’abord <span class="math-inline">${a} − ${b} = ${a - b}</span>, puis multiplie par ${c}.`
        ],
        explanation: `<span class="math-inline">(${a} − ${b}) × ${c} = ${a - b} × ${c} = <strong>${ans}</strong></span>.`
      };
    }
  },

  generateStage1() {
    const g = this.generators;
    return [
      g.vocabulaireDirect.bind(g),
      g.mulDixCentDirect.bind(g),
      g.regroupementAstucieuxDirect.bind(g),
      g.prioritesSansParenthesesDirect.bind(g),
      g.gaucheDroiteDirect.bind(g),
      g.ordreGrandeurDirect.bind(g)
    ];
  },

  generateStage2() {
    const g = this.generators;
    return [
      g.traduirePhraseComplexe.bind(g),
      g.parenthesesEmboitees.bind(g),
      g.soustractionZerosUtiles.bind(g),
      g.placementVirguleProduit.bind(g),
      g.detectionErreurOrdreGrandeur.bind(g),
      g.multiplicationAstucieuseDecimaux.bind(g),
      g.programmeCalculExpression.bind(g),
      g.piegePrioriteParentheses.bind(g)
    ];
  },

  generateSpiralPool(count) {
    const g = this.generators;
    const fns = [
      g.vocabulaireDirect, g.mulDixCentDirect, g.prioritesSansParenthesesDirect,
      g.traduirePhraseComplexe, g.soustractionZerosUtiles, g.placementVirguleProduit,
      g.multiplicationAstucieuseDecimaux
    ];
    return App.buildStratifiedDeck(fns.map(fn => fn.bind(g)), count);
  },

  // ==========================================================================
  // PONTON 4 — LE VOYAGE : RAVITAILLEMENT DU GALION & COFFRE 3D FICELÉ
  // (Choisir le calcul / Réaliser le calcul affiché / Écrire le calcul)
  // ==========================================================================
  generateStage4() {
    // Données de la commande
    const nbCaisses = MathFmt.pick([5, 6, 8]);
    const prixCaisse = MathFmt.pick([19.8, 29.9, 39.8]); // proche de 20, 30 ou 40
    const prixCaisseRound = Math.round(prixCaisse);
    const prixCaisseStr = MathFmt.formatDec(prixCaisse, 2);

    const nbBarils = MathFmt.pick([10, 12, 15]);
    const prixBaril = MathFmt.pick([9.9, 14.8, 19.9]); // proche de 10, 15 ou 20
    const prixBarilRound = Math.round(prixBaril);
    const prixBarilStr = MathFmt.formatDec(prixBaril, 2);

    const estTotal = nbCaisses * prixCaisseRound + nbBarils * prixBarilRound;
    const exactTotal = +(nbCaisses * prixCaisse + nbBarils * prixBaril).toFixed(2);
    const exactTotalStr = MathFmt.formatDec(exactTotal);

    // Données parasites du bon de commande
    const quaiNum = MathFmt.randInt(4, 14);
    const tonnageGalion = MathFmt.randInt(240, 380);

    // Dimensions distinctes du coffre aux épices ficelé en croix (en cm)
    const L = MathFmt.randInt(55, 75);
    const l = MathFmt.randInt(35, 48);
    const h = MathFmt.randInt(22, 32);
    const noeud = MathFmt.randInt(14, 20);
    const cordeTotal = 2 * L + 2 * l + 4 * h + noeud;

    const orderBox = `
      <div style="background:#FFFBEB; border:1.5px solid #D97706; border-radius:10px; padding:10px 12px; margin:8px 0; font-size:0.9rem; color:#132A3E;">
        <strong>📜 Bon de commande — Galion <em>Le Neptune</em> (Quai n°${quaiNum} · Jauge ${tonnageGalion} tx) :</strong><br>
        • <strong>${nbCaisses} caisses</strong> de biscuits de mer à <strong>${prixCaisseStr} €</strong> la caisse<br>
        • <strong>${nbBarils} barils</strong> d'eau douce à <strong>${prixBarilStr} €</strong> le baril
      </div>
    `;

    // Schéma isométrique SVG du coffre aux épices ficelé en croix
    const chestSvg = `
      <svg viewBox="0 0 460 225" width="100%" style="max-width:460px;" xmlns="http://www.w3.org/2000/svg">
        <!-- Face gauche (largeur l) -->
        <polygon points="85,95 165,140 165,198 85,153" fill="#B45309" stroke="#451A03" stroke-width="2"/>
        <!-- Face avant (longueur L) -->
        <polygon points="165,140 345,105 345,163 165,198" fill="#D97706" stroke="#451A03" stroke-width="2"/>
        <!-- Couvercle (dessus) -->
        <polygon points="85,95 265,60 345,105 165,140" fill="#FBBF24" stroke="#451A03" stroke-width="2"/>
        <!-- Ruban rouge sens longueur (passe devant h, dessus L, derrière h, dessous L) -->
        <line x1="125" y1="117.5" x2="305" y2="82.5" stroke="#DC2626" stroke-width="5"/>
        <line x1="125" y1="117.5" x2="125" y2="175.5" stroke="#DC2626" stroke-width="5"/>
        <line x1="305" y1="82.5" x2="305" y2="140.5" stroke="#DC2626" stroke-width="3" stroke-dasharray="5,4" opacity="0.65"/>
        <!-- Ruban rouge sens largeur (passe gauche h, dessus l, droite h, dessous l) -->
        <line x1="175" y1="77.5" x2="255" y2="122.5" stroke="#DC2626" stroke-width="5"/>
        <line x1="255" y1="122.5" x2="255" y2="180.5" stroke="#DC2626" stroke-width="5"/>
        <line x1="175" y1="77.5" x2="175" y2="135.5" stroke="#DC2626" stroke-width="3" stroke-dasharray="5,4" opacity="0.65"/>
        <!-- Nœud sur le dessus -->
        <circle cx="215" cy="100" r="8" fill="#B91C1C" stroke="#FFFFFF" stroke-width="2"/>
        <ellipse cx="204" cy="94" rx="9" ry="5" transform="rotate(-25 204 94)" fill="none" stroke="#DC2626" stroke-width="3"/>
        <ellipse cx="226" cy="95" rx="9" ry="5" transform="rotate(25 226 95)" fill="none" stroke="#DC2626" stroke-width="3"/>
        <!-- Cotations -->
        <text x="268" y="196" text-anchor="middle" font-family="Lexend, sans-serif" font-size="13" font-weight="800" fill="#132A3E">L = ${L} cm</text>
        <text x="108" y="188" text-anchor="middle" font-family="Lexend, sans-serif" font-size="13" font-weight="800" fill="#132A3E">l = ${l} cm</text>
        <text x="385" y="138" text-anchor="middle" font-family="Lexend, sans-serif" font-size="13" font-weight="800" fill="#0E7490">h = ${h} cm</text>
        <rect x="148" y="16" width="134" height="22" rx="6" fill="#FEE2E2" stroke="#DC2626" stroke-width="1.2"/>
        <text x="215" y="31" text-anchor="middle" font-family="Lexend, sans-serif" font-size="12" font-weight="800" fill="#991B1B">Nœud : ${noeud} cm</text>
      </svg>
    `;

    const rightChoiceP2 = `${nbCaisses} × ${prixCaisseStr} + ${nbBarils} × ${prixBarilStr}`;

    return [
      // PALIER 1 : Ordre de grandeur de la commande
      {
        id: `I3_VOY_1_${estTotal}`,
        skillId: 'I3_ORDRE_GRANDEUR',
        skillLabel: 'Palier 1/5 — Estimer le montant par ordre de grandeur',
        storyContext: '⛵ <strong>Le Voyage — Ravitaillement du Galion (Palier 1/5) :</strong> Avant de sortir sa bourse, le capitaine veut une estimation rapide du coût total.',
        prompt: `${orderBox}Donne un <strong>ordre de grandeur</strong> (en €) du montant total de cette commande en arrondissant chaque prix à l'entier le plus proche :`,
        inputType: 'number',
        keypad: 'number',
        unitSuffix: '€',
        answer: String(estTotal),
        displayAnswer: `${estTotal} € (${nbCaisses} × ${prixCaisseRound} + ${nbBarils} × ${prixBarilRound})`,
        hints: [
          `Ignore le numéro de quai (${quaiNum}) et la jauge (${tonnageGalion} tx). Arrondis ${prixCaisseStr} € à <strong>${prixCaisseRound} €</strong> et ${prixBarilStr} € à <strong>${prixBarilRound} €</strong>.`,
          `Calcule <span class="math-inline">${nbCaisses} × ${prixCaisseRound} + ${nbBarils} × ${prixBarilRound}</span>.`
        ],
        explanation: `<span class="math-inline">${nbCaisses} × ${prixCaisseRound} + ${nbBarils} × ${prixBarilRound} = ${nbCaisses * prixCaisseRound} + ${nbBarils * prixBarilRound} = <strong>${estTotal} €</strong></span>.`
      },

      // PALIER 2 : Modalité A — CHOISIR LE BON CALCUL
      {
        id: `I3_VOY_2_${exactTotalStr}`,
        skillId: 'I3_PRIORITES',
        skillLabel: 'Palier 2/5 — Choisir le bon calcul du montant exact',
        storyContext: '🧾 <strong>Ravitaillement du Galion (Palier 2/5) :</strong> L’intendant doit établir la facture exacte avant remise.',
        prompt: `${orderBox}Parmi ces quatre expressions, <strong>choisis le bon calcul</strong> qui donne le montant exact total de la commande :`,
        inputType: 'choice',
        choices: MathFmt.shuffle([
          rightChoiceP2,
          `(${nbCaisses} + ${nbBarils}) × (${prixCaisseStr} + ${prixBarilStr})`,
          `${nbCaisses} + ${prixCaisseStr} × ${nbBarils} + ${prixBarilStr}`,
          `${nbCaisses} × ${prixCaisseStr} + ${nbBarils} × ${quaiNum}`
        ]),
        answer: rightChoiceP2,
        displayAnswer: rightChoiceP2,
        hints: [
          'Calcule séparément le prix des caisses (quantité × prix unitaire) et celui des barils, puis additionne les deux.',
          `Les ${nbCaisses} caisses coûtent <span class="math-inline">${nbCaisses} × ${prixCaisseStr}</span> et les ${nbBarils} barils coûtent <span class="math-inline">${nbBarils} × ${prixBarilStr}</span>.`
        ],
        explanation: `On multiplie chaque quantité par son prix unitaire puis on additionne : <span class="math-inline"><strong>${rightChoiceP2}</strong></span>.`
      },

      // PALIER 3 : Modalité C — RÉALISER LE CALCUL AFFICHÉ
      {
        id: `I3_VOY_3_${exactTotalStr}_CALC`,
        skillId: 'I3_OPERATIONS_DEC',
        skillLabel: 'Palier 3/5 — Réaliser le calcul affiché',
        storyContext: '💰 <strong>Ravitaillement du Galion (Palier 3/5) :</strong> L’expression validée s’affiche ci-dessous.',
        prompt: `Réalise le calcul affiché sur ton ardoise pour trouver le montant exact de la facture (en €) :<br><span class="math-inline">${rightChoiceP2} = ?</span>`,
        inputType: 'number',
        keypad: 'decimal',
        unitSuffix: '€',
        answer: exactTotalStr,
        displayAnswer: `${exactTotalStr} €`,
        hints: [
          `Calcule d'abord les deux produits prioritaires : <span class="math-inline">${nbCaisses} × ${prixCaisseStr}</span> et <span class="math-inline">${nbBarils} × ${prixBarilStr}</span>.`,
          `<span class="math-inline">${MathFmt.formatDec(+(nbCaisses * prixCaisse).toFixed(2))} + ${MathFmt.formatDec(+(nbBarils * prixBaril).toFixed(2))} = <strong>${exactTotalStr} €</strong></span>.`
        ],
        explanation: `<span class="math-inline">${MathFmt.formatDec(+(nbCaisses * prixCaisse).toFixed(2))} + ${MathFmt.formatDec(+(nbBarils * prixBaril).toFixed(2))} = <strong>${exactTotalStr} €</strong></span>.`
      },

      // PALIER 4 : Modalité B — ÉCRIRE LE CALCUL À FAIRE (Coffre 3D ficelé)
      {
        id: `I3_VOY_4_${L}_${l}_${h}_${noeud}`,
        skillId: 'I3_VOCABULAIRE',
        skillLabel: 'Palier 4/5 — Écrire le calcul de la longueur de corde (coffre 3D)',
        storyContext: '📦 <strong>Ravitaillement du Galion (Palier 4/5) :</strong> On arrime le coffre aux épices en faisant le tour complet dans le sens de la longueur <strong>et</strong> dans le sens de la largeur, plus le nœud.',
        prompt: `Observe le schéma ci-dessous (attention au nombre de morceaux verticaux de hauteur <strong>h</strong> !).<br><strong>Écris le calcul à faire</strong> (avec les signes opératoires, sans le calculer) pour obtenir la longueur totale de corde (en cm) :`,
        svgHtml: chestSvg,
        inputType: 'expression',
        keypad: 'expression',
        mustContain: [String(L), String(l), String(h), String(noeud)],
        answer: `2 × ${L} + 2 × ${l} + 4 × ${h} + ${noeud}`,
        displayAnswer: `2 × ${L} + 2 × ${l} + 4 × ${h} + ${noeud}`,
        hints: [
          'Compte chaque morceau de ruban rouge : dessus + dessous dans la longueur (2 × L), dessus + dessous dans la largeur (2 × l), et les arêtes verticales !',
          `Il y a <strong>4 hauteurs</strong> verticales (2 pour le tour en longueur et 2 pour le tour en largeur) : écris <span class="math-inline">2 × ${L} + 2 × ${l} + 4 × ${h} + ${noeud}</span>.`
        ],
        explanation: `Le ruban passe <strong>2 fois</strong> sur la longueur (${L} cm), <strong>2 fois</strong> sur la largeur (${l} cm) et <strong>4 fois</strong> sur la hauteur (${h} cm), plus le nœud (${noeud} cm) : <span class="math-inline"><strong>2 × ${L} + 2 × ${l} + 4 × ${h} + ${noeud}</strong></span>.`
      },

      // PALIER 5 : Modalité C — RÉALISER LE CALCUL AFFICHÉ
      {
        id: `I3_VOY_5_${cordeTotal}`,
        skillId: 'I3_PRIORITES',
        skillLabel: 'Palier 5/5 — Réaliser le calcul final de cordage',
        storyContext: '🪢 <strong>Ravitaillement du Galion (Palier 5/5) :</strong> Effectue maintenant le calcul de longueur de corde affiché.',
        prompt: `Réalise le calcul affiché en respectant les priorités opératoires (en cm) :<br><span class="math-inline">2 × ${L} + 2 × ${l} + 4 × ${h} + ${noeud} = ?</span>`,
        svgHtml: chestSvg,
        inputType: 'number',
        keypad: 'number',
        unitSuffix: 'cm',
        answer: String(cordeTotal),
        displayAnswer: `${cordeTotal} cm`,
        hints: [
          `Effectue d'abord les trois multiplications : <span class="math-inline">2 × ${L} = ${2 * L}</span>, <span class="math-inline">2 × ${l} = ${2 * l}</span> et <span class="math-inline">4 × ${h} = ${4 * h}</span>.`,
          `Additionne ensuite : <span class="math-inline">${2 * L} + ${2 * l} + ${4 * h} + ${noeud} = <strong>${cordeTotal}</strong></span>.`
        ],
        explanation: `<span class="math-inline">${2 * L} + ${2 * l} + ${4 * h} + ${noeud} = <strong>${cordeTotal} cm</strong></span> de corde sont nécessaires.`
      }
    ];
  },

  // ==========================================================================
  // ÉPREUVE 5 (BONUS) — L'ÉNIGME DU PIRATE EN 2 ACTES (Atoll Volcanique)
  // ==========================================================================
  generateStage5() {
    const A = MathFmt.randInt(12, 24);
    const B = MathFmt.randInt(3, 6);
    const C = MathFmt.randInt(9, 14);
    const D = MathFmt.randInt(3, 6);
    const targetNum = A + B * (C - D); // ex: 18 + 4 * (11 - 5) = 42

    // Génération des 15 valeurs pièges avec diagnostics précis
    const trapMap = {};
    const addTrap = (val, msg) => {
      if (val > 0 && val !== targetNum && !trapMap[val]) trapMap[val] = msg;
    };

    addTrap((A + B) * (C - D), `Tu as additionné ${A} + ${B} avant de multiplier ! La multiplication par ${B} est prioritaire sur l'addition.`);
    addTrap(A + B * C - D, `Tu as ignoré les parenthèses autour de (${C} − ${D}) : il faut soustraire ${D} à ${C} avant de multiplier par ${B} !`);
    addTrap((A + B) * C - D, `Tu as calculé de gauche à droite en ignorant les parenthèses et la priorité de la multiplication.`);
    addTrap(A + B + (C - D), `Attention au signe × devant la parenthèse : on multiplie ${B} par (${C} − ${D}), on ne les additionne pas !`);
    addTrap(A + B * (C + D), `Dans la parenthèse, c'est une soustraction (${C} − ${D}) et non une addition !`);

    while (Object.keys(trapMap).length < 15) {
      const r = targetNum + MathFmt.pick([-15, -12, -9, -7, -4, -3, 3, 4, 6, 8, 11, 14, 17, 21]);
      addTrap(r, `Vérifie chaque étape sur ton ardoise : d'abord la parenthèse (${C} − ${D} = ${C - D}), puis le produit ${B} × ${C - D}, enfin + ${A}.`);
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
      display: `Caisse N°${num}`,
      x: coords[idx][0],
      y: coords[idx][1]
    }));

    const mapSvg = SVGTools.treasureMap({ theme: 3, width: 600, height: 340, targets });

    const doublePart = String(targetNum * 2).padStart(2, '0');
    const compPart = String(100 - targetNum).padStart(2, '0');
    const code = `${doublePart}${compPart}`;

    return [
      // ACTE I : Identifier la caisse sur la carte (3 coups de pelle)
      {
        id: `I3_PIR_ACT1_${targetNum}`,
        skillId: 'I3_PRIORITES',
        skillLabel: 'Énigme du Pirate · Acte I : Résoudre une expression à priorités',
        storyContext: '🏴‍☠️ <strong>Les Caisses de l’Atoll — Acte I : La Carte (3 coups de pelle) :</strong> Seize caisses numérotées sont échouées sur le lagon volcanique. Calcule l’expression sur ton <strong>ardoise</strong> avant de cliquer !',
        prompt: `Le numéro de la caisse contenant le coffre est égal au résultat de l'expression suivante :<br>
          <span class="math-inline">${A} + ${B} × (${C} − ${D})</span><br>
          Clique sur la bonne caisse sur la carte :`,
        svgHtml: mapSvg,
        inputType: 'interactive',
        answer: String(targetNum),
        displayAnswer: `Caisse N°${targetNum}`,
        diagnoseTarget(clickedId) {
          return trapMap[Number(clickedId)] || null;
        },
        hint: `Commence obligatoirement par le calcul entre parenthèses : (${C} − ${D}).`,
        progressiveHints: [
          `La parenthèse donne <span class="math-inline">${C} − ${D} = <strong>${C - D}</strong></span>. Il reste à calculer <span class="math-inline">${A} + ${B} × ${C - D}</span> en respectant la priorité de la multiplication !`,
          `<span class="math-inline">${B} × ${C - D} = ${B * (C - D)}</span>, puis <span class="math-inline">${A} + ${B * (C - D)} = <strong>${targetNum}</strong></span>. Clique sur la <strong>Caisse N°${targetNum}</strong> !`
        ],
        explanation: `1) Parenthèse : <span class="math-inline">${C} − ${D} = ${C - D}</span>.<br>
          2) Multiplication prioritaire : <span class="math-inline">${B} × ${C - D} = ${B * (C - D)}</span>.<br>
          3) Addition : <span class="math-inline">${A} + ${B * (C - D)} = <strong>${targetNum}</strong></span> (Caisse N°${targetNum}).`
      },

      // ACTE II : Déverrouiller le cadenas à 4 chiffres (3 essais)
      {
        id: `I3_PIR_ACT2_${code}`,
        skillId: 'I3_VOCABULAIRE',
        skillLabel: 'Énigme du Pirate · Acte II : Déverrouiller le cadenas à 4 chiffres',
        storyContext: `💰 <strong>Les Caisses de l’Atoll — Acte II : Le Cadenas (3 essais) :</strong> Tu as ouvert la <strong>Caisse N°${targetNum}</strong> !`,
        prompt: `Utilise le numéro <strong>${targetNum}</strong> découvert à l'Acte I pour composer le <strong>code à 4 chiffres</strong> du cadenas en accolant :<br>
          <strong>1.</strong> Le <strong>produit</strong> de <strong>${targetNum}</strong> par <strong>2</strong> ;<br>
          <strong>2.</strong> Suivi de la <strong>différence</strong> entre <strong>100</strong> et <strong>${targetNum}</strong>.`,
        inputType: 'number',
        keypad: 'number',
        answer: code,
        displayAnswer: `${code} (${targetNum} × 2 = ${doublePart} et 100 − ${targetNum} = ${compPart})`,
        hint: `Le produit de ${targetNum} par 2 est ${targetNum} × 2, et la différence entre 100 et ${targetNum} est 100 − ${targetNum}.`,
        progressiveHints: [
          `Calcule d'abord <span class="math-inline">${targetNum} × 2 = <strong>${doublePart}</strong></span>.`,
          `Calcule ensuite <span class="math-inline">100 − ${targetNum} = <strong>${compPart}</strong></span>. Accole <strong>${doublePart}</strong> et <strong>${compPart}</strong> !`
        ],
        explanation: `• Produit de ${targetNum} par 2 : <span class="math-inline">${targetNum} × 2 = <strong>${doublePart}</strong></span>.<br>
          • Différence entre 100 et ${targetNum} : <span class="math-inline">100 − ${targetNum} = <strong>${compPart}</strong></span>.<br>
          Le code secret du cadenas est <strong>${code}</strong> !`
      }
    ];
  }
};
