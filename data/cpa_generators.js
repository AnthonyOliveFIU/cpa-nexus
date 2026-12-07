/* ==========================================================================
   CPA Nexus — Parametric CPA Question & TBS Generator Engine
   Generates thousands of fresh, non-repeating AICPA-style MCQs and TBSs
   across FAR, AUD, REG, BAR, ISC, and TCP with verified math & distractors.
   ========================================================================== */

(() => {
  "use strict";

  const COMPANIES = [
    "Harbor Logistics", "Summit Manufacturing", "Beacon Retail", "Vanguard Corp.",
    "Crestview Holdings", "OakRidge Industries", "Sterling Dynamics", "Pinecrest Corp.",
    "Atlas Freight", "Meridian Medical", "Cobalt Systems", "Granite Construction",
    "Riverstone Supply", "Northstar Bio", "Cascadia Foods", "Redwood Tech",
    "Linden Aerospace", "Silverline Energy", "Keystone Partners", "Horizon Fabrics"
  ];

  const PEOPLE = [
    "Elena", "Marcus", "Sophia", "Devon", "Priya", "Liam", "Clara", "Noah",
    "Maya", "Jordan", "Owen", "Hannah", "Lucas", "Nadia", "Ethan", "Tara"
  ];

  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const randInt = (min, max, step = 1) => {
    const count = Math.floor((max - min) / step) + 1;
    return min + Math.floor(Math.random() * count) * step;
  };
  const fmt$ = (n) => {
    const rounded = Math.round(n);
    const abs = Math.abs(rounded).toLocaleString("en-US");
    return rounded < 0 ? `-$${abs}` : `$${abs}`;
  };
  const fmtPct = (n, dec = 2) => `${Number(n).toFixed(dec)}%`;
  const round2 = (n) => Math.round(n * 100) / 100;

  function buildMcqOptions(correctText, candidates, fallbackGenerator) {
    const seen = new Set([correctText]);
    const distractors = [];

    for (const c of candidates) {
      if (c && !seen.has(c)) {
        seen.add(c);
        distractors.push(c);
        if (distractors.length === 3) break;
      }
    }

    let guard = 0;
    while (distractors.length < 3 && guard < 30) {
      guard += 1;
      const alt = fallbackGenerator(guard);
      if (alt && !seen.has(alt)) {
        seen.add(alt);
        distractors.push(alt);
      }
    }

    const pool = [
      { text: correctText, isCorrect: true },
      ...distractors.slice(0, 3).map((text) => ({ text, isCorrect: false }))
    ];

    // Fisher-Yates shuffle
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }

    return {
      options: pool.map((p) => p.text),
      answerIndex: pool.findIndex((p) => p.isCorrect)
    };
  }

  /* ===================== PARAMETRIC MCQ GENERATORS ===================== */
  const MCQ_GENERATORS = {
    /* ---------- FAR ---------- */
    "far-conceptual-framework": () => {
      const co = pick(COMPANIES);
      const opLoss = randInt(120000, 480000, 20000);
      const carry = randInt(1200000, 2400000, 100000);
      const fvLessCost = carry - randInt(150000, 450000, 25000);
      const impLoss = carry - fvLessCost;
      const taxRate = pick([20, 21, 25]);
      const preTax = opLoss + impLoss;
      const afterTax = Math.round(preTax * (1 - taxRate / 100));
      const { options, answerIndex } = buildMcqOptions(
        fmt$(afterTax),
        [
          fmt$(preTax),
          fmt$(Math.round(opLoss * (1 - taxRate / 100))),
          fmt$(Math.round(impLoss * (1 - taxRate / 100)))
        ],
        (k) => fmt$(afterTax + k * 25000)
      );
      return {
        id: `gen-far-discops-${opLoss}-${impLoss}-${taxRate}`,
        section: "FAR",
        unitId: "far-conceptual-framework",
        blueprint: "Area I — Discontinued Operations (ASC 205-20)",
        stem: `In Year 2, ${co} committed to sell a major division qualifying as a strategic shift under ASC 205-20. The division incurred a pre-tax operating loss of ${fmt$(opLoss)}, and its carrying amount of ${fmt$(carry)} exceeded fair value less costs to sell of ${fmt$(fvLessCost)} at Dec 31. With a ${taxRate}% tax rate, what discontinued operations loss is reported net of tax on ${co}'s Year 2 income statement?`,
        options,
        answerIndex,
        citation: "ASC 205-20-45-3",
        explanation: `Pre-tax discontinued loss = Operating loss (${fmt$(opLoss)}) + Impairment write-down (${fmt$(carry)} - ${fmt$(fvLessCost)} = ${fmt$(impLoss)}) = ${fmt$(preTax)}. Net of ${taxRate}% tax: ${fmt$(preTax)} × ${(1 - taxRate / 100).toFixed(2)} = ${fmt$(afterTax)}.`
      };
    },

    "far-cash-flows": () => {
      const co = pick(COMPANIES);
      const ni = randInt(240000, 650000, 10000);
      const depr = randInt(35000, 95000, 5000);
      const gain = randInt(10000, 45000, 5000);
      const incAr = randInt(15000, 55000, 5000);
      const decAp = randInt(8000, 32000, 4000);
      const cfo = ni + depr - gain - incAr - decAp;
      const { options, answerIndex } = buildMcqOptions(
        fmt$(cfo),
        [
          fmt$(ni + depr + gain - incAr - decAp),
          fmt$(ni + depr - gain + incAr - decAp),
          fmt$(ni + depr - gain - incAr + decAp)
        ],
        (k) => fmt$(cfo + k * 12000)
      );
      return {
        id: `gen-far-cfo-${ni}-${depr}-${gain}-${incAr}-${decAp}`,
        section: "FAR",
        unitId: "far-cash-flows",
        blueprint: "Area I — Statement of Cash Flows (ASC 230)",
        stem: `During the current year, ${co} reported Net Income of ${fmt$(ni)}, depreciation expense of ${fmt$(depr)}, a ${fmt$(gain)} gain on selling equipment, an increase in Accounts Receivable of ${fmt$(incAr)}, and a decrease in Accounts Payable of ${fmt$(decAp)}. Under the indirect method, what is net cash provided by operating activities?`,
        options,
        answerIndex,
        citation: "ASC 230-10-45-28",
        explanation: `CFO = ${fmt$(ni)} (NI) + ${fmt$(depr)} (Depr) - ${fmt$(gain)} (Gain) - ${fmt$(incAr)} (Inc in A/R) - ${fmt$(decAp)} (Dec in A/P) = ${fmt$(cfo)}.`
      };
    },

    "far-revenue-asc606": () => {
      const co = pick(COMPANIES);
      const ssp1 = randInt(120000, 300000, 30000);
      const ssp2 = Math.round(ssp1 / 3);
      const totalSsp = ssp1 + ssp2; // ratio 3:1
      const price = Math.round(totalSsp * pick([0.8, 0.85, 0.9]));
      const alloc1 = Math.round(price * 0.75);
      const alloc2 = price - alloc1;
      const yr1Rev = alloc1 + Math.round(alloc2 / 2);
      const { options, answerIndex } = buildMcqOptions(
        fmt$(yr1Rev),
        [
          fmt$(price),
          fmt$(alloc1),
          fmt$(Math.round(price / 2))
        ],
        (k) => fmt$(yr1Rev + k * 15000)
      );
      return {
        id: `gen-far-606-${ssp1}-${price}`,
        section: "FAR",
        unitId: "far-revenue-asc606",
        blueprint: "Area III — Revenue Recognition (ASC 606)",
        stem: `On Jan 1, Year 1, ${co} bundles an enterprise software license (SSP ${fmt$(ssp1)}, delivered at Jan 1 point in time) with a 24-month maintenance contract (SSP ${fmt$(ssp2)}, delivered evenly over Years 1–2) for a total transaction price of ${fmt$(price)}. How much total revenue should ${co} recognize in Year 1?`,
        options,
        answerIndex,
        citation: "ASC 606-10-32-28",
        explanation: `Total SSP = ${fmt$(totalSsp)} (75% license / 25% maintenance). Allocated price: License = ${fmt$(alloc1)} (100% recognized Year 1) + Maintenance = ${fmt$(alloc2)} × 1/2 (${fmt$(Math.round(alloc2 / 2))} in Year 1) = ${fmt$(yr1Rev)}.`
      };
    },

    "far-inventory-cecl": () => {
      const co = pick(COMPANIES);
      const grossAr = randInt(600000, 1400000, 100000);
      const begAllow = randInt(12000, 30000, 3000);
      const writeOffs = randInt(8000, 20000, 2000);
      const recoveries = randInt(2000, 6000, 1000);
      const reqEnd = randInt(28000, 64000, 4000);
      const unadjAllow = begAllow - writeOffs + recoveries;
      const exp = reqEnd - unadjAllow;
      const { options, answerIndex } = buildMcqOptions(
        fmt$(exp),
        [
          fmt$(reqEnd),
          fmt$(reqEnd - begAllow),
          fmt$(reqEnd - (begAllow - writeOffs))
        ],
        (k) => fmt$(exp + k * 4000)
      );
      return {
        id: `gen-far-cecl-${grossAr}-${begAllow}-${writeOffs}-${recoveries}-${reqEnd}`,
        section: "FAR",
        unitId: "far-inventory-cecl",
        blueprint: "Area II — Credit Losses / CECL (ASC 326)",
        stem: `${co} began Year 2 with an Allowance for Credit Losses credit balance of ${fmt$(begAllow)}. During Year 2, ${co} wrote off ${fmt$(writeOffs)} of uncollectible accounts and collected ${fmt$(recoveries)} on accounts previously written off. At Dec 31, Year 2 (Gross A/R ${fmt$(grossAr)}), CECL aging estimates required ending Allowance at ${fmt$(reqEnd)}. What Credit Loss Expense must ${co} record for Year 2?`,
        options,
        answerIndex,
        citation: "ASC 326-20-30-1",
        explanation: `Unadjusted ending Allowance = ${fmt$(begAllow)} - ${fmt$(writeOffs)} + ${fmt$(recoveries)} = ${fmt$(unadjAllow)} credit. Required ending Allowance = ${fmt$(reqEnd)} -> Credit Loss Expense = ${fmt$(reqEnd)} - ${fmt$(unadjAllow)} = ${fmt$(exp)}.`
      };
    },

    "far-ppe-impairment": () => {
      const co = pick(COMPANIES);
      const carry = randInt(400000, 950000, 50000);
      const undisc = carry - randInt(20000, 90000, 10000);
      const fv = undisc - randInt(40000, 110000, 10000);
      const loss = carry - fv;
      const { options, answerIndex } = buildMcqOptions(
        fmt$(loss),
        [
          fmt$(carry - undisc),
          fmt$(undisc - fv),
          "$0"
        ],
        (k) => fmt$(loss + k * 15000)
      );
      return {
        id: `gen-far-imp-${carry}-${undisc}-${fv}`,
        section: "FAR",
        unitId: "far-ppe-impairment",
        blueprint: "Area II — Long-Lived Asset Impairment (ASC 360)",
        stem: `${co} tests held-for-use factory equipment with a carrying value of ${fmt$(carry)} for impairment. Expected undiscounted future net cash flows total ${fmt$(undisc)}, and discounted present value / fair value equals ${fmt$(fv)}. What impairment loss should ${co} recognize?`,
        options,
        answerIndex,
        citation: "ASC 360-10-35-17",
        explanation: `Step 1 Recoverability Test: Carrying Value (${fmt$(carry)}) > Undiscounted Cash Flows (${fmt$(undisc)}), so impairment exists. Step 2 Measurement: Impairment Loss = Carrying Value (${fmt$(carry)}) - Fair Value (${fmt$(fv)}) = ${fmt$(loss)}.`
      };
    },

    "far-investments-equity": () => {
      const co = pick(COMPANIES);
      const pct = pick([25, 30, 40]);
      const initCost = randInt(300000, 700000, 50000);
      const ni = randInt(120000, 320000, 20000);
      const div = randInt(40000, 100000, 20000);
      const deprExcess = randInt(4000, 16000, 2000);
      const shareNi = Math.round((ni * pct) / 100);
      const shareDiv = Math.round((div * pct) / 100);
      const endBal = initCost + shareNi - shareDiv - deprExcess;
      const { options, answerIndex } = buildMcqOptions(
        fmt$(endBal),
        [
          fmt$(initCost + shareNi - shareDiv),
          fmt$(initCost + shareNi - deprExcess),
          fmt$(initCost + shareNi + shareDiv - deprExcess)
        ],
        (k) => fmt$(endBal + k * 10000)
      );
      return {
        id: `gen-far-eqmeth-${pct}-${initCost}-${ni}-${div}-${deprExcess}`,
        section: "FAR",
        unitId: "far-investments-equity",
        blueprint: "Area II — Equity Method Investments (ASC 323)",
        stem: `On Jan 1, ${co} paid ${fmt$(initCost)} for ${pct}% of Investee Corp. (significant influence). During the year, Investee reported Net Income of ${fmt$(ni)} and paid total cash dividends of ${fmt$(div)}. ${co}'s share of annual amortization on fair-value-over-book depreciable asset step-ups was ${fmt$(deprExcess)}. What is ${co}'s Dec 31 ending Equity Method investment balance?`,
        options,
        answerIndex,
        citation: "ASC 323-10-35",
        explanation: `Ending Balance = ${fmt$(initCost)} + (${pct}% × ${fmt$(ni)} = ${fmt$(shareNi)}) - (${pct}% × ${fmt$(div)} = ${fmt$(shareDiv)}) - ${fmt$(deprExcess)} excess depreciation = ${fmt$(endBal)}.`
      };
    },

    "far-leases-asc842": () => {
      const co = pick(COMPANIES);
      const pv = randInt(200000, 600000, 50000);
      const rate = pick([6, 7, 8, 9]);
      const pmt = Math.round(pv * 0.24);
      const interest = Math.round(pv * (rate / 100));
      const principal = pmt - interest;
      const endLiab = pv - principal;
      const { options, answerIndex } = buildMcqOptions(
        fmt$(endLiab),
        [
          fmt$(pv - pmt),
          fmt$(pv + interest),
          fmt$(pv - interest)
        ],
        (k) => fmt$(endLiab + k * 5000)
      );
      return {
        id: `gen-far-lease-${pv}-${rate}-${pmt}`,
        section: "FAR",
        unitId: "far-leases-asc842",
        blueprint: "Area III — Lessee Lease Liability (ASC 842)",
        stem: `On Jan 1, Year 1, ${co} entered a 5-year finance lease with annual year-end payments of ${fmt$(pmt)} and an initial Lease Liability of ${fmt$(pv)} discounted at ${rate}%. Immediately after making the Dec 31, Year 1 payment, what is ${co}'s ending Lease Liability?`,
        options,
        answerIndex,
        citation: "ASC 842-20-35-1",
        explanation: `Year 1 Interest = ${fmt$(pv)} × ${rate}% = ${fmt$(interest)}. Principal reduction = ${fmt$(pmt)} - ${fmt$(interest)} = ${fmt$(principal)}. Ending Lease Liability = ${fmt$(pv)} - ${fmt$(principal)} = ${fmt$(endLiab)}.`
      };
    },

    "far-bonds-equity": () => {
      const co = pick(COMPANIES);
      const face = randInt(400000, 1000000, 100000);
      const callPct = pick([102, 103, 104]);
      const reaq = Math.round((face * callPct) / 100);
      const unamortPrem = randInt(12000, 48000, 4000);
      const issueCost = randInt(3000, 9000, 2000);
      const netCarry = face + unamortPrem - issueCost;
      const diff = netCarry - reaq;
      const label = diff >= 0 ? `${fmt$(diff)} gain` : `${fmt$(Math.abs(diff))} loss`;
      const { options, answerIndex } = buildMcqOptions(
        label,
        [
          diff >= 0 ? `${fmt$(diff)} loss` : `${fmt$(Math.abs(diff))} gain`,
          `${fmt$(Math.abs(face - reaq))} loss`,
          `${fmt$(Math.abs(face + unamortPrem - reaq))} ${face + unamortPrem >= reaq ? "gain" : "loss"}`
        ],
        (k) => `${fmt$(Math.abs(diff) + k * 4000)} loss`
      );
      return {
        id: `gen-far-bondext-${face}-${callPct}-${unamortPrem}-${issueCost}`,
        section: "FAR",
        unitId: "far-bonds-equity",
        blueprint: "Area II — Early Extinguishment of Debt (ASC 470-50)",
        stem: `${co} retired ${fmt$(face)} face value bonds early at ${callPct} (${fmt$(reaq)}). On the retirement date, the bonds carried an unamortized premium of ${fmt$(unamortPrem)} and unamortized bond issue costs of ${fmt$(issueCost)}. What extinguishment gain or loss does ${co} recognize?`,
        options,
        answerIndex,
        citation: "ASC 470-50-40-2",
        explanation: `Net Carrying Value = Face (${fmt$(face)}) + Unamortized Premium (${fmt$(unamortPrem)}) - Unamortized Issue Costs (${fmt$(issueCost)}) = ${fmt$(netCarry)}. Compare to Reacquisition Price (${fmt$(reaq)}) -> ${label}.`
      };
    },

    "far-income-taxes": () => {
      const co = pick(COMPANIES);
      const gaap = randInt(300000, 700000, 50000);
      const muni = randInt(10000, 40000, 5000);
      const macrsExcess = randInt(30000, 80000, 10000);
      const warrantyExcess = randInt(10000, 30000, 5000);
      const rate = pick([20, 21, 25]);
      const taxable = gaap - muni - macrsExcess + warrantyExcess;
      const currTax = Math.round(taxable * (rate / 100));
      const { options, answerIndex } = buildMcqOptions(
        fmt$(currTax),
        [
          fmt$(Math.round((gaap - muni) * (rate / 100))),
          fmt$(Math.round((gaap - muni - macrsExcess - warrantyExcess) * (rate / 100))),
          fmt$(Math.round(gaap * (rate / 100)))
        ],
        (k) => fmt$(currTax + k * 4500)
      );
      return {
        id: `gen-far-tax-${gaap}-${muni}-${macrsExcess}-${warrantyExcess}-${rate}`,
        section: "FAR",
        unitId: "far-income-taxes",
        blueprint: "Area III — Accounting for Income Taxes (ASC 740)",
        stem: `${co} reports Year 1 GAAP pre-tax income of ${fmt$(gaap)}, which includes ${fmt$(muni)} of tax-exempt municipal bond interest. Tax depreciation (MACRS) exceeded GAAP depreciation by ${fmt$(macrsExcess)}, and GAAP warranty expense accrued exceeded cash claims paid by ${fmt$(warrantyExcess)}. At an enacted ${rate}% tax rate, what is ${co}'s Current Income Tax Payable?`,
        options,
        answerIndex,
        citation: "ASC 740-10-30",
        explanation: `Taxable Income = ${fmt$(gaap)} - ${fmt$(muni)} (Muni) - ${fmt$(macrsExcess)} (Excess Tax Depr) + ${fmt$(warrantyExcess)} (Excess Warranty Accrual) = ${fmt$(taxable)}. Current Tax Payable = ${rate}% × ${fmt$(taxable)} = ${fmt$(currTax)}.`
      };
    },

    "far-nfp-gov": () => {
      const propTax = randInt(2500000, 6000000, 250000);
      const grant = randInt(300000, 900000, 50000);
      const bondProceeds = randInt(1000000, 3000000, 250000);
      const transferIn = randInt(100000, 350000, 25000);
      const totalRev = propTax + grant;
      const { options, answerIndex } = buildMcqOptions(
        fmt$(totalRev),
        [
          fmt$(totalRev + bondProceeds),
          fmt$(totalRev + transferIn),
          fmt$(totalRev + bondProceeds + transferIn)
        ],
        (k) => fmt$(totalRev + k * 75000)
      );
      return {
        id: `gen-far-gov-${propTax}-${grant}-${bondProceeds}-${transferIn}`,
        section: "FAR",
        unitId: "far-nfp-gov",
        blueprint: "Area III — Governmental Modified Accrual Revenues",
        stem: `During the fiscal year, a municipality's General Fund levied and collected ${fmt$(propTax)} in property taxes, earned ${fmt$(grant)} in unrestricted federal operating grants, received a ${fmt$(transferIn)} interfund operating transfer in, and issued ${fmt$(bondProceeds)} in long-term general obligation bonds (received in Capital Projects Fund). What total General Fund REVENUES are reported under modified accrual?`,
        options,
        answerIndex,
        citation: "GASB Codification 1600",
        explanation: `General Fund Revenues = Property Taxes (${fmt$(propTax)}) + Unrestricted Grants (${fmt$(grant)}) = ${fmt$(totalRev)}. Interfund transfers and bond proceeds are classified as Other Financing Sources, not revenues.`
      };
    },

    /* ---------- AUD ---------- */
    "aud-audit-risk": () => {
      const co = pick(COMPANIES);
      const ar = pick([2, 3, 4, 5, 6]);
      const ir = pick([40, 50, 60, 75, 80, 90, 100]);
      const cr = pick([25, 40, 50, 60, 80]);
      const rmm = (ir * cr) / 100;
      const dr = round2((ar / rmm) * 100);
      const { options, answerIndex } = buildMcqOptions(
        fmtPct(dr, 1),
        [
          fmtPct(round2((ar * rmm) / 100), 1),
          fmtPct(rmm, 1),
          fmtPct(round2((ar / ir) * 100), 1)
        ],
        (k) => fmtPct(dr + k * 3.5, 1)
      );
      return {
        id: `gen-aud-arm-${ar}-${ir}-${cr}`,
        section: "AUD",
        unitId: "aud-audit-risk",
        blueprint: "Area II — Audit Risk Model (AU-C 200)",
        stem: `For the audit of ${co}, the engagement team sets acceptable Audit Risk (AR) at ${ar}%, assesses Inherent Risk (IR) at ${ir}%, and assesses Control Risk (CR) at ${cr}% for Accounts Receivable. Using the audit risk model, what is the implied acceptable Detection Risk (DR)?`,
        options,
        answerIndex,
        citation: "AU-C 200.A40",
        explanation: `RMM = IR × CR = ${ir}% × ${cr}% = ${rmm}%. Detection Risk = AR / RMM = ${ar}% / ${rmm}% = ${fmtPct(dr, 1)}.`
      };
    },

    "aud-substantive-procedures": () => {
      const co = pick(COMPANIES);
      const stratumBv = randInt(2000000, 5000000, 500000);
      const sampleBv = randInt(200000, 500000, 50000);
      const sampleErr = randInt(8000, 24000, 2000);
      const auditedSample = sampleBv - sampleErr;
      const ratio = stratumBv / sampleBv;
      const projected = Math.round(sampleErr * ratio);
      const known = randInt(5000, 20000, 2500);
      const combined = projected + known;
      const { options, answerIndex } = buildMcqOptions(
        fmt$(combined),
        [
          fmt$(projected),
          fmt$(sampleErr + known),
          fmt$(projected - known)
        ],
        (k) => fmt$(combined + k * 10000)
      );
      return {
        id: `gen-aud-ratio-${stratumBv}-${sampleBv}-${sampleErr}-${known}`,
        section: "AUD",
        unitId: "aud-substantive-procedures",
        blueprint: "Area III — Substantive Ratio Projection (AU-C 530)",
        stem: `Auditing ${co}'s Accounts Receivable, the team verified 100% of key accounts and found ${fmt$(known)} of known overstatement. In the remaining ${fmt$(stratumBv)} stratum, a sample with book value ${fmt$(sampleBv)} had an audited value of ${fmt$(auditedSample)}. Using ratio projection (ignoring sampling risk allowance), what is the TOTAL combined known plus projected overstatement?`,
        options,
        answerIndex,
        citation: "AU-C 530.13",
        explanation: `Sample misstatement = ${fmt$(sampleBv)} - ${fmt$(auditedSample)} = ${fmt$(sampleErr)}. Projected misstatement = ${fmt$(sampleErr)} × (${fmt$(stratumBv)} / ${fmt$(sampleBv)}) = ${fmt$(projected)}. Total combined = ${fmt$(projected)} + ${fmt$(known)} known = ${fmt$(combined)}.`
      };
    },

    "aud-audit-sampling": () => {
      const co = pick(COMPANIES);
      const tol = pick([4, 5, 6]);
      const sampleDev = tol - 1.5;
      const upperDev = tol + pick([1.5, 2.0, 2.5]);
      const correct = "Do not rely on the control as planned; increase assessed control risk and expand substantive testing";
      const { options, answerIndex } = buildMcqOptions(
        correct,
        [
          `Rely on the control because the ${sampleDev}% sample deviation rate is below the ${tol}% tolerable rate`,
          "Reduce the allowance for sampling risk to zero and accept the control",
          "Issue an immediate disclaimer of opinion on the financial statements"
        ],
        (k) => `Option ${k}`
      );
      return {
        id: `gen-aud-attr-${tol}-${upperDev}`,
        section: "AUD",
        unitId: "aud-audit-sampling",
        blueprint: "Area III — Attribute Sampling Evaluation (AU-C 530)",
        stem: `In a test of controls over ${co}'s vendor disbursement approvals, the auditor establishes a ${tol}.0% tolerable deviation rate. Attribute sample testing produces a ${sampleDev}% sample deviation rate and a ${upperDev}% upper deviation rate (including allowance for sampling risk). What should the auditor conclude?`,
        options,
        answerIndex,
        citation: "AU-C 530.14",
        explanation: `Always compare the UPPER deviation rate (${upperDev}%)—not the raw sample deviation rate (${sampleDev}%)—against the tolerable deviation rate (${tol}.0%). Since ${upperDev}% > ${tol}.0%, planned control reliance cannot be supported.`
      };
    },

    "aud-modified-reports": () => {
      const scenarios = [
        {
          issue: "a material GAAP departure in inventory valuation that is confined to inventory and NOT pervasive",
          ans: "Qualified opinion ('Except for')",
          cite: "AU-C 705.08"
        },
        {
          issue: "a material GAAP departure in consolidating subsidiaries that is BOTH material AND pervasive",
          ans: "Adverse opinion",
          cite: "AU-C 705.09"
        },
        {
          issue: "an inability to obtain sufficient appropriate audit evidence on a single patent (material, NOT pervasive)",
          ans: "Qualified opinion ('Except for')",
          cite: "AU-C 705.08"
        },
        {
          issue: "a client-imposed scope limitation preventing verification of cash, receivables, and inventory (material AND pervasive)",
          ans: "Disclaimer of opinion",
          cite: "AU-C 705.10"
        }
      ];
      const sc = pick(scenarios);
      const co = pick(COMPANIES);
      const { options, answerIndex } = buildMcqOptions(
        sc.ans,
        [
          "Qualified opinion ('Except for')",
          "Adverse opinion",
          "Disclaimer of opinion",
          "Unmodified opinion with an Emphasis-of-Matter paragraph"
        ],
        (k) => `Opinion ${k}`
      );
      return {
        id: `gen-aud-op-${sc.ans.slice(0, 6)}-${co.slice(0, 4)}-${Math.floor(Math.random() * 900)}`,
        section: "AUD",
        unitId: "aud-modified-reports",
        blueprint: "Area IV — Modifications to the Auditor's Opinion (AU-C 705)",
        stem: `During the audit of ${co}, the CPA identifies ${sc.issue}. Which audit opinion is required under AU-C 705?`,
        options,
        answerIndex,
        citation: sc.cite,
        explanation: `AU-C 705 matrix: Material + Not Pervasive (either GAAP departure or scope limitation) = Qualified opinion. Material + Pervasive GAAP departure = Adverse. Material + Pervasive scope limitation = Disclaimer.`
      };
    },

    /* ---------- REG ---------- */
    "reg-individual-agi": () => {
      const p = pick(PEOPLE);
      const wages = randInt(80000, 140000, 10000);
      const corpInt = randInt(2000, 8000, 1000);
      const muniInt = randInt(2000, 5000, 500);
      const hsa = randInt(2000, 4000, 500);
      const stuLoan = pick([1500, 2000, 2500]);
      const agi = wages + corpInt - hsa - stuLoan;
      const { options, answerIndex } = buildMcqOptions(
        fmt$(agi),
        [
          fmt$(agi + muniInt),
          fmt$(wages + corpInt),
          fmt$(agi - muniInt)
        ],
        (k) => fmt$(agi + k * 2500)
      );
      return {
        id: `gen-reg-agi-${wages}-${corpInt}-${muniInt}-${hsa}-${stuLoan}`,
        section: "REG",
        unitId: "reg-individual-agi",
        blueprint: "Area IV — Individual Gross Income & AGI",
        stem: `${p} (Single) earned ${fmt$(wages)} in W-2 wages, ${fmt$(corpInt)} in corporate bond interest, and ${fmt$(muniInt)} in municipal bond interest. ${p} contributed ${fmt$(hsa)} to an eligible HSA and paid ${fmt$(stuLoan)} in qualifying student loan interest (below MAGI phaseouts). What is ${p}'s Adjusted Gross Income (AGI)?`,
        options,
        answerIndex,
        citation: "IRC §§ 61, 62, 103",
        explanation: `Gross Income = ${fmt$(wages)} + ${fmt$(corpInt)} = ${fmt$(wages + corpInt)} (muni interest is excluded). Subtract For-AGI deductions (${fmt$(hsa)} HSA + ${fmt$(stuLoan)} student loan interest) -> AGI = ${fmt$(agi)}.`
      };
    },

    "reg-qbi-deduction": () => {
      const p = pick(PEOPLE);
      const qbi = randInt(160000, 260000, 20000);
      const taxInc = randInt(110000, 150000, 10000); // below QBI*1 and below threshold
      const tent20 = Math.round(qbi * 0.2);
      const cap20 = Math.round(taxInc * 0.2);
      const { options, answerIndex } = buildMcqOptions(
        fmt$(cap20),
        [
          fmt$(tent20),
          fmt$(Math.round((qbi - taxInc) * 0.2)),
          "$0"
        ],
        (k) => fmt$(cap20 + k * 4000)
      );
      return {
        id: `gen-reg-qbi-${qbi}-${taxInc}`,
        section: "REG",
        unitId: "reg-qbi-deduction",
        blueprint: "Area IV — QBI Deduction Taxable Income Cap (§ 199A)",
        stem: `${p} (Single) operates a qualified non-SSTB sole proprietorship earning ${fmt$(qbi)} of QBI ($0 W-2 wages). After deductions, ${p}'s ordinary taxable income before the QBI deduction is ${fmt$(taxInc)} (below the § 199A threshold). What is ${p}'s § 199A QBI deduction?`,
        options,
        answerIndex,
        citation: "IRC § 199A(a)–(b)",
        explanation: `Below the threshold, W-2 limits do not apply, so 20% × QBI = ${fmt$(tent20)}. However, § 199A caps the deduction at 20% of ordinary taxable income: 20% × ${fmt$(taxInc)} = ${fmt$(cap20)}.`
      };
    },

    "reg-cost-recovery-property": () => {
      const co = pick(COMPANIES);
      const oldBasis = randInt(220000, 460000, 20000);
      const newFv = oldBasis + randInt(100000, 280000, 20000);
      const cashBoot = randInt(20000, 80000, 10000);
      const realized = newFv + cashBoot - oldBasis;
      const recognized = Math.min(realized, cashBoot);
      const newBasis = oldBasis - cashBoot + recognized;
      const correct = `Gain ${fmt$(recognized)}; New Basis ${fmt$(newBasis)}`;
      const { options, answerIndex } = buildMcqOptions(
        correct,
        [
          `Gain ${fmt$(realized)}; New Basis ${fmt$(newFv)}`,
          `Gain $0; New Basis ${fmt$(oldBasis - cashBoot)}`,
          `Gain ${fmt$(recognized)}; New Basis ${fmt$(newFv)}`
        ],
        (k) => `Gain ${fmt$(recognized + k * 10000)}; New Basis ${fmt$(newBasis)}`
      );
      return {
        id: `gen-reg-1031-${oldBasis}-${newFv}-${cashBoot}`,
        section: "REG",
        unitId: "reg-cost-recovery-property",
        blueprint: "Area III — Section 1031 Like-Kind Exchange",
        stem: `In a qualifying § 1031 like-kind exchange, ${co} exchanges a commercial warehouse (Adjusted Basis ${fmt$(oldBasis)}) for a replacement commercial building worth ${fmt$(newFv)} plus ${fmt$(cashBoot)} cash boot. What is ${co}'s recognized gain and the adjusted basis of the new building?`,
        options,
        answerIndex,
        citation: "IRC § 1031(b) & (d)",
        explanation: `Realized Gain = (${fmt$(newFv)} + ${fmt$(cashBoot)}) - ${fmt$(oldBasis)} = ${fmt$(realized)}. Recognized Gain = lesser(${fmt$(realized)}, ${fmt$(cashBoot)} boot) = ${fmt$(recognized)}. New Basis = Old Basis (${fmt$(oldBasis)}) - Boot (${fmt$(cashBoot)}) + Gain (${fmt$(recognized)}) = ${fmt$(newBasis)}.`
      };
    },

    "reg-ccorp-351": () => {
      const co = pick(COMPANIES);
      const opInc = randInt(120000, 300000, 20000);
      const opExp = randInt(70000, 140000, 10000);
      const divs = randInt(30000, 80000, 10000);
      const tiPre = opInc - opExp + divs;
      const drd = Math.round(divs * 0.5);
      const { options, answerIndex } = buildMcqOptions(
        fmt$(drd),
        [
          fmt$(Math.round(divs * 0.65)),
          fmt$(Math.round(tiPre * 0.5)),
          fmt$(divs)
        ],
        (k) => fmt$(drd + k * 5000)
      );
      return {
        id: `gen-reg-drd-${opInc}-${opExp}-${divs}`,
        section: "REG",
        unitId: "reg-ccorp-351",
        blueprint: "Area V — Corporate Dividends-Received Deduction",
        stem: `${co} (a C corporation owning 12% of Payor Corp.) reports ${fmt$(opInc)} of operating revenue, ${fmt$(opExp)} of operating deductions, and ${fmt$(divs)} in dividends from Payor Corp. (Taxable Income before DRD = ${fmt$(tiPre)}). What is ${co}'s Dividends-Received Deduction (50% tier)?`,
        options,
        answerIndex,
        citation: "IRC § 243(a) & § 246(b)",
        explanation: `Tentative DRD (<20% owned) = 50% × ${fmt$(divs)} = ${fmt$(drd)}. Taxable Income cap = 50% × ${fmt$(tiPre)} = ${fmt$(Math.round(tiPre * 0.5))}. Because ${fmt$(drd)} is below the cap (and creates no NOL), full ${fmt$(drd)} is deductible.`
      };
    },

    "reg-scorp-basis": () => {
      const p = pick(PEOPLE);
      const begStock = randInt(15000, 40000, 5000);
      const directLoan = randInt(10000, 25000, 5000);
      const bankGuarantee = randInt(50000, 150000, 25000);
      const lossShare = begStock + directLoan + randInt(10000, 25000, 5000);
      const maxDed = begStock + directLoan;
      const { options, answerIndex } = buildMcqOptions(
        fmt$(maxDed),
        [
          fmt$(begStock),
          fmt$(lossShare),
          fmt$(maxDed + bankGuarantee)
        ],
        (k) => fmt$(maxDed + k * 5000)
      );
      return {
        id: `gen-reg-scorp-${begStock}-${directLoan}-${bankGuarantee}-${lossShare}`,
        section: "REG",
        unitId: "reg-scorp-basis",
        blueprint: "Area V — S Corporation Stock & Debt Basis (§ 1366(d))",
        stem: `${p} owns 50% of Ridge S Corp. with Jan 1 stock basis of ${fmt$(begStock)}. Ridge owes ${p} ${fmt$(directLoan)} on a direct shareholder promissory note and owes a bank ${fmt$(bankGuarantee)} personally guaranteed by ${p}. If ${p}'s K-1 share of ordinary loss is ${fmt$(lossShare)}, how much loss clears the § 1366(d) basis limit?`,
        options,
        answerIndex,
        citation: "IRC § 1366(d)(1)",
        explanation: `S corp shareholders obtain debt basis ONLY from direct shareholder loans (${fmt$(directLoan)}), NEVER from guaranteeing third-party bank debt (${fmt$(bankGuarantee)}). Deductible loss = ${fmt$(begStock)} stock + ${fmt$(directLoan)} direct loan = ${fmt$(maxDed)}.`
      };
    },

    "reg-partnership-basis": () => {
      const p = pick(PEOPLE);
      const cash = randInt(20000, 50000, 5000);
      const propBasis = randInt(40000, 90000, 10000);
      const ordInc = randInt(20000, 60000, 10000);
      const dist = randInt(10000, 30000, 5000);
      const debtShare = randInt(15000, 45000, 5000);
      const endBasis = cash + propBasis + ordInc - dist + debtShare;
      const { options, answerIndex } = buildMcqOptions(
        fmt$(endBasis),
        [
          fmt$(endBasis - debtShare),
          fmt$(cash + propBasis + ordInc + dist + debtShare),
          fmt$(endBasis - ordInc)
        ],
        (k) => fmt$(endBasis + k * 5000)
      );
      return {
        id: `gen-reg-pbasis-${cash}-${propBasis}-${ordInc}-${dist}-${debtShare}`,
        section: "REG",
        unitId: "reg-partnership-basis",
        blueprint: "Area V — Partnership Outside Basis (§ 705 / § 752)",
        stem: `${p} enters Horizon GP by contributing ${fmt$(cash)} cash and equipment (Adjusted Basis ${fmt$(propBasis)}, FMV ${fmt$(propBasis + 30000)}). During Year 1, ${p}'s K-1 allocates ${fmt$(ordInc)} of ordinary income, ${p} receives a ${fmt$(dist)} cash distribution, and ${p}'s share of year-end partnership recourse debt is ${fmt$(debtShare)}. What is ${p}'s ending outside basis?`,
        options,
        answerIndex,
        citation: "IRC §§ 705, 722, 752",
        explanation: `Outside Basis = ${fmt$(cash)} + ${fmt$(propBasis)} (carryover basis) + ${fmt$(ordInc)} (income) - ${fmt$(dist)} (cash dist) + ${fmt$(debtShare)} (share of debt) = ${fmt$(endBasis)}.`
      };
    },

    /* ---------- BAR ---------- */
    "bar-financial-ratios": () => {
      const co = pick(COMPANIES);
      const npm = pick([6, 8, 10, 12]);
      const ato = pick([1.25, 1.5, 2.0]);
      const em = pick([1.5, 2.0, 2.5]);
      const roe = round2(npm * ato * em);
      const { options, answerIndex } = buildMcqOptions(
        fmtPct(roe, 1),
        [
          fmtPct(round2(npm * ato), 1),
          fmtPct(round2(npm * em), 1),
          fmtPct(round2((npm * ato) / em), 1)
        ],
        (k) => fmtPct(roe + k * 3.0, 1)
      );
      return {
        id: `gen-bar-dupont-${npm}-${ato}-${em}`,
        section: "BAR",
        unitId: "bar-financial-ratios",
        blueprint: "Area I — DuPont Return on Equity",
        stem: `${co} reports a Net Profit Margin of ${npm}%, Total Asset Turnover of ${ato.toFixed(2)}x, and an Equity Multiplier (Assets / Equity) of ${em.toFixed(1)}x. Using the DuPont decomposition, what is ${co}'s Return on Equity (ROE)?`,
        options,
        answerIndex,
        citation: "AICPA BAR Blueprint — Financial Analysis",
        explanation: `DuPont ROE = Net Profit Margin (${npm}%) × Asset Turnover (${ato.toFixed(2)}) × Equity Multiplier (${em.toFixed(1)}) = ${fmtPct(roe, 1)}.`
      };
    },

    "bar-cvp-breakeven": () => {
      const co = pick(COMPANIES);
      const price = randInt(80, 160, 20);
      const vc = Math.round(price * pick([0.5, 0.6]));
      const cm = price - vc;
      const fixed = cm * randInt(1500, 3500, 500);
      const taxRate = pick([20, 25]);
      const afterTaxProfit = cm * randInt(800, 1600, 200) * (1 - taxRate / 100);
      const preTaxProfit = Math.round(afterTaxProfit / (1 - taxRate / 100));
      const reqUnits = Math.round((fixed + preTaxProfit) / cm);
      const { options, answerIndex } = buildMcqOptions(
        `${reqUnits.toLocaleString("en-US")} units`,
        [
          `${Math.round((fixed + afterTaxProfit) / cm).toLocaleString("en-US")} units`,
          `${Math.round(fixed / cm).toLocaleString("en-US")} units`,
          `${Math.round((fixed + preTaxProfit) / price).toLocaleString("en-US")} units`
        ],
        (k) => `${(reqUnits + k * 400).toLocaleString("en-US")} units`
      );
      return {
        id: `gen-bar-cvp-${price}-${vc}-${fixed}-${taxRate}-${afterTaxProfit}`,
        section: "BAR",
        unitId: "bar-cvp-breakeven",
        blueprint: "Area I — CVP After-Tax Target Profit",
        stem: `${co} sells its flagship unit for ${fmt$(price)} with variable cost of ${fmt$(vc)}/unit, fixed costs of ${fmt$(fixed)}, and a ${taxRate}% corporate tax rate. How many units must ${co} sell to achieve an AFTER-TAX net income of ${fmt$(afterTaxProfit)}?`,
        options,
        answerIndex,
        citation: "AICPA BAR Blueprint — CVP Analysis",
        explanation: `Pre-tax target profit = ${fmt$(afterTaxProfit)} / (1 - ${taxRate / 100}) = ${fmt$(preTaxProfit)}. Unit CM = ${fmt$(price)} - ${fmt$(vc)} = ${fmt$(cm)}. Required units = (${fmt$(fixed)} + ${fmt$(preTaxProfit)}) / ${fmt$(cm)} = ${reqUnits.toLocaleString("en-US")} units.`
      };
    },

    "bar-variance-analysis": () => {
      const co = pick(COMPANIES);
      const stdHrs = randInt(2000, 5000, 500);
      const diffHrs = randInt(150, 450, 50);
      const isUnfav = Math.random() < 0.5;
      const actHrs = isUnfav ? stdHrs + diffHrs : stdHrs - diffHrs;
      const stdRate = randInt(16, 28, 2);
      const mag = diffHrs * stdRate;
      const label = `${fmt$(mag)} ${isUnfav ? "Unfavorable" : "Favorable"}`;
      const opp = `${fmt$(mag)} ${isUnfav ? "Favorable" : "Unfavorable"}`;
      const { options, answerIndex } = buildMcqOptions(
        label,
        [
          opp,
          `${fmt$(mag + stdRate * 100)} ${isUnfav ? "Unfavorable" : "Favorable"}`,
          `${fmt$(Math.round(mag * 0.5))} ${isUnfav ? "Unfavorable" : "Favorable"}`
        ],
        (k) => `${fmt$(mag + k * 600)} Unfavorable`
      );
      return {
        id: `gen-bar-var-${stdHrs}-${actHrs}-${stdRate}`,
        section: "BAR",
        unitId: "bar-variance-analysis",
        blueprint: "Area I — Standard Costing Variances",
        stem: `${co}'s standard direct labor rate is ${fmt$(stdRate)}/hr. For October production, standard hours allowed totaled ${stdHrs.toLocaleString("en-US")} hours, while workers actually logged ${actHrs.toLocaleString("en-US")} hours. What is the Direct Labor Efficiency Variance?`,
        options,
        answerIndex,
        citation: "AICPA BAR Blueprint — Standard Costing",
        explanation: `DL Efficiency Variance = (Actual Hrs ${actHrs.toLocaleString("en-US")} - Std Hrs ${stdHrs.toLocaleString("en-US")}) × ${fmt$(stdRate)} = ${label}.`
      };
    },

    "bar-wacc-capm": () => {
      const co = pick(COMPANIES);
      const wD = pick([20, 25, 30, 35, 40, 45, 50, 60]);
      const wE = 100 - wD;
      const kdPre = pick([5, 6, 7, 8, 9, 10]);
      const tax = pick([20, 21, 25]);
      const ke = pick([10, 11, 12, 13, 14, 15]);
      const kdAfter = kdPre * (1 - tax / 100);
      const wacc = round2((wD / 100) * kdAfter + (wE / 100) * ke);
      const preTaxWacc = round2((wD / 100) * kdPre + (wE / 100) * ke);
      const { options, answerIndex } = buildMcqOptions(
        fmtPct(wacc, 2),
        [
          fmtPct(preTaxWacc, 2),
          fmtPct(round2((wD / 100) * kdPre + (wE / 100) * ke * (1 - tax / 100)), 2),
          fmtPct(round2((kdAfter + ke) / 2), 2)
        ],
        (k) => fmtPct(wacc + k * 0.75, 2)
      );
      return {
        id: `gen-bar-wacc-${wD}-${kdPre}-${tax}-${ke}`,
        section: "BAR",
        unitId: "bar-wacc-capm",
        blueprint: "Area I — Cost of Capital (WACC)",
        stem: `${co}'s target capital structure is ${wD}% debt (pre-tax cost ${kdPre}.0%) and ${wE}% common equity (cost ${ke}.0%). With a ${tax}% corporate tax rate, what is ${co}'s after-tax Weighted Average Cost of Capital (WACC)?`,
        options,
        answerIndex,
        citation: "AICPA BAR Blueprint — WACC",
        explanation: `After-tax cost of debt = ${kdPre}% × (1 - ${tax / 100}) = ${kdAfter.toFixed(2)}%. WACC = (${wD}% × ${kdAfter.toFixed(2)}%) + (${wE}% × ${ke}%) = ${fmtPct(wacc, 2)}.`
      };
    },

    "bar-capital-budgeting": () => {
      const co = pick(COMPANIES);
      const capex = randInt(200000, 600000, 100000);
      const life = pick([4, 5]);
      const depr = Math.round(capex / life);
      const opCfPre = randInt(100000, 240000, 20000);
      const tax = pick([20, 25]);
      const shield = Math.round(depr * (tax / 100));
      const ocf = Math.round(opCfPre * (1 - tax / 100)) + shield;
      const { options, answerIndex } = buildMcqOptions(
        fmt$(ocf),
        [
          fmt$(Math.round(opCfPre * (1 - tax / 100))),
          fmt$(Math.round((opCfPre - depr) * (1 - tax / 100))),
          fmt$(opCfPre + shield)
        ],
        (k) => fmt$(ocf + k * 8000)
      );
      return {
        id: `gen-bar-ocf-${capex}-${life}-${opCfPre}-${tax}`,
        section: "BAR",
        unitId: "bar-capital-budgeting",
        blueprint: "Area I — Capital Budgeting Operating Cash Flow",
        stem: `${co} evaluates a ${life}-year project requiring ${fmt$(capex)} in equipment (depreciated straight-line to $0 over ${life} years). Annual pre-tax cash revenues minus cash expenses equal ${fmt$(opCfPre)}. With a ${tax}% tax rate, what is the annual after-tax Operating Cash Flow?`,
        options,
        answerIndex,
        citation: "AICPA BAR Blueprint — Capital Budgeting",
        explanation: `Annual Depreciation = ${fmt$(capex)} / ${life} = ${fmt$(depr)}; Tax Shield = ${fmt$(depr)} × ${tax}% = ${fmt$(shield)}. Annual OCF = (${fmt$(opCfPre)} × ${(1 - tax / 100).toFixed(2)}) + ${fmt$(shield)} = ${fmt$(ocf)}.`
      };
    },

    "bar-business-combinations": () => {
      const co = pick(COMPANIES);
      const bv = randInt(400000, 900000, 50000);
      const stepUp = randInt(50000, 150000, 25000);
      const fvNet = bv + stepUp;
      const price = fvNet + randInt(80000, 250000, 20000);
      const fees = randInt(15000, 45000, 5000);
      const goodwill = price - fvNet;
      const { options, answerIndex } = buildMcqOptions(
        fmt$(goodwill),
        [
          fmt$(goodwill + fees),
          fmt$(price - bv),
          fmt$(price - bv + fees)
        ],
        (k) => fmt$(goodwill + k * 20000)
      );
      return {
        id: `gen-bar-805-${bv}-${stepUp}-${price}-${fees}`,
        section: "BAR",
        unitId: "bar-business-combinations",
        blueprint: "Area II — Business Combinations (ASC 805)",
        stem: `${co} acquired 100% of Target Inc. by paying ${fmt$(price)} cash plus ${fmt$(fees)} in external legal and valuation fees. Target's identifiable net assets had a book value of ${fmt$(bv)} and acquisition-date fair value of ${fmt$(fvNet)}. Under ASC 805, how much Goodwill does ${co} recognize?`,
        options,
        answerIndex,
        citation: "ASC 805-30-30-1",
        explanation: `Goodwill = Consideration Transferred (${fmt$(price)}) - Fair Value of Identifiable Net Assets (${fmt$(fvNet)}) = ${fmt$(goodwill)}. Direct acquisition legal/advisory fees (${fmt$(fees)}) are expensed immediately, never added to Goodwill.`
      };
    },

    "bar-consolidations-interco": () => {
      const co = pick(COMPANIES);
      const cost = randInt(60000, 180000, 20000);
      const markup = randInt(30000, 90000, 10000);
      const transfer = cost + markup;
      const unsoldPct = pick([20, 25, 40, 50]);
      const defer = Math.round((markup * unsoldPct) / 100);
      const { options, answerIndex } = buildMcqOptions(
        fmt$(defer),
        [
          fmt$(markup),
          fmt$(Math.round((transfer * unsoldPct) / 100)),
          fmt$(markup - defer)
        ],
        (k) => fmt$(defer + k * 5000)
      );
      return {
        id: `gen-bar-interco-${cost}-${markup}-${unsoldPct}`,
        section: "BAR",
        unitId: "bar-consolidations-interco",
        blueprint: "Area II — Intercompany Inventory Eliminations (ASC 810)",
        stem: `During Year 1, ${co} sold inventory costing ${fmt$(cost)} to its wholly-owned subsidiary for ${fmt$(transfer)}. At Dec 31, ${unsoldPct}% of those goods remained unsold in the subsidiary's ending inventory. What unrealized intercompany profit must be eliminated from ending Inventory?`,
        options,
        answerIndex,
        citation: "ASC 810-10-45-8",
        explanation: `Total intercompany markup = ${fmt$(transfer)} - ${fmt$(cost)} = ${fmt$(markup)}. Unrealized profit remaining in ending inventory = ${unsoldPct}% × ${fmt$(markup)} = ${fmt$(defer)}.`
      };
    },

    "bar-stock-comp-leases": () => {
      const co = pick(COMPANIES);
      const opts = randInt(10000, 40000, 5000);
      const grantFv = randInt(8, 18, 2);
      const years = pick([3, 4]);
      const endFv = grantFv + randInt(4, 10, 2);
      const annualExp = Math.round((opts * grantFv) / years);
      const { options, answerIndex } = buildMcqOptions(
        fmt$(annualExp),
        [
          fmt$(Math.round((opts * endFv) / years)),
          fmt$(opts * grantFv),
          fmt$(opts * endFv)
        ],
        (k) => fmt$(annualExp + k * 5000)
      );
      return {
        id: `gen-bar-718-${opts}-${grantFv}-${years}`,
        section: "BAR",
        unitId: "bar-stock-comp-leases",
        blueprint: "Area II — Share-Based Compensation (ASC 718)",
        stem: `On Jan 1, Year 1, ${co} grants ${opts.toLocaleString("en-US")} employee stock options (grant-date fair value ${fmt$(grantFv)}/option) with ${years}-year cliff vesting (0% expected forfeitures). At Dec 31, Year 1, the option fair value rises to ${fmt$(endFv)}/option. What compensation expense does ${co} recognize in Year 1?`,
        options,
        answerIndex,
        citation: "ASC 718-10-30-2",
        explanation: `Equity-classified awards are fixed at grant-date fair value (${opts.toLocaleString("en-US")} × ${fmt$(grantFv)} = ${fmt$(opts * grantFv)}) and expensed ratably over the ${years}-year service period -> ${fmt$(annualExp)}/yr.`
      };
    },

    /* ---------- ISC ---------- */
    "isc-threats-mitigation": () => {
      const co = pick(COMPANIES);
      const av = randInt(400000, 1600000, 200000);
      const ef = pick([25, 30, 40, 50]);
      const aro = pick([0.2, 0.25, 0.5]);
      const sle = Math.round((av * ef) / 100);
      const ale = Math.round(sle * aro);
      const { options, answerIndex } = buildMcqOptions(
        fmt$(ale),
        [
          fmt$(sle),
          fmt$(Math.round(av * aro)),
          fmt$(Math.round(ale * 0.5))
        ],
        (k) => fmt$(ale + k * 15000)
      );
      return {
        id: `gen-isc-ale-${av}-${ef}-${aro}`,
        section: "ISC",
        unitId: "isc-threats-mitigation",
        blueprint: "Area II — Quantitative Risk Analysis (SLE & ALE)",
        stem: `${co} owns a production database cluster valued at ${fmt$(av)}. A ransomware threat carries a ${ef}% Exposure Factor (EF) and an Annualized Rate of Occurrence (ARO) of ${aro.toFixed(2)}. What is the Annualized Loss Expectancy (ALE)?`,
        options,
        answerIndex,
        citation: "AICPA ISC Blueprint Area II — Risk Quantification",
        explanation: `SLE = Asset Value (${fmt$(av)}) × EF (${ef}%) = ${fmt$(sle)}. ALE = SLE (${fmt$(sle)}) × ARO (${aro.toFixed(2)}) = ${fmt$(ale)}.`
      };
    },

    "isc-bcdr-resilience": () => {
      const co = pick(COMPANIES);
      const fullGb = randInt(1000, 3000, 500);
      const dailyGb = randInt(100, 300, 50);
      const days = pick([3, 4]); // Mon-Wed or Mon-Thu
      const diffTotal = fullGb + dailyGb * days;
      const incTotal = fullGb + dailyGb * days;
      // Compute weekly storage saved by incremental vs differential for 4 days
      const incStorage = dailyGb * 4;
      const diffStorage = dailyGb * (1 + 2 + 3 + 4); // 10 * dailyGb
      const { options, answerIndex } = buildMcqOptions(
        `${diffStorage.toLocaleString("en-US")} GB`,
        [
          `${incStorage.toLocaleString("en-US")} GB`,
          `${(fullGb + incStorage).toLocaleString("en-US")} GB`,
          `${(dailyGb * 4 * 2).toLocaleString("en-US")} GB`
        ],
        (k) => `${(diffStorage + k * 200).toLocaleString("en-US")} GB`
      );
      return {
        id: `gen-isc-bak-${fullGb}-${dailyGb}`,
        section: "ISC",
        unitId: "isc-bcdr-resilience",
        blueprint: "Area I/II — Backup Architecture & BCDR",
        stem: `${co} runs a ${fullGb.toLocaleString("en-US")} GB Full Backup every Sunday night and experiences ${dailyGb} GB of new daily changes Monday through Thursday. If ${co} uses DIFFERENTIAL backups Monday through Thursday (cumulative changes since Sunday), how much total storage do the four Mon–Thu differential backups consume combined?`,
        options,
        answerIndex,
        citation: "AICPA ISC Blueprint — BCDR Storage Planning",
        explanation: `Differential backups copy all changes since the last Full backup: Mon (${dailyGb}) + Tue (${dailyGb * 2}) + Wed (${dailyGb * 3}) + Thu (${dailyGb * 4}) = ${diffStorage.toLocaleString("en-US")} GB.`
      };
    },

    "isc-soc-engagements": () => {
      const matrix = [
        {
          need: "evaluate the operating effectiveness of a payroll processor's controls relevant to clients' Internal Control over Financial Reporting (ICFR) over a 9-month period",
          ans: "SOC 1 Type 2 Report"
        },
        {
          need: "evaluate only the suitability of design and implementation of a payroll processor's ICFR controls as of a single point-in-time date",
          ans: "SOC 1 Type 1 Report"
        },
        {
          need: "provide restricted-use assurance on Security, Availability, and Confidentiality controls over a 12-month period for enterprise B2B customers",
          ans: "SOC 2 Type 2 Report"
        },
        {
          need: "publish a general-use Trust Services attestation badge and summary report openly on the company's public website",
          ans: "SOC 3 General-Use Report"
        }
      ];
      const sc = pick(matrix);
      const co = pick(COMPANIES);
      const { options, answerIndex } = buildMcqOptions(
        sc.ans,
        [
          "SOC 1 Type 1 Report",
          "SOC 1 Type 2 Report",
          "SOC 2 Type 2 Report",
          "SOC 3 General-Use Report"
        ],
        (k) => `SOC Report ${k}`
      );
      return {
        id: `gen-isc-soc-${sc.ans.replace(/\s+/g, "")}-${co.slice(0, 4)}-${Math.floor(Math.random() * 900)}`,
        section: "ISC",
        unitId: "isc-soc-engagements",
        blueprint: "Area III — SOC 1, 2 & 3 Engagement Selection",
        stem: `${co} (a cloud service organization) must ${sc.need}. Which AICPA SOC report should ${co} engage a CPA firm to issue?`,
        options,
        answerIndex,
        citation: "SSAE 18 / AT-C 205 / AT-C 320",
        explanation: `SOC 1 = ICFR controls; SOC 2 = Trust Services Criteria (restricted use); SOC 3 = Trust Services Criteria (public general use). Type 1 = design at a point in time; Type 2 = operating effectiveness over a period.`
      };
    },

    /* ---------- TCP ---------- */
    "tcp-blueprint-strategy": () => {
      const p = pick(PEOPLE);
      const excessMagi = randInt(20000, 90000, 10000);
      const magi = 200000 + excessMagi;
      const nii = excessMagi + randInt(10000, 40000, 5000);
      const niit = Math.round(Math.min(nii, excessMagi) * 0.038);
      const { options, answerIndex } = buildMcqOptions(
        fmt$(niit),
        [
          fmt$(Math.round(nii * 0.038)),
          fmt$(Math.round(magi * 0.038)),
          "$0"
        ],
        (k) => fmt$(niit + k * 380)
      );
      return {
        id: `gen-tcp-niit-${magi}-${nii}`,
        section: "TCP",
        unitId: "tcp-blueprint-strategy",
        blueprint: "Area I — Net Investment Income Tax (§ 1411)",
        stem: `${p} (Single, $200,000 NIIT threshold) has Modified AGI of ${fmt$(magi)} and Net Investment Income of ${fmt$(nii)}. What is ${p}'s 3.8% Net Investment Income Tax (NIIT) under IRC § 1411?`,
        options,
        answerIndex,
        citation: "IRC § 1411(a)(1)",
        explanation: `NIIT = 3.8% × LESSER of Net Investment Income (${fmt$(nii)}) or Excess MAGI (${fmt$(magi)} - $200,000 = ${fmt$(excessMagi)}) = 3.8% × ${fmt$(excessMagi)} = ${fmt$(niit)}.`
      };
    },

    "tcp-compensation-iso": () => {
      const p = pick(PEOPLE);
      const shares = pick([1000, 1500, 2000]);
      const strike = randInt(10, 25, 5);
      const exFmv = strike + randInt(10, 25, 5);
      const salePrice = exFmv + randInt(10, 20, 5);
      const ltcg = shares * (salePrice - strike);
      const amtSpread = shares * (exFmv - strike);
      const { options, answerIndex } = buildMcqOptions(
        `${fmt$(ltcg)} long-term capital gain`,
        [
          `${fmt$(amtSpread)} ordinary income`,
          `${fmt$(shares * (salePrice - exFmv))} long-term capital gain`,
          `${fmt$(amtSpread)} long-term capital gain`
        ],
        (k) => `${fmt$(ltcg + k * 5000)} ordinary income`
      );
      return {
        id: `gen-tcp-iso-${shares}-${strike}-${exFmv}-${salePrice}`,
        section: "TCP",
        unitId: "tcp-compensation-iso",
        blueprint: "Area I — Incentive Stock Options (§ 422)",
        stem: `On Year 1 Jan 10, ${p} received ${shares.toLocaleString("en-US")} Incentive Stock Options (strike ${fmt$(strike)}). On Year 3 Mar 15, ${p} exercised all options when FMV was ${fmt$(exFmv)}. On Year 5 May 20 (>2 yrs from grant and >1 yr from exercise), ${p} sold all shares for ${fmt$(salePrice)}/share. For REGULAR tax purposes in Year 5, what gain does ${p} recognize?`,
        options,
        answerIndex,
        citation: "IRC § 421(a) & § 422(a)",
        explanation: `Because both qualifying holding periods are met (>2 yrs from grant and >1 yr from exercise), regular tax treats the entire appreciation above strike as LTCG: ${shares.toLocaleString("en-US")} × (${fmt$(salePrice)} - ${fmt$(strike)}) = ${fmt$(ltcg)}.`
      };
    },

    "tcp-amt-planning": () => {
      const p = pick(PEOPLE);
      const excessAmti = randInt(24000, 340000, 4000);
      const baseExempt = 85700;
      const threshold = 609350;
      const amti = threshold + excessAmti;
      const reduction = Math.round(excessAmti * 0.25);
      const allowed = baseExempt - reduction;
      const { options, answerIndex } = buildMcqOptions(
        fmt$(allowed),
        [
          fmt$(baseExempt),
          fmt$(Math.max(0, baseExempt - excessAmti)),
          "$0"
        ],
        (k) => fmt$(allowed + k * 5000)
      );
      return {
        id: `gen-tcp-amt-${amti}`,
        section: "TCP",
        unitId: "tcp-amt-planning",
        blueprint: "Area I — Individual AMT Exemption Phaseout",
        stem: `Assuming a Single AMT Exemption of $85,700 that phases out at 25 cents per dollar of AMTI above $609,350, what is ${p}'s allowable AMT Exemption if ${p}'s Alternative Minimum Taxable Income (AMTI) is ${fmt$(amti)}?`,
        options,
        answerIndex,
        citation: "IRC § 55(d)(2)",
        explanation: `Phaseout reduction = 25% × (${fmt$(amti)} - $609,350 = ${fmt$(excessAmti)}) = ${fmt$(reduction)}. Allowable Exemption = $85,700 - ${fmt$(reduction)} = ${fmt$(allowed)}.`
      };
    },

    "tcp-passive-loss": () => {
      const p = pick(PEOPLE);
      const magi = randInt(102000, 148000, 1000);
      const loss = 25000;
      const phaseout = Math.round((magi - 100000) * 0.5);
      const ded = loss - phaseout;
      const { options, answerIndex } = buildMcqOptions(
        fmt$(ded),
        [
          fmt$(loss),
          fmt$(phaseout),
          "$0"
        ],
        (k) => fmt$(ded + k * 2000)
      );
      return {
        id: `gen-tcp-pal-${magi}`,
        section: "TCP",
        unitId: "tcp-passive-loss",
        blueprint: "Area I — Active Participation Rental Real Estate (§ 469(i))",
        stem: `${p} (Single, MAGI ${fmt$(magi)}) actively participates in a rental property generating a ${fmt$(loss)} net loss and has $0 passive income. Under § 469(i) ($25,000 allowance phasing out $0.50 per $1 above $100,000 MAGI), how much rental loss can ${p} deduct against W-2 wages?`,
        options,
        answerIndex,
        citation: "IRC § 469(i)(3)",
        explanation: `Phaseout reduction = 50% × (${fmt$(magi)} - $100,000) = ${fmt$(phaseout)}. Deductible loss = $25,000 - ${fmt$(phaseout)} = ${fmt$(ded)} (remaining ${fmt$(phaseout)} is suspended).`
      };
    },

    "tcp-gift-estate-trusts": () => {
      const p = pick(PEOPLE);
      const tuition = randInt(25000, 65000, 5000);
      const cashGift = randInt(22000, 60000, 4000);
      const excl = 18000;
      const taxable = cashGift - excl;
      const { options, answerIndex } = buildMcqOptions(
        fmt$(taxable),
        [
          fmt$(tuition + cashGift - excl),
          fmt$(cashGift),
          fmt$(tuition - excl)
        ],
        (k) => fmt$(taxable + k * 4000)
      );
      return {
        id: `gen-tcp-gift-${tuition}-${cashGift}`,
        section: "TCP",
        unitId: "tcp-gift-estate-trusts",
        blueprint: "Area I — Gift Tax Exclusions (§ 2503(b) & (e))",
        stem: `Assuming an $18,000 annual gift tax exclusion, ${p} pays ${fmt$(tuition)} directly to a university for a grandchild's tuition AND gives the grandchild ${fmt$(cashGift)} cash for living expenses. What total Taxable Gift must ${p} report on Form 709 (before lifetime exemption)?`,
        options,
        answerIndex,
        citation: "IRC § 2503(b) & (e)",
        explanation: `Direct tuition paid straight to the educational institution qualifies for the unlimited § 2503(e) exclusion. Only the ${fmt$(cashGift)} cash gift uses the $18,000 annual exclusion -> ${fmt$(taxable)} taxable gift.`
      };
    },

    "tcp-1031-property": () => {
      const p = pick(PEOPLE);
      const donorBasis = randInt(80000, 140000, 10000);
      const salePriceToCorp = donorBasis - randInt(15000, 35000, 5000);
      const disallowed = donorBasis - salePriceToCorp;
      const resalePrice = salePriceToCorp + randInt(5000, disallowed - 5000, 5000);
      const corpGainBefore = resalePrice - salePriceToCorp;
      const { options, answerIndex } = buildMcqOptions(
        "$0 recognized gain or loss",
        [
          `${fmt$(corpGainBefore)} capital gain`,
          `${fmt$(disallowed - corpGainBefore)} capital loss`,
          `${fmt$(disallowed)} capital loss`
        ],
        (k) => `${fmt$(k * 5000)} capital gain`
      );
      return {
        id: `gen-tcp-267-${donorBasis}-${salePriceToCorp}-${resalePrice}`,
        section: "TCP",
        unitId: "tcp-1031-property",
        blueprint: "Area IV — Related-Party Loss Disallowance (§ 267)",
        stem: `${p} sold investment land (Basis ${fmt$(donorBasis)}) to ${p}'s 100%-owned C corporation for its FMV of ${fmt$(salePriceToCorp)}. One year later, the corporation sold the land to an unrelated buyer for ${fmt$(resalePrice)}. What gain or loss does the C corporation recognize on the resale?`,
        options,
        answerIndex,
        citation: "IRC § 267(a)(1) & (d)",
        explanation: `${p}'s ${fmt$(disallowed)} loss was disallowed under § 267(a)(1). Under § 267(d), the buyer's ${fmt$(corpGainBefore)} resale gain (${fmt$(resalePrice)} - ${fmt$(salePriceToCorp)}) is offset by the previously disallowed loss -> $0 recognized.`
      };
    },

    "tcp-351-reorgs": () => {
      const p = pick(PEOPLE);
      const basis = randInt(80000, 160000, 10000);
      const fmv = basis + randInt(80000, 160000, 20000);
      const debt = basis + randInt(15000, 55000, 5000);
      const gain = debt - basis;
      const correct = `Gain ${fmt$(gain)}; Stock Basis $0`;
      const { options, answerIndex } = buildMcqOptions(
        correct,
        [
          `Gain $0; Stock Basis $0`,
          `Gain ${fmt$(gain)}; Stock Basis ${fmt$(gain)}`,
          `Gain ${fmt$(fmv - basis)}; Stock Basis ${fmt$(basis)}`
        ],
        (k) => `Gain ${fmt$(gain + k * 5000)}; Stock Basis ${fmt$(k * 5000)}`
      );
      return {
        id: `gen-tcp-357c-${basis}-${debt}-${fmv}`,
        section: "TCP",
        unitId: "tcp-351-reorgs",
        blueprint: "Area II/III — Section 357(c) Liabilities",
        stem: `In a valid § 351 incorporation, ${p} transfers real estate (Adjusted Basis ${fmt$(basis)}, FMV ${fmt$(fmv)}) subject to a ${fmt$(debt)} business mortgage assumed by NewCo for 100% of NewCo stock. What is ${p}'s recognized gain and ending stock basis?`,
        options,
        answerIndex,
        citation: "IRC § 357(c) & § 358(a)",
        explanation: `Debt assumed (${fmt$(debt)}) exceeds basis transferred (${fmt$(basis)}), triggering § 357(c) gain of ${fmt$(gain)}. Stock Basis = ${fmt$(basis)} - ${fmt$(debt)} + ${fmt$(gain)} = $0.`
      };
    },

    "tcp-redemptions-entity": () => {
      const parentInit = pick([40, 45, 50]);
      const child = pick([20, 25, 30]);
      const sibling = 100 - parentInit - child; // sibling shares NOT attributed!
      const redeemed = pick([20, 25, 30]);
      const parentAfter = parentInit - redeemed;
      const totalAfter = 100 - redeemed;
      const pctAfter = round2(((parentAfter + child) / totalAfter) * 100);
      const wrongWithSibling = round2(((parentAfter + child + sibling) / totalAfter) * 100);
      const wrongDirectOnly = round2((parentAfter / totalAfter) * 100);
      const { options, answerIndex } = buildMcqOptions(
        fmtPct(pctAfter, 1),
        [
          fmtPct(wrongDirectOnly, 1),
          fmtPct(wrongWithSibling, 1),
          fmtPct(parentAfter, 1)
        ],
        (k) => fmtPct(pctAfter + k * 5.0, 1)
      );
      return {
        id: `gen-tcp-318-${parentInit}-${child}-${redeemed}`,
        section: "TCP",
        unitId: "tcp-redemptions-entity",
        blueprint: "Area III — Stock Redemptions & § 318 Attribution",
        stem: `OakCorp has 100 voting shares: Parent owns ${parentInit}, Daughter owns ${child}, and Parent's Brother owns ${sibling}. OakCorp redeems ${redeemed} of Parent's shares (leaving ${totalAfter} shares total). Under § 318 family attribution, what percentage of voting stock does Parent constructively own after redemption?`,
        options,
        answerIndex,
        citation: "IRC § 318(a)(1)",
        explanation: `§ 318 family attribution includes Spouse, Children, Parents, and Grandchildren—NEVER siblings! Constructive shares = (${parentAfter} direct + ${child} Daughter) / ${totalAfter} outstanding = ${fmtPct(pctAfter, 1)}.`
      };
    },

    "tcp-international-gilti": () => {
      const co = pick(COMPANIES);
      const tested = randInt(300000, 800000, 50000);
      const qbai = randInt(800000, 2000000, 200000);
      const ndtir = Math.round(qbai * 0.1);
      const grossGilti = tested - ndtir;
      const netGilti = Math.round(grossGilti * 0.5);
      const { options, answerIndex } = buildMcqOptions(
        fmt$(grossGilti),
        [
          fmt$(ndtir),
          fmt$(netGilti),
          fmt$(tested)
        ],
        (k) => fmt$(grossGilti + k * 25000)
      );
      return {
        id: `gen-tcp-gilti-${tested}-${qbai}`,
        section: "TCP",
        unitId: "tcp-international-gilti",
        blueprint: "Area II — GILTI (§ 951A)",
        stem: `${co} (a domestic C corporation) owns 100% of ForeignCo, a CFC reporting ${fmt$(tested)} of Net Tested Income and ${fmt$(qbai)} of QBAI (zero tested interest expense). What is ${co}'s GROSS GILTI inclusion under § 951A before the 50% § 250 deduction?`,
        options,
        answerIndex,
        citation: "IRC § 951A(b)",
        explanation: `Net Deemed Tangible Income Return = 10% × ${fmt$(qbai)} = ${fmt$(ndtir)}. Gross GILTI = Net Tested Income (${fmt$(tested)}) - ${fmt$(ndtir)} = ${fmt$(grossGilti)}.`
      };
    }
  };

  /* ===================== PARAMETRIC TBS GENERATORS (2 PER SECTION) ===================== */
  const TBS_GENERATORS = {
    FAR: [
      () => {
        const co = pick(COMPANIES);
        const pv = randInt(250000, 550000, 25000);
        const idc = randInt(4000, 12000, 1000);
        const inc = randInt(1500, 3500, 500);
        const netCash = idc - inc;
        const rou = pv + idc - inc;
        return {
          id: `gen-tbs-far-lease-${pv}-${idc}-${inc}`,
          section: "FAR",
          title: `TBS-FAR-DYN: ASC 842 Finance Lease Initial Entry (${co})`,
          blueprint: "Area III — Leases (ASC 842)",
          kind: "journal",
          exhibits: [
            `On Jan 1, Year 1, ${co} executed a noncancelable 6-year finance lease for specialized machinery (title transfers at end).`,
            `Present Value of the 6 annual lease payments equals ${fmt$(pv)}.`,
            `${co} paid ${fmt$(idc)} in Initial Direct Costs (IDC) and received a ${fmt$(inc)} cash lease incentive reimbursement from the lessor on Jan 1.`,
            `Prepare the single net Jan 1, Year 1 commencement journal entry (Net Cash outflow = ${fmt$(idc)} - ${fmt$(inc)} = ${fmt$(netCash)} Cash Credit).`
          ],
          accounts: [
            "Right-of-Use Asset — Finance Lease",
            "Lease Liability",
            "Cash",
            "Rent Expense",
            "Prepaid Lease Expense",
            "Lease Incentive Income"
          ],
          rows: [
            { label: "Line 1 — Asset Recognition (Debit)", expectedAccount: "Right-of-Use Asset — Finance Lease", expectedDebit: rou, expectedCredit: 0 },
            { label: "Line 2 — Obligation Recorded (Credit)", expectedAccount: "Lease Liability", expectedDebit: 0, expectedCredit: pv },
            { label: "Line 3 — Net Closing Cash Outflow (Credit)", expectedAccount: "Cash", expectedDebit: 0, expectedCredit: netCash }
          ],
          explanation: `Lease Liability = ${fmt$(pv)}. ROU Asset = ${fmt$(pv)} + ${fmt$(idc)} IDC - ${fmt$(inc)} incentive = ${fmt$(rou)}. Net Cash Credit = ${fmt$(netCash)}.`
        };
      },
      () => {
        const co = pick(COMPANIES);
        const gaap = randInt(400000, 800000, 50000);
        const muni = randInt(15000, 35000, 5000);
        const macrs = randInt(40000, 90000, 10000);
        const warr = randInt(15000, 35000, 5000);
        const rate = pick([20, 25]);
        const taxable = gaap - muni - macrs + warr;
        const currPay = Math.round(taxable * (rate / 100));
        const dta = Math.round(warr * (rate / 100));
        const dtl = Math.round(macrs * (rate / 100));
        const totExp = currPay + dtl - dta;
        return {
          id: `gen-tbs-far-tax-${gaap}-${muni}-${macrs}-${warr}-${rate}`,
          section: "FAR",
          title: `TBS-FAR-DYN: ASC 740 Deferred Tax Schedule (${co})`,
          blueprint: "Area III — Accounting for Income Taxes",
          kind: "schedule",
          exhibits: [
            `Year 1 GAAP pre-tax income for ${co} = ${fmt$(gaap)}.`,
            `Tax-exempt municipal bond interest (permanent) = ${fmt$(muni)}.`,
            `MACRS tax depreciation exceeded GAAP depreciation by ${fmt$(macrs)} in Year 1.`,
            `Accrued GAAP warranty expense exceeded cash claims paid by ${fmt$(warr)} (ending warranty liability = ${fmt$(warr)}).`,
            `Enacted tax rate is ${rate}% for all years; beginning DTA/DTL were $0.`
          ],
          rows: [
            { label: "Current Year Taxable Income ($)", expected: taxable, tolerance: 0 },
            { label: "Current Income Tax Payable ($)", expected: currPay, tolerance: 0 },
            { label: "Ending Noncurrent Deferred Tax Asset ($)", expected: dta, tolerance: 0 },
            { label: "Ending Noncurrent Deferred Tax Liability ($)", expected: dtl, tolerance: 0 },
            { label: "Total GAAP Income Tax Expense ($)", expected: totExp, tolerance: 0 }
          ],
          explanation: `Taxable Income = ${fmt$(taxable)}. Current Tax = ${fmt$(currPay)}. DTA = ${rate}% × ${fmt$(warr)} = ${fmt$(dta)}. DTL = ${rate}% × ${fmt$(macrs)} = ${fmt$(dtl)}. Total Tax Expense = ${fmt$(currPay)} + ${fmt$(dtl)} - ${fmt$(dta)} = ${fmt$(totExp)}.`
        };
      }
    ],

    AUD: [
      () => {
        const co = pick(COMPANIES);
        const cutoff = randInt(25000, 75000, 5000);
        const cecl = randInt(8000, 24000, 2000);
        return {
          id: `gen-tbs-aud-je-${cutoff}-${cecl}`,
          section: "AUD",
          title: `TBS-AUD-DYN: Proposed Cutoff & CECL Audit Adjustments (${co})`,
          blueprint: "Area III — Substantive Procedures",
          kind: "journal",
          exhibits: [
            `Year-end revenue cutoff testing at ${co} revealed an FOB Destination shipment for ${fmt$(cutoff)} shipped Dec 31 and delivered Jan 3 was improperly recorded as Year 1 Sales & A/R (ignore COGS).`,
            `Separately, A/R aging indicates Allowance for Credit Losses requires an upward adjustment of ${fmt$(cecl)}.`,
            `Prepare the four proposed Year 1 adjusting journal entry lines.`
          ],
          accounts: [
            "Sales Revenue",
            "Accounts Receivable",
            "Credit Loss Expense",
            "Allowance for Credit Losses",
            "Deferred Revenue",
            "Retained Earnings"
          ],
          rows: [
            { label: "Cutoff Adjustment — Reverse Revenue (Debit)", expectedAccount: "Sales Revenue", expectedDebit: cutoff, expectedCredit: 0 },
            { label: "Cutoff Adjustment — Reduce Receivable (Credit)", expectedAccount: "Accounts Receivable", expectedDebit: 0, expectedCredit: cutoff },
            { label: "CECL Adjustment — Recognize Loss (Debit)", expectedAccount: "Credit Loss Expense", expectedDebit: cecl, expectedCredit: 0 },
            { label: "CECL Adjustment — Increase Allowance (Credit)", expectedAccount: "Allowance for Credit Losses", expectedDebit: 0, expectedCredit: cecl }
          ],
          explanation: `FOB Destination title transfers upon delivery (Jan 3), requiring reversal of ${fmt$(cutoff)} Sales & A/R in Year 1. Under ASC 326, increase Credit Loss Expense and Allowance by ${fmt$(cecl)}.`
        };
      },
      () => {
        const co = pick(COMPANIES);
        const popBv = randInt(3000000, 6000000, 500000);
        const keyBv = 1000000;
        const remBv = popBv - keyBv;
        const known = randInt(8000, 20000, 2000);
        const sampleBv = 250000;
        const sampleErr = randInt(10000, 25000, 2500);
        const audited = sampleBv - sampleErr;
        const projected = Math.round(sampleErr * (remBv / sampleBv));
        const combined = projected + known;
        return {
          id: `gen-tbs-aud-samp-${popBv}-${known}-${sampleErr}`,
          section: "AUD",
          title: `TBS-AUD-DYN: Ratio Estimation Sample Evaluation (${co})`,
          blueprint: "Area III — Audit Sampling (AU-C 530)",
          kind: "schedule",
          exhibits: [
            `Total Population Book Value of ${co}'s A/R = ${fmt$(popBv)}.`,
            `Auditors tested 100% of key items totaling ${fmt$(keyBv)} and identified ${fmt$(known)} of known overstatement.`,
            `From the remaining stratum, auditors pulled a ${fmt$(sampleBv)} sample whose audited value was ${fmt$(audited)}.`
          ],
          rows: [
            { label: "Remaining Stratum Book Value ($)", expected: remBv, tolerance: 0 },
            { label: "Sample Misstatement in Sample ($)", expected: sampleErr, tolerance: 0 },
            { label: "Projected Misstatement for Stratum ($)", expected: projected, tolerance: 0 },
            { label: "Total Combined Known + Projected Misstatement ($)", expected: combined, tolerance: 0 }
          ],
          explanation: `Remaining Stratum = ${fmt$(remBv)}. Sample Error = ${fmt$(sampleErr)}. Projected = ${fmt$(sampleErr)} × (${fmt$(remBv)} / ${fmt$(sampleBv)}) = ${fmt$(projected)}. Combined = ${fmt$(projected)} + ${fmt$(known)} = ${fmt$(combined)}.`
        };
      }
    ],

    REG: [
      () => {
        const p = pick(PEOPLE);
        const wages = randInt(90000, 130000, 10000);
        const muni = randInt(2000, 5000, 1000);
        const corp = randInt(3000, 7000, 1000);
        const hsa = 4000;
        const stu = 2000;
        const gross = wages + corp;
        const agi = gross - hsa - stu;
        const stateTax = randInt(6000, 9000, 1000);
        const propTax = randInt(4000, 7000, 1000);
        const salt = Math.min(stateTax + propTax, 10000);
        const medPaid = Math.round(agi * 0.075) + randInt(1500, 4500, 500);
        const medDed = medPaid - Math.round(agi * 0.075);
        const charity = randInt(4000, 8000, 1000);
        const totItem = salt + medDed + charity;
        return {
          id: `gen-tbs-reg-1040-${wages}-${corp}-${stateTax}-${medPaid}-${charity}`,
          section: "REG",
          title: `TBS-REG-DYN: Form 1040 AGI & Schedule A (${p})`,
          blueprint: "Area IV — Individual Federal Taxation",
          kind: "schedule",
          exhibits: [
            `${p} (Single, age 38) earned ${fmt$(wages)} W-2 wages, ${fmt$(muni)} municipal bond interest, and ${fmt$(corp)} corporate bond interest.`,
            `${p} contributed ${fmt$(hsa)} to an HSA and paid ${fmt$(stu)} in eligible student loan interest.`,
            `Itemized outlays: State income tax ${fmt$(stateTax)}, property tax ${fmt$(propTax)}, cash Red Cross donation ${fmt$(charity)}, and unreimbursed medical bills ${fmt$(medPaid)}.`
          ],
          rows: [
            { label: "Total Taxable Gross Income ($)", expected: gross, tolerance: 0 },
            { label: "Adjusted Gross Income / AGI ($)", expected: agi, tolerance: 0 },
            { label: "Deductible SALT After $10k Cap ($)", expected: salt, tolerance: 0 },
            { label: "Deductible Medical Expenses (>7.5% AGI) ($)", expected: medDed, tolerance: 0 },
            { label: "Total Schedule A Itemized Deductions ($)", expected: totItem, tolerance: 0 }
          ],
          explanation: `Gross = ${fmt$(gross)}. AGI = ${fmt$(agi)}. SALT = min(${fmt$(stateTax + propTax)}, $10,000) = ${fmt$(salt)}. Medical floor = 7.5% × ${fmt$(agi)} = ${fmt$(Math.round(agi * 0.075))} -> Med Ded = ${fmt$(medDed)}. Total Itemized = ${fmt$(totItem)}.`
        };
      },
      () => {
        const co = pick(COMPANIES);
        const bookNi = randInt(250000, 500000, 25000);
        const fedTax = randInt(60000, 110000, 10000);
        const muni = randInt(8000, 20000, 2000);
        const meals = randInt(6000, 16000, 2000);
        const nonDedMeals = Math.round(meals * 0.5);
        const capLoss = randInt(4000, 12000, 2000);
        const macrsEx = randInt(14000, 30000, 2000);
        const sub = muni + macrsEx;
        const ti = bookNi + fedTax + nonDedMeals + capLoss - sub;
        return {
          id: `gen-tbs-reg-m1-${bookNi}-${fedTax}-${muni}-${meals}-${capLoss}-${macrsEx}`,
          section: "REG",
          title: `TBS-REG-DYN: Form 1120 Schedule M-1 Reconciliation (${co})`,
          blueprint: "Area V — C Corporation Taxation",
          kind: "schedule",
          exhibits: [
            `${co} (C Corp) reported GAAP Book Net Income (after tax) of ${fmt$(bookNi)}.`,
            `Federal income tax expense per books = ${fmt$(fedTax)}.`,
            `Books included ${fmt$(muni)} of municipal bond interest and ${fmt$(meals)} of 50%-limited business meals.`,
            `Net capital losses per books = ${fmt$(capLoss)} ($0 capital gains). MACRS tax depreciation exceeded book depreciation by ${fmt$(macrsEx)}.`
          ],
          rows: [
            { label: "M-1 Addback: Federal Tax Expense ($)", expected: fedTax, tolerance: 0 },
            { label: "M-1 Addback: Nondeductible 50% Meals ($)", expected: nonDedMeals, tolerance: 0 },
            { label: "M-1 Addback: Excess Net Capital Loss ($)", expected: capLoss, tolerance: 0 },
            { label: "Total Subtractions (Muni + Excess MACRS) ($)", expected: sub, tolerance: 0 },
            { label: "Final C Corporation Taxable Income ($)", expected: ti, tolerance: 0 }
          ],
          explanation: `Book NI (${fmt$(bookNi)}) + Fed Tax (${fmt$(fedTax)}) + 50% Meals (${fmt$(nonDedMeals)}) + Net Cap Loss (${fmt$(capLoss)}) - Muni (${fmt$(muni)}) - Excess MACRS (${fmt$(macrsEx)}) = ${fmt$(ti)}.`
        };
      }
    ],

    BAR: [
      () => {
        const co = pick(COMPANIES);
        const price = randInt(600000, 1100000, 50000);
        const wcAssets = randInt(400000, 700000, 50000);
        const intang = randInt(80000, 160000, 20000);
        const gw = price - wcAssets - intang;
        const fees = randInt(15000, 45000, 5000);
        const totalCash = price + fees;
        return {
          id: `gen-tbs-bar-805-${price}-${wcAssets}-${intang}-${fees}`,
          section: "BAR",
          title: `TBS-BAR-DYN: ASC 805 Merger Journal Entry (${co})`,
          blueprint: "Area II — Business Combinations (ASC 805)",
          kind: "journal",
          exhibits: [
            `On July 1, ${co} acquired 100% of Target Inc.'s net assets by paying ${fmt$(price)} cash.`,
            `Identifiable net assets at fair value: Working Capital & PP&E = ${fmt$(wcAssets)}; Customer List Intangible = ${fmt$(intang)}.`,
            `Separately on July 1, ${co} paid ${fmt$(fees)} cash to attorneys and valuation advisors to close the merger.`
          ],
          accounts: [
            "Identifiable Net Assets (Equipment & WC)",
            "Customer List Intangible",
            "Goodwill",
            "Merger Transaction Expense",
            "Cash",
            "Additional Paid-In Capital"
          ],
          rows: [
            { label: "Recognize Net Working Assets at FV (Debit)", expectedAccount: "Identifiable Net Assets (Equipment & WC)", expectedDebit: wcAssets, expectedCredit: 0 },
            { label: "Recognize Identifiable Intangible at FV (Debit)", expectedAccount: "Customer List Intangible", expectedDebit: intang, expectedCredit: 0 },
            { label: "Recognize Goodwill (Debit)", expectedAccount: "Goodwill", expectedDebit: gw, expectedCredit: 0 },
            { label: "Expense Closing Advisory Fees (Debit)", expectedAccount: "Merger Transaction Expense", expectedDebit: fees, expectedCredit: 0 },
            { label: "Total Cash Disbursed (Credit)", expectedAccount: "Cash", expectedDebit: 0, expectedCredit: totalCash }
          ],
          explanation: `Goodwill = ${fmt$(price)} - (${fmt$(wcAssets)} + ${fmt$(intang)}) = ${fmt$(gw)}. Transaction fees (${fmt$(fees)}) are expensed immediately. Total Cash Credit = ${fmt$(totalCash)}.`
        };
      },
      () => {
        const co = pick(COMPANIES);
        const capex = randInt(240000, 450000, 30000);
        const nwc = randInt(20000, 50000, 10000);
        const outlay = capex + nwc;
        const depr = Math.round(capex / 3);
        const tax = 20;
        const shield = Math.round(depr * 0.2);
        const preCf = randInt(120000, 210000, 15000);
        const ocf = Math.round(preCf * 0.8) + shield;
        const termCf = ocf + nwc;
        const npv = Math.round(ocf * 2.4869 + nwc * 0.7513 - outlay);
        return {
          id: `gen-tbs-bar-npv-${capex}-${nwc}-${preCf}`,
          section: "BAR",
          title: `TBS-BAR-DYN: Capital Budgeting Incremental CF & NPV (${co})`,
          blueprint: "Area I — Financial Management",
          kind: "schedule",
          exhibits: [
            `${co} evaluates a 3-year automation project: CapEx = ${fmt$(capex)} (straight-line over 3 yrs to $0) + ${fmt$(nwc)} initial Working Capital at t = 0.`,
            `Annual pre-tax operating cash inflows = ${fmt$(preCf)} in Years 1–3. Corporate tax rate = ${tax}%.`,
            `At Year 3 end, ${fmt$(nwc)} Working Capital is recovered tax-free ($0 salvage). Discount rate = 10% (PVIFA 3yr 10% = 2.4869; PVF Y3 10% = 0.7513).`
          ],
          rows: [
            { label: "Initial Outlay at t = 0 (positive outflow $)", expected: outlay, tolerance: 0 },
            { label: "Annual Depreciation Tax Shield ($)", expected: shield, tolerance: 0 },
            { label: "Annual After-Tax Operating Cash Flow ($)", expected: ocf, tolerance: 0 },
            { label: "Total Terminal Year 3 Cash Flow ($)", expected: termCf, tolerance: 0 },
            { label: "Project Net Present Value / NPV ($)", expected: npv, tolerance: 250 }
          ],
          explanation: `Outlay = ${fmt$(outlay)}. Annual Depr = ${fmt$(depr)} -> Shield = ${fmt$(shield)}. Annual OCF = (${fmt$(preCf)} × 0.80) + ${fmt$(shield)} = ${fmt$(ocf)}. Year 3 CF = ${fmt$(termCf)}. NPV = (${fmt$(ocf)} × 2.4869) + (${fmt$(nwc)} × 0.7513) - ${fmt$(outlay)} = ${fmt$(npv)}.`
        };
      }
    ],

    ISC: [
      () => {
        const co = pick(COMPANIES);
        const av = randInt(600000, 1400000, 200000);
        const ef1 = pick([30, 40, 50]);
        const aro1 = 0.5;
        const sle1 = Math.round((av * ef1) / 100);
        const ale1 = Math.round(sle1 * aro1);
        const ef2 = 10;
        const aro2 = 0.2;
        const sle2 = Math.round((av * ef2) / 100);
        const ale2 = Math.round(sle2 * aro2);
        const cost = randInt(30000, 70000, 10000);
        const benefit = ale1 - ale2 - cost;
        return {
          id: `gen-tbs-isc-ale-${av}-${ef1}-${cost}`,
          section: "ISC",
          title: `TBS-ISC-DYN: Quantitative Risk & Control Benefit (${co})`,
          blueprint: "Area II — Information Security Risk",
          kind: "schedule",
          exhibits: [
            `${co}'s core ERP database carries an Asset Value (AV) of ${fmt$(av)}.`,
            `Baseline exposure: EF = ${ef1}%, ARO = ${aro1.toFixed(2)}.`,
            `Proposed Zero-Trust DLP suite costs ${fmt$(cost)}/year and reduces EF to ${ef2}% and ARO to ${aro2.toFixed(2)}.`
          ],
          rows: [
            { label: "Baseline Single Loss Expectancy / SLE ($)", expected: sle1, tolerance: 0 },
            { label: "Baseline Annualized Loss Expectancy / ALE ($)", expected: ale1, tolerance: 0 },
            { label: "Post-Control Annualized Loss Expectancy ($)", expected: ale2, tolerance: 0 },
            { label: "Net Annual Economic Benefit ($)", expected: benefit, tolerance: 0 }
          ],
          explanation: `Baseline SLE = ${fmt$(sle1)}; Baseline ALE = ${fmt$(ale1)}. Post-control SLE = ${fmt$(sle2)}; Post-control ALE = ${fmt$(ale2)}. Net Benefit = (${fmt$(ale1)} - ${fmt$(ale2)}) - ${fmt$(cost)} = ${fmt$(benefit)}.`
        };
      },
      () => {
        const co = pick(COMPANIES);
        const fullGb = randInt(1200, 2800, 400);
        const dailyGb = randInt(100, 250, 50);
        const incWeek = dailyGb * 5;
        const diffWeek = dailyGb * 15; // 1+2+3+4+5 = 15
        const wedRead = fullGb + dailyGb * 2;
        const speed = 25;
        const mins = round2(wedRead / speed);
        return {
          id: `gen-tbs-isc-bak-${fullGb}-${dailyGb}`,
          section: "ISC",
          title: `TBS-ISC-DYN: Backup Capacity & Recovery Audit (${co})`,
          blueprint: "Area I/II — BCDR Operations",
          kind: "schedule",
          exhibits: [
            `${co}'s production cluster holds ${fullGb.toLocaleString("en-US")} GB (Sunday Full Backup). Daily weekday changes average ${dailyGb} GB Mon–Fri.`,
            `Recovery throughput is ${speed} GB/minute. IT must restore Sunday Full + Mon + Tue Incremental backups Wednesday morning.`
          ],
          rows: [
            { label: "Mon–Fri Storage Under Incremental Strategy (GB)", expected: incWeek, tolerance: 0 },
            { label: "Mon–Fri Storage Under Differential Strategy (GB)", expected: diffWeek, tolerance: 0 },
            { label: "Total GB Read for Wednesday Morning Restore (GB)", expected: wedRead, tolerance: 0 },
            { label: "Minutes Required to Restore at 25 GB/min", expected: mins, tolerance: 0.1 }
          ],
          explanation: `Incremental Mon–Fri = 5 × ${dailyGb} = ${incWeek} GB. Differential Mon–Fri = 15 × ${dailyGb} = ${diffWeek} GB. Wednesday Restore = ${fullGb} + 2×${dailyGb} = ${wedRead} GB / ${speed} = ${mins} min.`
        };
      }
    ],

    TCP: [
      () => {
        const p = pick(PEOPLE);
        const regTi = randInt(180000, 240000, 15000);
        const stdDed = 14600;
        const isoShares = pick([1000, 1500, 2000]);
        const strike = 15;
        const exFmv = pick([35, 40, 45]);
        const isoSpread = isoShares * (exFmv - strike);
        const privMuni = randInt(4000, 12000, 2000);
        const amti = regTi + stdDed + isoSpread + privMuni;
        const exempt = 85700;
        const taxBase = amti - exempt;
        const tmt = taxBase <= 232600 ? Math.round(taxBase * 0.26) : Math.round(232600 * 0.26 + (taxBase - 232600) * 0.28);
        return {
          id: `gen-tbs-tcp-amt-${regTi}-${isoShares}-${exFmv}-${privMuni}`,
          section: "TCP",
          title: `TBS-TCP-DYN: Individual Form 6251 AMT Schedule (${p})`,
          blueprint: "Area I — Individual AMT Compliance",
          kind: "schedule",
          exhibits: [
            `${p} (Single) reports Regular Taxable Income of ${fmt$(regTi)} after claiming the $14,600 Standard Deduction.`,
            `During the year, ${p} exercised ${isoShares.toLocaleString("en-US")} ISOs (Strike $${strike}, FMV $${exFmv}, none sold) and received ${fmt$(privMuni)} in private activity municipal bond interest.`,
            `Assume Single AMT Exemption = $85,700 (phaseout starts at $609,350), and 26% AMT rate applies up to $232,600 (28% above).`
          ],
          rows: [
            { label: "Standard Deduction AMT Addback ($)", expected: stdDed, tolerance: 0 },
            { label: "ISO Exercise Bargain Spread Adjustment ($)", expected: isoSpread, tolerance: 0 },
            { label: "Alternative Minimum Taxable Income / AMTI ($)", expected: amti, tolerance: 0 },
            { label: "Taxable AMT Base (AMTI - $85,700 Exemption) ($)", expected: taxBase, tolerance: 0 },
            { label: "Tentative Minimum Tax / TMT ($)", expected: tmt, tolerance: 1 }
          ],
          explanation: `Std Ded (+$14,600) + ISO Spread (+${fmt$(isoSpread)}) + Private Activity Muni (+${fmt$(privMuni)}) + Reg TI (${fmt$(regTi)}) = AMTI ${fmt$(amti)}. Less $85,700 exemption = ${fmt$(taxBase)} -> TMT = ${fmt$(tmt)}.`
        };
      },
      () => {
        const p = pick(PEOPLE);
        const bldgBasis = randInt(120000, 220000, 20000);
        const debt = randInt(60000, 100000, 20000);
        const netRelief = -Math.round(debt * 0.5);
        const initBasis = bldgBasis + netRelief;
        const ordInc = randInt(80000, 160000, 20000);
        const muni = randInt(8000, 16000, 4000);
        const shareInc = Math.round((ordInc + muni) * 0.5);
        const debtPay = randInt(10000, 30000, 10000);
        const sharePay = Math.round(debtPay * 0.5);
        const cashDist = randInt(15000, 35000, 5000);
        const endBasis = initBasis + shareInc - cashDist - sharePay;
        return {
          id: `gen-tbs-tcp-p752-${bldgBasis}-${debt}-${ordInc}-${debtPay}-${cashDist}`,
          section: "TCP",
          title: `TBS-TCP-DYN: Partnership § 752 & Outside Basis (${p})`,
          blueprint: "Area II/III — Partnership Compliance",
          kind: "schedule",
          exhibits: [
            `On Jan 1, ${p} contributes a commercial building (Basis ${fmt$(bldgBasis)}, FMV $350,000) subject to a ${fmt$(debt)} nonrecourse mortgage assumed by Horizon GP for a 50% capital/profits interest.`,
            `During Year 1, Horizon GP earned ${fmt$(ordInc)} ordinary income, ${fmt$(muni)} municipal interest, paid down ${fmt$(debtPay)} of the mortgage, and distributed ${fmt$(cashDist)} cash to ${p}.`
          ],
          rows: [
            { label: `${p}'s Initial § 752 Net Debt Relief / (Assumption) ($)`, expected: netRelief, tolerance: 0 },
            { label: `${p}'s Jan 1 Initial Outside Basis ($)`, expected: initBasis, tolerance: 0 },
            { label: `${p}'s 50% Share of Ordinary + Tax-Exempt Income ($)`, expected: shareInc, tolerance: 0 },
            { label: `${p}'s 50% Share of Year 1 Debt Paydown ($)`, expected: sharePay, tolerance: 0 },
            { label: `${p}'s Dec 31 Ending Outside Basis ($)`, expected: endBasis, tolerance: 0 }
          ],
          explanation: `Jan 1 Net Debt Relief = -${fmt$(debt)} + 50% (${fmt$(Math.round(debt * 0.5))}) = ${fmt$(netRelief)}. Initial Basis = ${fmt$(initBasis)}. Year 1 Ending = ${fmt$(initBasis)} + ${fmt$(shareInc)} - ${fmt$(cashDist)} - ${fmt$(sharePay)} = ${fmt$(endBasis)}.`
        };
      }
    ]
  };

  window.CPA_QUESTION_GENERATORS = {
    hasMcqGenerator(unitId) {
      return Boolean(MCQ_GENERATORS[unitId]);
    },
    getSupportedMcqUnits() {
      return Object.keys(MCQ_GENERATORS);
    },
    getSupportedTbsSections() {
      return Object.keys(TBS_GENERATORS);
    },
    generateMcq(unitId, seenSet) {
      const fn = MCQ_GENERATORS[unitId];
      if (!fn) return null;
      let candidate = null;
      for (let attempt = 0; attempt < 15; attempt++) {
        candidate = fn();
        if (!seenSet || !seenSet.has(candidate.id)) {
          return candidate;
        }
      }
      return candidate;
    },
    generateTbs(section, seenSet) {
      const list = TBS_GENERATORS[section];
      if (!list || !list.length) return null;
      let candidate = null;
      for (let attempt = 0; attempt < 15; attempt++) {
        const fn = pick(list);
        candidate = fn();
        if (!seenSet || !seenSet.has(candidate.id)) {
          return candidate;
        }
      }
      return candidate;
    }
  };
})();
