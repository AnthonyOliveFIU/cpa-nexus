/* ==========================================================================
   CPA Nexus — Discipline Sections Database (BAR, ISC, TCP)
   Aligned to AICPA CPA Evolution Blueprints
   ========================================================================== */

window.CPA_SECTIONS = window.CPA_SECTIONS || [];

window.CPA_SECTIONS.push(
  {
    id: "bar",
    code: "BAR",
    group: "Discipline",
    name: "Business Analysis & Reporting",
    weightNote: "Area I: 40–50% · Area II: 35–45% · Area III: 10–20%",
    examFormat: "50 MCQs · 7 TBSs · 4 Hours",
    color: "#22466e",
    description:
      "Financial statement & operational ratio diagnostics, CVP & variance analysis, WACC & capital budgeting, business combinations (ASC 805), consolidations, derivatives/hedging (ASC 815), FX (ASC 830), and GASB 34 local government reporting.",
    units: [
      {
        id: "bar-financial-ratios",
        code: "BAR-01",
        standard: "Financial Statement Analysis",
        title: "Liquidity, Solvency, Activity & Profitability Diagnostics",
        level: "Foundation",
        summary:
          "DuPont ROE decomposition, Working Capital, Current & Quick Ratios, Days Sales Outstanding (DSO), Inventory Turnover, Cash Conversion Cycle, Debt-to-Equity, Times Interest Earned, and Operating Margin analysis.",
        tip:
          "Whenever a BAR ratio mixes a Balance Sheet item (stock) and an Income Statement item (flow) — such as **ROA, ROE, A/R Turnover, or Inventory Turnover** — ALWAYS use the **Average** of beginning and ending Balance Sheet balances in the denominator!",
        tags: ["Ratios", "DuPont ROE", "Quick Ratio", "Cash Conversion Cycle", "Times Interest Earned"],
        concepts: [
          "Liquidity: Current Ratio vs. Quick (Acid-Test) Ratio excluding inventory & prepaids",
          "Activity: Inventory Turnover, A/R Turnover, Days Sales in Inventory, DSO, Payable Days",
          "Cash Conversion Cycle: DIO + DSO - DPO",
          "Solvency: Debt-to-Equity and Times Interest Earned (EBIT / Interest Expense)",
          "DuPont 3-Factor ROE = Profit Margin * Asset Turnover * Equity Multiplier"
        ],
        formulas: [
          {
            title: "Three-Factor DuPont ROE Decomposition",
            latex: "\\text{ROE} = \\frac{\\text{NI}}{\\text{Sales}} \\times \\frac{\\text{Sales}}{\\text{Avg Assets}} \\times \\frac{\\text{Avg Assets}}{\\text{Avg Equity}}",
            note: "Decomposes ROE into Operating Efficiency, Asset Use Efficiency, and Financial Leverage."
          },
          {
            title: "Cash Conversion Cycle (Days)",
            latex: "\\text{CCC} = \\frac{365}{\\text{Inv. Turnover}} + \\frac{365}{\\text{A/R Turnover}} - \\frac{365}{\\text{A/P Turnover}}",
            note: "Measures days cash is tied up between paying suppliers and collecting customer receivables."
          }
        ],
        videos: [
          {
            title: "Financial Ratios | CPA Exam Simulation",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=0o2T-N-lO9w"
          },
          {
            title: "Profitability Ratios Explained",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=MdNDTHMmqEI"
          }
        ],
        resources: [
          {
            title: "AICPA CPA Exam Blueprints — BAR Section",
            source: "AICPA & CIMA",
            url: "https://www.aicpa-cima.com/resources/download/learn-what-is-tested-on-the-cpa-exam"
          }
        ]
      },
      {
        id: "bar-cvp-breakeven",
        code: "BAR-02",
        standard: "Managerial Costing · CVP",
        title: "Cost-Volume-Profit (CVP) & Multi-Product Breakeven",
        level: "Core",
        summary:
          "Fixed vs. variable cost behavior, Contribution Margin per unit and Contribution Margin Ratio, single-product & sales-mix multi-product breakeven, Margin of Safety, Operating Leverage, and special-order / make-or-buy decisions.",
        tip:
          "For multi-product breakeven, compute the **Weighted Average Contribution Margin** using unit sales mix weights (for breakeven units) OR **Weighted Average CM Ratio** using revenue mix weights (for breakeven sales dollars).",
        tags: ["CVP", "Breakeven", "Contribution Margin", "Margin of Safety", "Operating Leverage"],
        concepts: [
          "Relevant range assumptions: linear unit variable cost and constant total fixed cost",
          "Target operating income before tax vs. after-tax target profit gross-up: NI / (1 - t)",
          "Multi-product breakeven via composite bundle or Weighted Average CM Ratio",
          "Operating Leverage Degree = Contribution Margin / Operating Income",
          "Relevant cost decision-making: incremental revenues/costs & opportunity cost (ignore sunk fixed overhead)"
        ],
        formulas: [
          {
            title: "Target Profit Units (After-Tax)",
            latex: "Q_{\\text{target}} = \\frac{\\text{Fixed Costs} + \\dfrac{\\text{Target NI}}{1 - \\tau}}{P - V}",
            note: "Set Target NI = 0 for simple breakeven units; divide Fixed Costs by CM Ratio for breakeven dollars."
          },
          {
            title: "Degree of Operating Leverage (DOL)",
            latex: "\\text{DOL} = \\frac{\\text{Contribution Margin}}{\\text{EBIT}}, \\qquad \\%\\Delta \\text{EBIT} = \\text{DOL} \\times \\%\\Delta \\text{Sales}",
            note: "Higher fixed-cost structure amplifies both upside earnings and downside risk."
          }
        ],
        videos: [
          {
            title: "CVP Analysis: Break-Even, Contribution Margin & Target Profit",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=LSTqF7eASK4"
          },
          {
            title: "Breakeven Analysis - Multi-Product Calculations | CMA (US)-PART 2 Lec 4",
            creator: "Qasim Riaz",
            channelUrl: "https://www.youtube.com/@QasimRiazOfficial",
            url: "https://www.youtube.com/watch?v=0QWHMNqGZ1U"
          }
        ],
        resources: [
          {
            title: "AICPA BAR Blueprint — Managerial & Performance Metrics",
            source: "AICPA & CIMA",
            url: "https://www.aicpa-cima.com/resources/download/learn-what-is-tested-on-the-cpa-exam"
          }
        ]
      },
      {
        id: "bar-variance-analysis",
        code: "BAR-03",
        standard: "Standard Costing · Flexible Budgets",
        title: "Manufacturing Variances & Sales Mix / Volume Variances",
        level: "Intermediate",
        summary:
          "Flexible budget variance vs. sales volume variance, Direct Material Price (on quantity purchased!) vs. Quantity Used variance, Direct Labor Rate vs. Efficiency, Fixed/Variable Overhead variances, and Sales Mix/Quantity decomposition.",
        tip:
          "PURE DADS mnemonic for Direct Cost Variances: **P**rice & **R**ate variances isolate cost difference (`(AP - SP) * AQ`); **U**sage & **E**fficiency variances isolate quantity difference (`(AQ - SQ) * SP`). Note: Material Price Variance uses **Quantity Purchased** at purchase point, whereas Quantity Variance uses **Quantity Used**!",
        tags: ["Variance Analysis", "Flexible Budget", "Material Price", "Labor Efficiency", "Sales Mix"],
        concepts: [
          "Static Budget Variance = Flexible Budget Variance + Sales Volume Variance",
          "Direct Material Price Variance (AQ purchased) vs. Quantity Variance (AQ used vs. SQ allowed)",
          "Direct Labor Rate Variance vs. Efficiency Variance",
          "Variable Overhead Spending & Efficiency; Fixed Overhead Budget (Spending) & Production Volume Variance",
          "Sales Volume Variance split into Sales Quantity Variance and Sales Mix Variance"
        ],
        formulas: [
          {
            title: "Price / Rate & Usage / Efficiency Variances",
            latex: "\\text{Price Var} = (\\text{AP} - \\text{SP}) \\times \\text{AQ}_{\\text{purch}}, \\qquad \\text{Usage Var} = (\\text{AQ}_{\\text{used}} - \\text{SQ}_{\\text{std}}) \\times \\text{SP}",
            note: "Negative result (Actual < Standard) represents a Favorable (F) cost variance."
          }
        ],
        videos: [
          {
            title: "Best Variance Analysis Explanation 🚀🚀🚀www.farhatlectures.com",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=xgCzAM1DDHU"
          },
          {
            title: "Variance Analysis Explained: Sales Volume vs. Price | Worked Example",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=KovBW0oG-58"
          },
          {
            title: "AICPA CPA Simulation:  Variance Analysis",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=7kBp9QysNFM"
          }
        ],
        resources: [
          {
            title: "AICPA BAR Content Outline",
            source: "AICPA & CIMA",
            url: "https://www.aicpa-cima.com/resources/download/learn-what-is-tested-on-the-cpa-exam"
          }
        ]
      },
      {
        id: "bar-wacc-capm",
        code: "BAR-04",
        standard: "Corporate Finance · CAPM",
        title: "Cost of Capital (WACC), CAPM Beta & Dividend Growth",
        level: "Core",
        summary:
          "Marginal Weighted Average Cost of Capital (WACC) using market-value capital weights, after-tax cost of debt (\\(k_d(1 - t)\\)), CAPM required return on equity (\\(R_f + \\beta(R_m - R_f)\\)), Gordon Dividend Growth model, and cost of preferred stock.",
        tip:
          "Always weight WACC using **Market Values** of Debt, Preferred Stock, and Common Equity (NOT historical book values), and ONLY tax-adjust Debt (\\(1 - \\tau\\))! Preferred and Common dividends are NOT tax-deductible.",
        tags: ["WACC", "CAPM", "Beta", "Cost of Debt", "Gordon Growth", "Capital Structure"],
        concepts: [
          "After-tax cost of debt reflects tax shield on interest expense: k_d * (1 - marginal tax rate)",
          "CAPM expected return on common equity: risk-free rate plus beta times market risk premium",
          "Dividend Growth Model (Gordon): (D_1 / P_0) + g, where D_1 = D_0 * (1 + g)",
          "Cost of Preferred Stock (perpetuity): D_p / (P_p * (1 - flotation cost %))",
          "Target or market-value weights over book-value weights"
        ],
        formulas: [
          {
            title: "Weighted Average Cost of Capital (WACC)",
            latex: "\\text{WACC} = w_d \\, k_d (1 - \\tau) + w_p \\, k_p + w_e \\, k_e",
            note: "Capital weights w_d, w_p, w_e use current market values and sum to 1.0."
          },
          {
            title: "CAPM Equity Cost of Capital",
            latex: "k_e = R_f + \\beta (E[R_m] - R_f)",
            note: "Watch phrasing carefully: (E[R_m] - R_f) is the Market Risk Premium vs. E[R_m] Expected Market Return."
          }
        ],
        videos: [
          {
            title: "WACC Formula Explained: CAPM & After-Tax Cost of Debt | CMA & CPA BAR",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=0FkR1nPCI70"
          },
          {
            title: "Financial Ratios | CPA Exam Simulation",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=0o2T-N-lO9w"
          }
        ],
        resources: [
          {
            title: "AICPA BAR Corporate Finance Framework",
            source: "AICPA & CIMA",
            url: "https://www.aicpa-cima.com/resources/download/learn-what-is-tested-on-the-cpa-exam"
          }
        ]
      },
      {
        id: "bar-capital-budgeting",
        code: "BAR-05",
        standard: "Capital Budgeting",
        title: "Capital Budgeting: Incremental Cash Flows, NPV & IRR",
        level: "Core",
        summary:
          "After-tax operating cash flows + depreciation tax shield (\\(\\text{Dep} \\times \\tau\\)), net working capital outflow/recovery, equipment disposal tax effect, Net Present Value (NPV), Internal Rate of Return (IRR), Profitability Index, and Payback.",
        tip:
          "Ignore sunk costs and financing interest (already inside WACC discount rate)! Include opportunity costs and working capital investments at \\(t = 0\\) (recovered tax-free at terminal year \\(t = N\\)). For noncash depreciation, add the **Depreciation Tax Shield (\\(\\text{Dep} \\times \\tau\\))**.",
        tags: ["NPV", "IRR", "Depreciation Tax Shield", "Profitability Index", "Payback", "Cash Flows"],
        concepts: [
          "Initial Outlay (t=0): CapEx + NWC increase - After-tax salvage of replaced machine",
          "Annual After-Tax CF = (Cash Revenue - Cash Exp)*(1 - t) + Depreciation * t",
          "Terminal Year CF: operating CF + NWC recovery + After-tax salvage value [SV - (SV - BV)*t]",
          "NPV > 0 decision rule assumes reinvestment at WACC (superior to IRR reinvestment assumption)",
          "Profitability Index = PV of Future Inflows / Initial Investment for capital rationing"
        ],
        formulas: [
          {
            title: "Net Present Value (NPV) & After-Tax Operating CF",
            latex: "\\text{NPV} = \\sum_{t=1}^{N} \\frac{\\text{CF}_t}{(1 + r)^t} - \\text{CF}_0, \\qquad \\text{OCF}_t = (\\text{EBITDA}_t)(1 - \\tau) + \\text{Dep}_t \\cdot \\tau",
            note: "Accept mutually exclusive projects with highest positive NPV."
          }
        ],
        videos: [
          {
            title: "Project Cash Flows: What to Include & Exclude in Capital Budgeting",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=nQ8MegMQaJ8"
          },
          {
            title: "WACC Formula Explained: CAPM & After-Tax Cost of Debt | CMA & CPA BAR",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=0FkR1nPCI70"
          }
        ],
        resources: [
          {
            title: "AICPA CPA Exam Blueprints — BAR",
            source: "AICPA & CIMA",
            url: "https://www.aicpa-cima.com/resources/download/learn-what-is-tested-on-the-cpa-exam"
          }
        ]
      },
      {
        id: "bar-business-combinations",
        code: "BAR-06",
        standard: "ASC 805",
        title: "Business Combinations: Acquisition Method, Goodwill & NCI",
        level: "Advanced",
        summary:
          "Acquisition accounting under ASC 805: measuring total fair value transferred + Noncontrolling Interest (NCI) at fair value (U.S. GAAP full goodwill), adjusting identifiable net assets to acquisition-date fair value, bargain purchase gains, and transaction cost expensing.",
        tip:
          "Transaction cost treatment under ASC 805: **Legal, advisory, and valuation fees are EXPENSED** immediately. **Stock registration & SEC issuance costs reduce APIC**. **Debt issuance costs reduce Debt Carrying Value**! Never capitalize acquisition transaction fees into Goodwill.",
        tags: ["ASC 805", "Goodwill", "NCI", "Bargain Purchase", "CAR IN BIG", "Acquisition Method"],
        concepts: [
          "100% Fair Value recognition of acquiree identifiable assets & assumed liabilities (including intangibles like customer lists)",
          "Full Goodwill under U.S. GAAP = (Consideration Transferred + Fair Value of NCI) - Fair Value of Net Identifiable Assets",
          "Contingent consideration liability measured at acquisition-date FV; subsequent changes go to Net Income",
          "Measurement period up to 1 year for provisional fair values (retrospective adjustment to Goodwill)",
          "Bargain purchase (FV of Net Assets > Consideration + NCI): recognize Gain immediately in parent income statement"
        ],
        formulas: [
          {
            title: "Full Goodwill Formula (U.S. GAAP ASC 805)",
            latex: "\\text{Goodwill} = (\\text{Consideration Transferred} + \\text{FV}_{\\text{NCI}}) - \\text{FV}(\\text{Identifiable Net Assets})",
            note: "If NCI fair value is unstated, imply it as (Consideration / % Acquired) * NCI % (absent control premium)."
          }
        ],
        videos: [
          {
            title: "Introduction to Business Combinations:  CPA Exam",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=g0FdrnC6yn8"
          },
          {
            title: "Eliminating Entries:  Balance Sheet.  CPA Exam",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=vRxHqG3odns"
          }
        ],
        resources: [
          {
            title: "FASB ASC 805 Business Combinations",
            source: "FASB",
            url: "https://www.fasb.org"
          }
        ]
      },
      {
        id: "bar-consolidations-interco",
        code: "BAR-07",
        standard: "ASC 810",
        title: "Consolidations & Intercompany Profit Eliminations",
        level: "Advanced",
        summary:
          "VIE primary beneficiary model vs. voting interest (>50%), CAR IN BIG worksheet elimination entry, intercompany upstream vs. downstream inventory profit deferral, and intercompany depreciable fixed asset gain elimination.",
        tip:
          "Remember **Upstream vs. Downstream** intercompany inventory profit deferral: **Downstream** (Parent -> Sub) unrealized profit affects Parent NI 100% (no NCI adjustment). **Upstream** (Sub -> Parent) unrealized profit reduces **both Parent NI and NCI Net Income** proportionately!",
        tags: ["ASC 810", "Consolidation", "Eliminating Entries", "Intercompany", "VIE", "NCI"],
        concepts: [
          "CAR IN BIG elimination: Common Stock/APIC/Retained Earnings + Investment in Sub + NCI + Balance Sheet FV Write-ups + Identifiable Intangibles + Goodwill",
          "Eliminate 100% of intercompany A/R & A/P, sales & COGS, interest revenue & expense, and dividends",
          "Defer unrealized gross profit residing in Ending Inventory (credits Ending Inv / debits COGS)",
          "Depreciable fixed asset intercompany sale: eliminate gain on sale + excess depreciation over remaining life",
          "VIE Primary Beneficiary requires BOTH Power to direct significant activities AND Obligation to absorb losses / Right to receive benefits"
        ],
        formulas: [
          {
            title: "Unrealized Intercompany Inventory Profit",
            latex: "\\text{Unrealized Profit} = \\text{Remaining Interco Inventory} \\times \\text{Gross Profit Rate on Transfer}",
            note: "Realized automatically in the following year once sold to external third parties."
          }
        ],
        videos: [
          {
            title: "Eliminating Entries:  Balance Sheet.  CPA Exam",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=vRxHqG3odns"
          },
          {
            title: "Intercompany Transactions:  Depreciable Fixed Assets. CPA exam",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=lh-LLV2bKUE"
          }
        ],
        resources: [
          {
            title: "FASB ASC 810 Consolidation",
            source: "FASB",
            url: "https://www.fasb.org"
          }
        ]
      },
      {
        id: "bar-derivatives-fx",
        code: "BAR-08",
        standard: "ASC 815 · ASC 830",
        title: "Derivatives, Hedge Accounting & Foreign Currency (ASC 830)",
        level: "Advanced",
        summary:
          "Fair Value hedges (gains/losses on derivative AND hedged item hit Net Income) vs. Cash Flow hedges (effective portion hits OCI until forecasted transaction affects earnings), foreign currency transactions, and Remeasurement (Temporal -> NI) vs. Translation (Current Rate -> OCI).",
        tip:
          "Distinguish ASC 830 methods cleanly: **Remeasurement** (Local currency -> Functional currency, Temporal method: monetary items at current rate, nonmonetary at historical rate -> FX Gain/Loss in **Net Income**). **Translation** (Functional currency -> Reporting currency, Current Rate method: assets/liabilities at current rate -> CTA in **OCI**).",
        tags: ["ASC 815", "ASC 830", "Cash Flow Hedge", "Fair Value Hedge", "Translation", "Remeasurement"],
        concepts: [
          "Fair Value Hedge (protects existing fixed asset/liability/firm commitment FV): derivative & hedged item FV changes both go to Earnings",
          "Cash Flow Hedge (protects variable forecasted CFs or variable-rate debt): derivative FV gain/loss enters OCI (reclassified to NI when hedged CF occurs)",
          "Foreign currency transaction gain/loss on A/R or A/P denominated in foreign currency goes directly to Net Income at settlement/B/S date",
          "Temporal Method (Remeasurement) vs. Current Rate Method (Translation)",
          "Hyperinflationary economies (>100% cumulative inflation over 3 years) mandate Temporal Remeasurement directly to USD"
        ],
        formulas: [
          {
            title: "Hedge Accounting Income Statement vs. OCI Routing",
            latex: "\\text{Fair Value Hedge} \\rightarrow \\text{Net Income}, \\qquad \\text{Cash Flow Hedge} \\rightarrow \\text{OCI (until cash flow affects NI)}",
            note: "All derivatives (for hedge or speculation) are always carried at Fair Value on the balance sheet."
          }
        ],
        videos: [
          {
            title: "Hedge Accounting Explained: Fair Value vs Cash Flow Hedges",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=bxbfQCB1SfQ"
          },
          {
            title: "Foreign Currency Hedging: Forward Contract Example & Entries",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=HjYW7YwzQo0"
          },
          {
            title: "Cash Flow Hedge Foreign Currency | Advanced Accounting | CPA Exam FAR",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=lc0GYzM7P0I"
          },
          {
            title: "Foreign Currency Risk:  Futures/Options.  CPA Exam",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=UeywAI9EGwQ"
          }
        ],
        resources: [
          {
            title: "FASB ASC 815 Derivatives & ASC 830 Foreign Currency",
            source: "FASB",
            url: "https://www.fasb.org"
          }
        ]
      },
      {
        id: "bar-stock-comp-leases",
        code: "BAR-09",
        standard: "ASC 718 · ASC 842 · ASC 985",
        title: "Share-Based Compensation, Advanced Leases & Software R&D",
        level: "Intermediate",
        summary:
          "Grant-date fair value recognition of stock options & RSUs (ASC 718) over the requisite service period, windfall/shortfall tax effects hitting income tax expense, sales-type vs. direct financing lessor accounting, and software R&D capitalization windows.",
        tip:
          "Under ASC 718, equity-classified stock options are measured ONCE at **Grant-Date Fair Value** (never remeasured!). For software R&D: external sale software capitalizes AFTER **Technological Feasibility** until market release; internal-use software capitalizes during **Application Development Stage**.",
        tags: ["ASC 718", "Stock Options", "RSU", "Lessor Accounting", "Software Capitalization", "R&D"],
        concepts: [
          "Equity-classified awards fixed at Grant-Date Fair Value; Liability-classified awards (SARs in cash) remeasured every reporting date",
          "Forfeitures: estimate expected forfeitures OR account as they occur (company-wide accounting policy election)",
          "Tax windfalls/shortfalls upon option exercise go straight to Income Tax Expense (never APIC!)",
          "Lessor accounting: Sales-Type Lease (manufacturer profit at start) vs. Direct Financing Lease (selling profit deferred over lease term)",
          "R&D costs (ASC 730) generally expensed as incurred unless asset has alternative future uses"
        ],
        formulas: [
          {
            title: "Annual Equity Compensation Expense",
            latex: "\\text{Comp Expense}_t = \\frac{N_{\\text{options}} \\times \\text{Grant FV} \\times (1 - \\text{Forfeiture}) \\times t}{\\text{Vesting Years}} - \\text{Prior Recognized Exp}",
            note: "Credits Paid-In Capital — Stock Options during vesting; debits Compensation Expense."
          }
        ],
        videos: [
          {
            title: "Accounting for Stock Options",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=3UG9qOBldsQ"
          },
          {
            title: "Introduction to Accounting for Leases: Lessee. CPA Exam FAR",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=WQm9WmW5UpY"
          }
        ],
        resources: [
          {
            title: "FASB ASC 718 Compensation — Stock Compensation",
            source: "FASB",
            url: "https://www.fasb.org"
          }
        ]
      },
      {
        id: "bar-gasb-gov",
        code: "BAR-10",
        standard: "GASB 34 · GASB 54 · GASB 68",
        title: "State & Local Government: GASB 34, Major Funds & Pensions",
        level: "Advanced",
        summary:
          "Government-wide statements (full accrual, economic resources) vs. Fund statements, General/Special/Capital/Debt/Permanent Governmental Funds, Proprietary & Fiduciary Funds, the 10%/5% Major Fund determination test, and GASB 34 reconciliation schedules.",
        tip:
          "The **10% and 5% Major Fund Test** applies ONLY to Governmental Funds and Enterprise Funds (NEVER Internal Service or Fiduciary funds, and General Fund is ALWAYS major). To qualify as Major, a fund must meet \\(\\ge 10\\%\\) of its own fund category AND \\(\\ge 5\\%\\) of combined Governmental + Enterprise totals on the SAME element (Assets+Deferred Outflows, Liabilities+Deferred Inflows, Revenues, or Expenditures/Expenses).",
        tags: ["GASB 34", "Major Fund 10%/5%", "Governmental Funds", "Fiduciary Funds", "GASB Reconciliation"],
        concepts: [
          "GRASPP (Governmental — Modified Accrual): General, Special Revenue, Debt Service, Capital Projects, Permanent",
          "SE (Proprietary — Full Accrual): Internal Service & Enterprise Funds",
          "CIPPOE (Fiduciary — Full Accrual, excluded from Gov-Wide statements): Custodial, Investment Trust, Private-Purpose, Pension/OPEB Trust",
          "Major Fund Test: >=10% of category (Gov OR Ent) AND >=5% of combined (Gov + Ent) on same element",
          "Gov-Wide Reconciliation: Add Capital Assets (- Acc Depr), Subtract LT Bonds, Adjust Unavailable Revenue -> Full Accrual Net Position"
        ],
        formulas: [
          {
            title: "Major Fund Quantitative Thresholds",
            latex: "\\text{Major Fund} \\iff \\left(\\frac{X_i}{\\sum_{\\text{Category}} X} \\ge 0.10\\right) \\land \\left(\\frac{X_i}{\\sum_{\\text{Gov + Ent}} X} \\ge 0.05\\right)",
            note: "General Fund is always presented as major regardless of quantitative thresholds."
          }
        ],
        videos: [
          {
            title: "Understanding GASB 34: A Comprehensive Guide | UpKeep",
            creator: "UpKeep ",
            channelUrl: "https://www.youtube.com/@UpKeepMaintenance",
            url: "https://www.youtube.com/watch?v=GGmZoRLLSok"
          },
          {
            title: "Major Fund Rule 10% and 5% Test Governmental Accounting CPA Exam BAR",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=wxiPljO1Aq8"
          },
          {
            title: "Pension Trust Funds | Governmental Accounting | CPA Exam FAR",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=8_UuLF7hEZo"
          },
          {
            title: "Governmental Funds Explained.  CPA Exam Governmental Accounting",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=gzRngvBjYEk"
          }
        ],
        resources: [
          {
            title: "GASB Governmental Accounting Standards Board",
            source: "GASB",
            url: "https://www.gasb.org"
          }
        ]
      }
    ]
  },

  {
    id: "isc",
    code: "ISC",
    group: "Discipline",
    name: "Information Systems & Controls",
    weightNote: "Area I: 35–45% · Area II: 35–45% · Area III: 15–25%",
    examFormat: "82 MCQs · 6 TBSs · 4 Hours",
    color: "#1b4332",
    description:
      "Enterprise IT architecture, CIA security triad, NIST Cybersecurity Framework, CIS Controls, cyber threat mitigation, relational database normalization, encryption & DLP, business continuity (RTO/RPO), and AICPA SOC 1/2/3 engagements.",
    units: [
      {
        id: "isc-blueprint-architecture",
        code: "ISC-01",
        standard: "AICPA ISC · COBIT · IT Governance",
        title: "IT Governance, ERP Architecture & Processing Models",
        level: "Foundation",
        summary:
          "IT governance alignment, cloud deployment models (IaaS, PaaS, SaaS shared responsibility), ERP integration, real-time vs. batch processing, and SDLC change management segregation of duties.",
        tip:
          "Change Management Segregation of Duties is classic ISC material: **Programmers** develop/edit code in Dev/Test; **Security/Operations** promote approved code into Production; **Change Advisory Board (CAB)** approves changes. Programmers must NEVER have write access to Production.",
        tags: ["IT Governance", "SaaS/PaaS/IaaS", "ERP", "Change Management", "SDLC"],
        concepts: [
          "Cloud Shared Responsibility: SaaS (provider manages app/runtime/infra), PaaS (customer manages app/data), IaaS (customer manages OS/app/data)",
          "SDLC phases: Planning -> Analysis -> Design -> Development -> Testing (Unit, System, UAT) -> Implementation -> Maintenance",
          "Parallel vs. Plunge (Direct Cutover) vs. Phased vs. Pilot system conversion strategies",
          "IT General Controls (ITGCs): Access, Change Management, Backup/Operations support Application Controls",
          "Batch totals: Financial totals, Hash totals (meaningless sum like account IDs), Record counts"
        ],
        formulas: [
          {
            title: "Cloud Responsibility Boundary Gradient",
            latex: "\\text{On-Prem} \\supset \\text{IaaS (OS+App)} \\supset \\text{PaaS (App+Data)} \\supset \\text{SaaS (Data+IAM Only)}",
            note: "Customer ALWAYS retains ultimate ownership & governance accountability for data and user access."
          }
        ],
        videos: [
          {
            title: "What's on the CPA ISC Exam-Information Systems and Controls--Lets Talk ISC!! by Darius Clark",
            creator: "Darius Clark",
            channelUrl: "https://www.youtube.com/@i75CPAReview",
            url: "https://www.youtube.com/watch?v=w1fUUn778Eo"
          },
          {
            title: "CPA ISC Exam- CIA Security Triad-Darius Clark-Information Systems and Controls-i75 CPA Review",
            creator: "Darius Clark",
            channelUrl: "https://www.youtube.com/@i75CPAReview",
            url: "https://www.youtube.com/watch?v=nMFITG_XRe8"
          }
        ],
        resources: [
          {
            title: "AICPA CPA Exam Blueprints — ISC Section",
            source: "AICPA & CIMA",
            url: "https://www.aicpa-cima.com/resources/download/learn-what-is-tested-on-the-cpa-exam"
          }
        ]
      },
      {
        id: "isc-cia-triad",
        code: "ISC-02",
        standard: "CIA Triad · Zero Trust · IAM",
        title: "CIA Security Triad, Authentication & Access Control",
        level: "Core",
        summary:
          "Confidentiality (preventing unauthorized disclosure), Integrity (preventing unauthorized modification), Availability (ensuring timely reliable access), MFA factors, RBAC vs. ABAC, and Principle of Least Privilege.",
        tip:
          "Map controls directly to CIA: **Encryption & RBAC** primarily enforce **Confidentiality**; **Cryptographic Hashes, Checksums & Digital Signatures** enforce **Integrity** (and non-repudiation); **Redundancy, RAID, UPS & DDoS Mitigation** enforce **Availability**.",
        tags: ["CIA Triad", "MFA", "RBAC", "Least Privilege", "Non-Repudiation", "Zero Trust"],
        concepts: [
          "Three MFA factor classes: Something you know (password), have (token/phone), are (biometric)",
          "Access models: DAC (owner decides), MAC (clearance labels), RBAC (job role), ABAC (dynamic context attributes)",
          "Zero Trust Architecture: 'Never trust, always verify' with micro-segmentation",
          "Digital Signatures = Sender encrypts message hash with Sender's Private Key (provides Integrity + Authentication + Non-repudiation)",
          "Dual custody / Two-person rule and Periodic User Access Reviews"
        ],
        formulas: [
          {
            title: "CIA Security Mapping",
            latex: "\\text{C: Encryption/IAM}, \\quad \\text{I: Hashing/Input Edits}, \\quad \\text{A: Redundancy/RTO-RPO}",
            note: "Authentication proves WHO a user is; Authorization defines WHAT the user may access."
          }
        ],
        videos: [
          {
            title: "CPA ISC Exam- CIA Security Triad-Darius Clark-Information Systems and Controls-i75 CPA Review",
            creator: "Darius Clark",
            channelUrl: "https://www.youtube.com/@i75CPAReview",
            url: "https://www.youtube.com/watch?v=nMFITG_XRe8"
          },
          {
            title: "CPA ISC Exam-Security-Controls and Mitigation. By Darius Clark-#cpaexam",
            creator: "Darius Clark",
            channelUrl: "https://www.youtube.com/@i75CPAReview",
            url: "https://www.youtube.com/watch?v=tR2RJ2Tv6yc"
          }
        ],
        resources: [
          {
            title: "NIST Cybersecurity Framework Official Portal",
            source: "NIST",
            url: "https://www.nist.gov/cyberframework"
          }
        ]
      },
      {
        id: "isc-nist-identify-tiers",
        code: "ISC-03",
        standard: "NIST CSF",
        title: "NIST Cybersecurity Framework: Functions, Tiers & Profiles",
        level: "Core",
        summary:
          "NIST CSF Core Functions (Govern, Identify, Protect, Detect, Respond, Recover), four Implementation Tiers (Tier 1 Partial, Tier 2 Risk Informed, Tier 3 Repeatable, Tier 4 Adaptive), and Current vs. Target Profiles for gap remediation.",
        tip:
          "Note how NIST CSF differentiates **Tiers** (how sophisticated an organization's risk management process is — Tiers are NOT maturity certification levels to chase blindly!) from **Profiles** (Current Profile vs. Target Profile comparison used to prioritize security investments).",
        tags: ["NIST CSF", "Identify", "Implementation Tiers", "Target Profile", "Govern"],
        concepts: [
          "CSF Core Functions: Govern, Identify (assets, business environment, risk), Protect, Detect, Respond, Recover",
          "Tier 1 (Partial / ad-hoc) -> Tier 2 (Risk Informed) -> Tier 3 (Repeatable / formal policy) -> Tier 4 (Adaptive / continuous real-time)",
          "Profiles align business objectives, threat environment, and cybersecurity outcomes",
          "Current Profile minus Target Profile highlights priority control gaps",
          "Supply Chain Risk Management (SCRM) inside Govern & Identify"
        ],
        formulas: [
          {
            title: "NIST CSF Gap Remediation Planning",
            latex: "\\text{Remediation Action Plan} = \\text{Target Profile} - \\text{Current Profile}",
            note: "Prioritized according to business impact, risk appetite, and budget constraints."
          }
        ],
        videos: [
          {
            title: "Mastering the Identify Function | ISC CPA Exam Prep",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=VRI6-zIuc1U"
          },
          {
            title: "NIST 4 Tiers Explained for the CPA Exam | Cybersecurity Framework Simplified",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=5LSCaOXC0ls"
          },
          {
            title: "NIST Profile Explained | CPA Exam ISC",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=BdjXvPY5I-M"
          }
        ],
        resources: [
          {
            title: "NIST Cybersecurity Framework (CSF)",
            source: "NIST",
            url: "https://www.nist.gov/cyberframework"
          }
        ]
      },
      {
        id: "isc-nist-respond-recover",
        code: "ISC-04",
        standard: "NIST SP 800-61 · NIST CSF",
        title: "Incident Response Lifecycle & NIST Respond / Recover",
        level: "Intermediate",
        summary:
          "Incident Response phases (Preparation, Detection & Analysis, Containment/Eradication/Recovery, Post-Incident Lessons Learned), SIEM log correlation, forensic chain of custody, and post-breach SEC materiality disclosures.",
        tip:
          "During a live security breach, **Containment** (isolating affected segments/hosts to stop spread while preserving forensic evidence) MUST occur BEFORE **Eradication** (wiping malware/closing root vulnerability) and **Recovery** (restoring verified clean backups).",
        tags: ["Incident Response", "NIST Respond", "SIEM", "Containment", "Forensics"],
        concepts: [
          "Preparation -> Detection & Analysis -> Containment -> Eradication -> Recovery -> Post-Incident Activity",
          "SIEM aggregates firewall, endpoint, IAM, and server logs for real-time correlation & alerting",
          "Chain of custody preserves bit-stream images, timestamps, and cryptographic hashes for legal admissibility",
          "External communications plan: legal counsel, regulators, law enforcement, cyber insurer",
          "Lessons learned feeds updated Threat Intelligence and Target Profile"
        ],
        formulas: [
          {
            title: "Incident Containment-First Sequence",
            latex: "\\text{Detect} \\rightarrow \\text{Contain (Isolate)} \\rightarrow \\text{Preserve Evidence} \\rightarrow \\text{Eradicate} \\rightarrow \\text{Recover}",
            note: "Rebooting or wiping a compromised host prematurely destroys volatile memory artifacts."
          }
        ],
        videos: [
          {
            title: "NIST Respond Function Explained | CPA Exam Cybersecurity Framework Simplified",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=iIqNWY3YTKA"
          },
          {
            title: "Cybersecurity and Cyber Attacks Overview. Information Systems and Controls ISC CPA exam",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=65A7XE2RmGo"
          }
        ],
        resources: [
          {
            title: "NIST CSF Respond & Recover Documentation",
            source: "NIST",
            url: "https://www.nist.gov/cyberframework"
          }
        ]
      },
      {
        id: "isc-cis-controls",
        code: "ISC-05",
        standard: "CIS Critical Security Controls v8",
        title: "CIS Controls, Implementation Groups & System Hardening",
        level: "Core",
        summary:
          "Prioritized CIS Controls v8 (Asset Inventory #1/#2, Data Protection #3, Secure Configuration #4, Account Management #5/#6, Vulnerability Management #7, Audit Log Management #8) and Implementation Groups IG1 (Essential Hygiene), IG2, and IG3.",
        tip:
          "**CIS Control 1 & 2** (Inventory and Control of Enterprise Assets & Software Assets) sit first because you cannot protect, patch, or monitor devices and software you don't know exist. **IG1** represents essential cyber hygiene achievable by every SME.",
        tags: ["CIS Controls", "IG1", "Vulnerability Management", "Hardening", "Patch Management"],
        concepts: [
          "Implementation Groups: IG1 (essential hygiene), IG2 (moderate complexity/scale), IG3 (mature high-threat enterprises)",
          "CIS Controls 1–4: Hardware Inventory, Software Inventory, Data Protection, Secure Configuration",
          "CIS Controls 5–8: Account Management, Access Control, Continuous Vulnerability Mgmt, Audit Log Mgmt",
          "Endpoint hardening: disabling unused ports/services, removing default accounts, patching critical CVEs",
          "Vulnerability scanning (automated passive identification) vs. Penetration testing (active exploitation simulation)"
        ],
        formulas: [
          {
            title: "Risk Reduction Exposure Window",
            latex: "\\text{Exposure Window} = \\text{Time to Detect Vulnerability} + \\text{Mean Time to Patch (MTTP)}",
            note: "Continuous automated vulnerability scanning + prioritized CVSS patching minimizes MTTP."
          }
        ],
        videos: [
          {
            title: "Center for Internet Security Controls | Information Systems and Controls ISC CPA Exam 1 to 3",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=9YIv98NP-sw"
          },
          {
            title: "CPA ISC Exam-Security-Controls and Mitigation. By Darius Clark-#cpaexam",
            creator: "Darius Clark",
            channelUrl: "https://www.youtube.com/@i75CPAReview",
            url: "https://www.youtube.com/watch?v=tR2RJ2Tv6yc"
          }
        ],
        resources: [
          {
            title: "NIST Cybersecurity & Control Benchmarks",
            source: "NIST",
            url: "https://www.nist.gov/cyberframework"
          }
        ]
      },
      {
        id: "isc-threats-mitigation",
        code: "ISC-06",
        standard: "MITRE ATT&CK · Security Controls",
        title: "Cyber Threat Vectors & Preventive / Detective / Corrective Controls",
        level: "Core",
        summary:
          "Social engineering (phishing, spear-phishing, BEC), ransomware, SQL injection (SQLi), cross-site scripting (XSS), DDoS, man-in-the-middle (MitM), and matching attacks with Preventive, Detective, or Corrective technical controls.",
        tip:
          "Classic ISC MCQ pairings: **SQL Injection** is prevented by **Parameterized Queries (Prepared Statements)** and input validation; **Phishing / BEC** is mitigated by DMARC/SPF/DKIM, security awareness, and out-of-band callback verification for wire transfers; **Ransomware** recovery relies on **offline/immutable 3-2-1 backups**.",
        tags: ["Phishing", "SQL Injection", "Ransomware", "DDoS", "Preventive Controls", "Firewall"],
        concepts: [
          "Preventive (Firewalls, IPS, MFA, Parameterized Queries) vs. Detective (IDS, SIEM logs, FIM) vs. Corrective (Backups, Patching)",
          "Business Email Compromise (BEC): wire transfer fraud via executive impersonation",
          "SQL Injection vs. Cross-Site Scripting (XSS) vs. Cross-Site Request Forgery (CSRF)",
          "Network defense in depth: DMZ, WAF, Next-Gen Firewall, IDS vs. IPS, Network Segmentation",
          "Zero-day exploit (no vendor patch yet) vs. unpatched known CVE"
        ],
        formulas: [
          {
            title: "Quantitative Cyber Risk (ALE)",
            latex: "\\text{SLE} = \\text{Asset Value} \\times \\text{EF}, \\qquad \\text{ALE} = \\text{SLE} \\times \\text{ARO}",
            note: "A control is cost-effective when Control Annual Cost < (ALE_before - ALE_after)."
          }
        ],
        videos: [
          {
            title: "Cybersecurity and Cyber Attacks Overview. Information Systems and Controls ISC CPA exam",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=65A7XE2RmGo"
          },
          {
            title: "CPA ISC Exam-Security-Controls and Mitigation. By Darius Clark-#cpaexam",
            creator: "Darius Clark",
            channelUrl: "https://www.youtube.com/@i75CPAReview",
            url: "https://www.youtube.com/watch?v=tR2RJ2Tv6yc"
          }
        ],
        resources: [
          {
            title: "NIST Security Guidance & Threat Controls",
            source: "NIST",
            url: "https://www.nist.gov/cyberframework"
          }
        ]
      },
      {
        id: "isc-data-normalization",
        code: "ISC-07",
        standard: "Relational DBMS · ETL · SQL",
        title: "Database Modeling, Keys & Normalization (1NF to 3NF)",
        level: "Intermediate",
        summary:
          "Relational schemas, Primary & Foreign Keys (referential integrity), REA business process modeling, Data Warehouses vs. Data Lakes, ETL pipelines, and Normal Forms (1NF eliminating repeating groups, 2NF partial dependencies, 3NF transitive dependencies).",
        tip:
          "Memorize the Normal Form progression for ISC TBS questions: **1NF** = atomic values (no repeating groups); **2NF** = in 1NF + NO partial dependencies on part of a composite PK; **3NF** = in 2NF + NO transitive dependencies (non-key attribute depending on another non-key attribute).",
        tags: ["Normalization", "1NF/2NF/3NF", "Primary Key", "Foreign Key", "SQL", "ETL", "Data Warehouse"],
        concepts: [
          "Entity Integrity (PK non-null & unique) vs. Referential Integrity (FK matches valid PK or null)",
          "1NF (atomic attributes) -> 2NF (full functional dependency on entire composite PK) -> 3NF (zero transitive dependencies)",
          "OLTP (normalized, high transaction concurrency) vs. OLAP / Data Warehouse (star/snowflake schemas for analytics)",
          "SQL SELECT/JOIN/GROUP BY/HAVING query filtering and aggregation fundamentals",
          "Data governance: Data Owner (accountable), Data Steward (quality/metadata), Data Custodian (IT storage/backups)"
        ],
        formulas: [
          {
            title: "Normal Form Dependency Rules",
            latex: "\\text{1NF (Atomic)} \\rightarrow \\text{2NF (No } \\text{Partial}\\, \\text{PK Dep)} \\rightarrow \\text{3NF (No } \\text{NonKey} \\to \\text{NonKey)}",
            note: "3NF eliminates update, insertion, and deletion anomalies."
          }
        ],
        videos: [
          {
            title: "Introduction Data Normalization Information Systems and Controls ISC CPA Exam",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=44FFUwea6Ug"
          },
          {
            title: "What's on the CPA ISC Exam-Information Systems and Controls--Lets Talk ISC!! by Darius Clark",
            creator: "Darius Clark",
            channelUrl: "https://www.youtube.com/@i75CPAReview",
            url: "https://www.youtube.com/watch?v=w1fUUn778Eo"
          }
        ],
        resources: [
          {
            title: "AICPA ISC Data Management Blueprint",
            source: "AICPA & CIMA",
            url: "https://www.aicpa-cima.com/resources/download/learn-what-is-tested-on-the-cpa-exam"
          }
        ]
      },
      {
        id: "isc-data-protection",
        code: "ISC-08",
        standard: "Cryptography · Privacy · DLP",
        title: "Encryption (AES/TLS/PKI), DLP & Data Privacy Laws",
        level: "Intermediate",
        summary:
          "Symmetric (AES — fast bulk data-at-rest) vs. Asymmetric (RSA/ECC — key exchange & digital signatures), hashing (SHA-256), TLS in-transit encryption, Data Loss Prevention (DLP), tokenization vs. masking, and GDPR/CCPA privacy principles.",
        tip:
          "In Public Key Infrastructure (PKI): to send a **Confidential** message, encrypt with the **Recipient's Public Key** (only Recipient's Private Key can decrypt). To create a **Digital Signature**, encrypt the hash with the **Sender's Private Key** (anyone verifies with Sender's Public Key).",
        tags: ["AES", "PKI", "TLS", "Hashing", "DLP", "GDPR", "Tokenization"],
        concepts: [
          "Data at Rest (AES-256 full-disk/database encryption), Data in Transit (TLS 1.3/VPN), Data in Use",
          "Symmetric cryptography (single shared key, fast) vs. Asymmetric cryptography (public/private key pair, slower)",
          "Cryptographic hash functions: fixed-length, one-way, collision-resistant (never decryptable)",
          "DLP rules inspecting endpoint, network egress, and cloud storage for PII/PCI patterns",
          "GDPR / CCPA data subject rights: access, rectification, portability, erasure ('right to be forgotten')"
        ],
        formulas: [
          {
            title: "PKI Key Selection Matrix",
            latex: "\\text{Confidentiality} = E_{\\text{Recip.Pub}}(M), \\qquad \\text{Signature} = E_{\\text{Sender.Priv}}(H(M))",
            note: "Hybrid TLS uses asymmetric handshake to safely exchange an ephemeral symmetric AES session key."
          }
        ],
        videos: [
          {
            title: "Data Protection Controls: Encryption, DLP and Cloud Data Security",
            creator: "CyberAI Learning Lab",
            channelUrl: "https://www.youtube.com/@CyberAILearningLab",
            url: "https://www.youtube.com/watch?v=cVI0SiWL6C4"
          },
          {
            title: "What Is Data Protection in Cybersecurity? Encryption, Backups, and Data Security Explained",
            creator: "Correlation One",
            channelUrl: "https://www.youtube.com/@CorrelationOne",
            url: "https://www.youtube.com/watch?v=U7yBvIjRiBA"
          }
        ],
        resources: [
          {
            title: "NIST Data Protection & Cryptographic Standards",
            source: "NIST",
            url: "https://www.nist.gov/cyberframework"
          }
        ]
      },
      {
        id: "isc-bcdr-resilience",
        code: "ISC-09",
        standard: "BIA · BCP · DRP",
        title: "Business Continuity (BCP) & Disaster Recovery (RTO / RPO)",
        level: "Core",
        summary:
          "Business Impact Analysis (BIA), Recovery Time Objective (RTO — maximum tolerable downtime), Recovery Point Objective (RPO — maximum acceptable data loss age), Hot/Warm/Cold recovery sites, and backup schemes (Full, Incremental, Differential).",
        tip:
          "Distinguish **RTO vs. RPO** cleanly: **RTO** looks *forward* in time (how fast systems must come back online after outage). **RPO** looks *backward* in time (how old the last backup can be — e.g., RPO = 15 min mandates replication/snapshots at least every 15 min). Lower RTO/RPO requires Hot Sites and costs more.",
        tags: ["RTO", "RPO", "BCP", "DRP", "BIA", "Hot Site", "3-2-1 Backups"],
        concepts: [
          "BIA identifies critical processes, Maximum Tolerable Downtime (MTD), RTO, and RPO",
          "Hot Site (minutes/hours, fully configured live mirror) vs. Warm Site (days, hardware ready, needs data restore) vs. Cold Site (weeks, empty shell)",
          "Backup tradeoffs: Full (slowest backup, fastest restore) -> Incremental (fastest backup, slowest multi-tape restore) -> Differential (full + latest diff)",
          "3-2-1-1 Backup Rule: 3 copies, 2 media types, 1 offsite, 1 immutable/air-gapped against ransomware",
          "DRP testing ladder: Checklist -> Tabletop walkthrough -> Simulation -> Parallel test -> Full interruption cutover"
        ],
        formulas: [
          {
            title: "Recovery Window Constraint",
            latex: "\\text{RTO} + \\text{Work Recovery Time (WRT)} \\le \\text{Maximum Tolerable Downtime (MTD)}",
            note: "RPO sets maximum interval between backups or asynchronous database replication lag."
          }
        ],
        videos: [
          {
            title: "🔥 The Ultimate Guide to Disaster Recovery: RTO, RPO, & Failover!",
            creator: "ByteMonk",
            channelUrl: "https://www.youtube.com/@ByteMonk",
            url: "https://www.youtube.com/watch?v=OmASCUJEVy8"
          },
          {
            title: "Cloud Disaster Recovery Explained: RTO, RPO, Failover & Backups",
            creator: "Shubham Sahoo",
            channelUrl: "https://www.youtube.com/@BuildIn10",
            url: "https://www.youtube.com/watch?v=U9buG99C1XQ"
          },
          {
            title: "Disaster Recovery Plan (DRP). CPA Exam BAR",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=8JowDjVCIFc"
          },
          {
            title: "Lecture 19 - BCDR | Business Continuity and Disaster Recover | RPO | RTO | BIA | RSL | CCSP | ISC2",
            creator: "CCSP Certified",
            channelUrl: "https://www.youtube.com/@ccspcertified",
            url: "https://www.youtube.com/watch?v=97t-gMEG7jA"
          }
        ],
        resources: [
          {
            title: "NIST Contingency Planning & Resilience Guidance",
            source: "NIST",
            url: "https://www.nist.gov/cyberframework"
          }
        ]
      },
      {
        id: "isc-soc-engagements",
        code: "ISC-10",
        standard: "AICPA Trust Services Criteria · AT-C",
        title: "SOC 1, SOC 2 & SOC 3 Reporting, Type 1/2 & Carve-Out",
        level: "Advanced",
        summary:
          "AICPA System and Organization Controls (SOC 1 for ICFR, SOC 2 restricted-use across Security/Availability/Processing Integrity/Confidentiality/Privacy, SOC 3 general-use seal), Type 1 vs. Type 2 opinions, and Inclusive vs. Carve-Out subservice methods.",
        tip:
          "**Security** (Common Criteria) is the ONLY mandatory category in every SOC 2 report; the remaining 4 Trust Services Criteria (Availability, Processing Integrity, Confidentiality, Privacy) are optional! **Carve-Out** omits a subservice organization's controls (describing only monitoring & CUECs), whereas **Inclusive** brings them into scope.",
        tags: ["SOC 1", "SOC 2", "SOC 3", "Trust Services Criteria", "Carve-Out", "Inclusive", "CUEC"],
        concepts: [
          "SOC 1 (ICFR at service org — restricted to management, user entities & user auditors)",
          "SOC 2 (Trust Services Criteria — Security mandatory + optional A/PI/C/P — restricted distribution)",
          "SOC 3 (Trust Services Criteria general-use report without detailed system description or test table)",
          "Type 1 (fairness of description + design suitability as of a point in time) vs. Type 2 (+ operating effectiveness over a period)",
          "Subservice organizations: Inclusive Method vs. Carve-Out Method; Complementary User Entity Controls (CUECs)"
        ],
        formulas: [
          {
            title: "SOC Matrix Classification",
            latex: "\\text{ICFR} \\rightarrow \\text{SOC 1}; \\qquad \\text{TSP (Restricted)} \\rightarrow \\text{SOC 2}; \\qquad \\text{TSP (Public)} \\rightarrow \\text{SOC 3}",
            note: "All SOC 1 and SOC 2 engagements are conducted under AICPA Attestation Standards (AT-C 320 / AT-C 205)."
          }
        ],
        videos: [
          {
            title: "Service Organizations:  SOC 1 SOC 2 and Soc 3. Information Systems and Controls ISC CPA Exam",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=phlV2EzVfsg"
          },
          {
            title: "SOC 2 Engagement Walk Through. Information Systems and Controls ISC CPA Exam",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=8tbcoooEkEg"
          }
        ],
        resources: [
          {
            title: "AICPA SOC Reporting & ISC Exam Blueprints",
            source: "AICPA & CIMA",
            url: "https://www.aicpa-cima.com/resources/download/learn-what-is-tested-on-the-cpa-exam"
          }
        ]
      }
    ]
  },

  {
    id: "tcp",
    code: "TCP",
    group: "Discipline",
    name: "Tax Compliance & Planning",
    weightNote: "Area I: 30–40% · Area II: 30–40% · Area III: 10–20% · Area IV: 10–20%",
    examFormat: "68 MCQs · 7 TBSs · 4 Hours",
    color: "#3d2c0f",
    description:
      "Individual tax planning (ISOs/NSOs, retirement plans, AMT, passive loss limits, transfer/trust taxation), advanced property exchanges, C/S/Partnership structuring, stock redemptions, liquidations, and international GILTI compliance.",
    units: [
      {
        id: "tcp-blueprint-strategy",
        code: "TCP-01",
        standard: "AICPA TCP Blueprint · Tax Planning",
        title: "Tax Planning Architecture, Timing & Income Shifting",
        level: "Foundation",
        summary:
          "Four tax planning pillars (accelerating deductions vs. deferring income across marginal brackets, entity conversion, kiddie tax limits on unearned child income, and Net Investment Income Tax 3.8% NIIT + 0.9% Additional Medicare).",
        tip:
          "Remember **3.8% Net Investment Income Tax (NIIT)** applies to the **LESSER** of (1) Net Investment Income OR (2) Modified AGI minus threshold ($200k Single / $250k MFJ). Active trade or business income (where taxpayer materially participates) is exempt from NIIT!",
        tags: ["Tax Planning", "NIIT 3.8%", "Kiddie Tax", "Bracket Arbitrage", "TCP"],
        concepts: [
          "Timing deferral value when future tax rate <= current rate (PV of deferred tax outlay)",
          "Income shifting limits: Assignment of Income doctrine & Kiddie Tax (child unearned income > threshold taxed at parents' marginal rate)",
          "3.8% NIIT on passive/investment income above $200k/$250k MAGI; 0.9% Additional Medicare on earned income",
          "Loss harvesting vs. 30-day before/after Wash Sale disallowance rule (§ 1091)",
          "Estimated tax safe harbors: 90% current year OR 100% prior year (110% if prior AGI > $150k)"
        ],
        formulas: [
          {
            title: "Net Investment Income Tax (IRC § 1411)",
            latex: "\\text{NIIT} = 0.038 \\times \\min\\!\\big(\\text{NII},\\; \\max(0,\\, \\text{MAGI} - \\text{Threshold})\\big)",
            note: "Threshold = $250,000 MFJ / $200,000 Single / $125,000 MFS."
          }
        ],
        videos: [
          {
            title: "CPA TCP Exam Changes and Content for 2026-By Darius Clark.",
            creator: "Darius Clark",
            channelUrl: "https://www.youtube.com/@i75CPAReview",
            url: "https://www.youtube.com/watch?v=J3eymMAN3X0"
          },
          {
            title: "CPA TCP Exam-Did You Fail the TCP Exam-Must Know TCP Topics-By Darius Clark-i75 CPA Review-",
            creator: "Darius Clark",
            channelUrl: "https://www.youtube.com/@i75CPAReview",
            url: "https://www.youtube.com/watch?v=0EpL3DzazOE"
          }
        ],
        resources: [
          {
            title: "AICPA CPA Exam Blueprints — TCP Section",
            source: "AICPA & CIMA",
            url: "https://www.aicpa-cima.com/resources/download/learn-what-is-tested-on-the-cpa-exam"
          }
        ]
      },
      {
        id: "tcp-compensation-iso",
        code: "TCP-02",
        standard: "IRC §§ 83 · 421 · 422",
        title: "Owner Compensation, ISOs vs. NSOs & Restricted Stock",
        level: "Intermediate",
        summary:
          "Taxation of Nonqualified Stock Options (NSOs — ordinary compensation at exercise), Incentive Stock Options (ISOs — AMT spread at exercise; LTCG if 2-yr-grant / 1-yr-exercise satisfied), § 83(b) elections within 30 days, and C-Corp vs. S-Corp owner compensation tradeoffs.",
        tip:
          "For **ISOs**, regular tax triggers **$0 income at exercise**, BUT the bargain element (\\(\\text{FMV} - \\text{Strike Price}\\)) IS an **AMT Preference adjustment** in the year of exercise! Selling before 2 years from grant AND 1 year from exercise turns the bargain spread into ordinary compensation (disqualifying disposition).",
        tags: ["ISO", "NSO", "Section 83(b)", "Reasonable Compensation", "Executive Bonus"],
        concepts: [
          "NSO: ordinary income & employer deduction at exercise = (FMV - Strike); future appreciation = capital gain",
          "ISO holding rules: >2 yrs from grant AND >1 yr from exercise -> 100% LTCG; otherwise disqualifying disposition",
          "Restricted Stock § 83(b) irrevocable election within 30 days locks in low FMV as ordinary wage; starts CG clock early",
          "C-Corp excessive compensation risk (reclassified as nondeductible dividend) vs. S-Corp unreasonably low salary risk (IRS assesses FICA)",
          "Section 162(m) $1M executive compensation deduction cap for public corporations"
        ],
        formulas: [
          {
            title: "ISO AMT Adjustment & Qualifying Gain",
            latex: "\\text{AMT Adj}_{\\text{ex}} = (\\text{FMV}_{\\text{ex}} - K) \\cdot N, \\qquad \\text{Qualifying LTCG}_{\\text{sale}} = (\\text{Sale Price} - K) \\cdot N",
            note: "Regular tax basis starts at Strike Price K, whereas AMT basis includes the exercise spread."
          }
        ],
        videos: [
          {
            title: "Taxability of Compensation of Owners. Tax Compliance and Planning. CPA Exam TCP",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=d14Z1FT-yfY"
          },
          {
            title: "Incentive Stock Options Explained",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=g9jEgr5n9lc"
          },
          {
            title: "CPA FAR Exam-Executive Bonuses-By Darius Clark-i75 CPA Review",
            creator: "Darius Clark",
            channelUrl: "https://www.youtube.com/@i75CPAReview",
            url: "https://www.youtube.com/watch?v=tXSibPEr2qo"
          }
        ],
        resources: [
          {
            title: "IRS Pub 525 Taxable & Nontaxable Income",
            source: "IRS",
            url: "https://www.irs.gov/publications"
          }
        ]
      },
      {
        id: "tcp-retirement-planning",
        code: "TCP-03",
        standard: "IRC §§ 401 · 408 · 408A",
        title: "Retirement Planning: Traditional/Roth IRA, 401(k) & RMDs",
        level: "Core",
        summary:
          "Deductible Traditional IRA active-participant phaseouts vs. Roth IRA MAGI phaseouts, Roth conversions (no income cap!), 401(k) elective deferrals + employer match, SEP-IRA / SIMPLE plans, 10% early withdrawal exceptions, and SECURE 2.0 RMD age 73 rules.",
        tip:
          "Never confuse **Traditional IRA deductibility phaseout** (ONLY applies if taxpayer or spouse is covered by an employer retirement plan!) with **Roth IRA contribution phaseout** (applies to EVERYONE above MAGI limit, regardless of employer plan coverage!). Also remember Roth accounts have **NO lifetime RMDs**.",
        tags: ["Traditional IRA", "Roth IRA", "401(k)", "SEP IRA", "RMD", "SECURE 2.0"],
        concepts: [
          "Traditional IRA: tax-deductible For AGI if neither spouse covered by work plan (or below MAGI phaseout)",
          "Roth IRA: nondeductible contributions, tax-free qualified distributions (5-year rule + age 59.5/death/disability/first home $10k)",
          "SEP-IRA self-employed contribution cap: 20% of net self-employment earnings (= Net SE - 1/2 SE Tax)",
          "10% early distribution exceptions: Disability, Death, Medical (>7.5% AGI), Education (IRA), First home ($10k IRA), 55 separation (401k)",
          "Required Minimum Distributions (RMDs) beginning age 73 under SECURE 2.0 (25% / 10% reduced excise penalty)"
        ],
        formulas: [
          {
            title: "Self-Employed Effective SEP Contribution Rate",
            latex: "\\text{Max SEP} = 0.20 \\times \\left(\\text{Net Sch. C Profit} - \\tfrac{1}{2} \\text{SE Tax}\\right)",
            note: "Because the 25% plan rate applies AFTER deducting the contribution itself: 0.25 / (1 + 0.25) = 20%."
          }
        ],
        videos: [
          {
            title: "CPA TCP Exam-Retirement Planning-Traditional and Roth IRA and 401(k) by Darius Clark-i75cpareview",
            creator: "Darius Clark",
            channelUrl: "https://www.youtube.com/@i75CPAReview",
            url: "https://www.youtube.com/watch?v=Kx4sfCZU1Mc"
          },
          {
            title: "CPA TCP Exam-Did You Fail the TCP Exam-Must Know TCP Topics-By Darius Clark-i75 CPA Review-",
            creator: "Darius Clark",
            channelUrl: "https://www.youtube.com/@i75CPAReview",
            url: "https://www.youtube.com/watch?v=0EpL3DzazOE"
          }
        ],
        resources: [
          {
            title: "IRS Pub 590-A & 590-B IRAs",
            source: "IRS",
            url: "https://www.irs.gov/publications"
          }
        ]
      },
      {
        id: "tcp-amt-planning",
        code: "TCP-04",
        standard: "IRC §§ 55–59 · Form 6251",
        title: "Individual Alternative Minimum Tax (AMT) & Credit",
        level: "Intermediate",
        summary:
          "Computing Alternative Minimum Taxable Income (AMTI = Regular Taxable Income +/- Adjustments + Tax Preferences), standard deduction addback, private activity bond interest, ISO bargain spread, exemption phaseout (25%), and 26%/28% AMT brackets.",
        tip:
          "Remember **PANIC TIMME** addbacks for Individual AMT: Private activity municipal bond interest (+), Standard deduction added back (+), SALT taxes deducted on Schedule A added back (+), and Incentive Stock Option (ISO) exercise spread (+). Remember **Minimum Tax Credit (MTC)** carries forward ONLY for deferral timing adjustments (like ISO & depreciation), NOT exclusion items!",
        tags: ["AMT", "AMTI", "Form 6251", "Minimum Tax Credit", "Private Activity Bonds"],
        concepts: [
          "Starting point: Regular Taxable Income + Standard Deduction (if taken) or SALT taxes itemized",
          "Key Timing Adjustments: ISO exercise spread (+), MACRS vs. ADS depreciation (+/-), LT contract completed-contract addback",
          "Permanent Preferences: Private activity muni bond interest (+), excess percentage depletion (+)",
          "AMT Exemption reduced by 25% of excess AMTI above statutory phaseout threshold",
          "Tentative Minimum Tax (26% up to bracket breakpoint, 28% above; LTCG keeps preferential rates) minus Regular Tax = AMT"
        ],
        formulas: [
          {
            title: "Individual AMT Computation",
            latex: "\\text{AMTI} = \\text{Reg. TI} + \\text{Adj.} + \\text{Pref.}, \\qquad \\text{AMT} = \\max(0,\\; \\text{TMT} - \\text{Regular Tax})",
            note: "Exemption = Base Exemption - 0.25 * max(0, AMTI - Phaseout Floor)."
          }
        ],
        videos: [
          {
            title: "⚖️ Alternative Minimum Tax Simulation Explained — CPA Exam REG | Federal Income Tax Course",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=28D-RluKkDQ"
          },
          {
            title: "Alternative Minimum Tax (AMT) & AMTI | CPA TCP",
            creator: "CPA Exam Prep",
            channelUrl: "https://www.youtube.com/@CPAExamPrepChannel",
            url: "https://www.youtube.com/watch?v=e00X1xjAb_g"
          }
        ],
        resources: [
          {
            title: "IRS Form 6251 Instructions (AMT)",
            source: "IRS",
            url: "https://www.irs.gov/publications"
          }
        ]
      },
      {
        id: "tcp-passive-loss",
        code: "TCP-05",
        standard: "IRC §§ 465 · 469 · 461(l)",
        title: "Loss Limitations: Basis, At-Risk, Passive Activity & § 461(l)",
        level: "Core",
        summary:
          "Strict four-hurdle loss ordering for pass-through losses: (1) Tax Basis, (2) At-Risk (§ 465), (3) Passive Activity Loss (§ 469 + $25k Rental Real Estate Mom-and-Pop exception phasing out 50% above $100k MAGI), and (4) Excess Business Loss (§ 461(l)).",
        tip:
          "ALWAYS apply the 4 loss hurdles in strict sequence: **1. Basis -> 2. At-Risk -> 3. Passive Loss (PAL) -> 4. Excess Business Loss § 461(l)**. Remember the Mom-and-Pop Active Participation Rental Exception: up to **$25,000** against active/portfolio income, reduced by **50 cents per dollar** of MAGI above **$100,000** (completely gone at $150,000!).",
        tags: ["Passive Loss", "At-Risk", "Section 469", "Mom and Pop Exception", "Section 461(l)", "Loss Ordering"],
        concepts: [
          "Four sequential loss hurdles: Tax Basis -> At-Risk (qualified nonrecourse real estate counts) -> PAL -> Excess Business Loss",
          "Passive income baskets CANNOT be offset against W-2/business (active) or interest/dividends/capital gains (portfolio)",
          "Mom & Pop Active Participation Rental Exception: max $25k allowance, phases out 50% from $100k to $150k MAGI",
          "Real Estate Professional exception (>750 hrs AND >50% of personal services in real property trades)",
          "Suspended PALs release in FULL upon complete taxable disposition to an unrelated third party"
        ],
        formulas: [
          {
            title: "Rental $25,000 Allowance Phaseout (§ 469(i))",
            latex: "\\text{Allowance} = \\max\\!\\Big(0,\\; \\$25,000 - 0.50 \\cdot \\max(0,\\, \\text{MAGI} - \\$100,000)\\Big)",
            note: "Requires at least 10% ownership and active participation (approving tenants/repairs)."
          }
        ],
        videos: [
          {
            title: "2024 CPA TCP and REG Exam-Passive Activities-By Darius Clark-i75 CPA Review.",
            creator: "Darius Clark",
            channelUrl: "https://www.youtube.com/@i75CPAReview",
            url: "https://www.youtube.com/watch?v=z9tmsSXP2ik"
          },
          {
            title: "CPA TCP Exam-Did You Fail the TCP Exam-Must Know TCP Topics-By Darius Clark-i75 CPA Review-",
            creator: "Darius Clark",
            channelUrl: "https://www.youtube.com/@i75CPAReview",
            url: "https://www.youtube.com/watch?v=0EpL3DzazOE"
          }
        ],
        resources: [
          {
            title: "IRS Pub 925 Passive Activity and At-Risk Rules",
            source: "IRS",
            url: "https://www.irs.gov/publications"
          }
        ]
      },
      {
        id: "tcp-gift-estate-trusts",
        code: "TCP-06",
        standard: "IRC §§ 2001 · 2503 · 641–663",
        title: "Gift Tax, Estate Tax & Fiduciary Trust Taxation (Form 1041)",
        level: "Advanced",
        summary:
          "Unified Gift & Estate transfer tax, Annual Gift Exclusion (present interest vs. Crummey/gift-splitting), direct tuition/medical exclusions, Estate Gross Estate vs. marital/charitable deductions, and Simple vs. Complex Trust Distributable Net Income (DNI).",
        tip:
          "Payments made **DIRECTLY** to an educational institution (tuition only) or healthcare provider enjoy **UNLIMITED Gift Tax Exclusion** without using a penny of the Annual Exclusion or Lifetime Unified Credit! On Form 1041, **Distributable Net Income (DNI)** acts as the ceiling on BOTH the trust's distribution deduction AND the beneficiaries' taxable income.",
        tags: ["Gift Tax", "Estate Tax", "Unified Credit", "Form 1041", "DNI", "Simple vs Complex Trust"],
        concepts: [
          "Annual Gift Exclusion (present interest required) + unlimited Gift Splitting with spouse + unlimited direct tuition/medical",
          "Unlimited Marital & Charitable deductions for both Gift (Form 709) and Estate (Form 706)",
          "Gross Estate valuation at Date of Death FMV or Alternate Valuation Date (6 months post-death only if lowers both estate & tax)",
          "Simple Trust (must distribute all accounting income, no charity, no corpus) vs. Complex Trust",
          "DNI = Taxable Income (before dist. ded & exemption) + Tax-Exempt Interest - Capital Gains allocated to corpus"
        ],
        formulas: [
          {
            title: "Trust Distribution Deduction & Beneficiary Cap",
            latex: "\\text{Trust Dist. Ded} = \\min(\\text{DNI} - \\text{Tax-Exempt Int},\\; \\text{Actual Distributions} - \\text{TE Share})",
            note: "Tax-exempt interest retains its tax-exempt character in the beneficiary's hands."
          }
        ],
        videos: [
          {
            title: "Unified Transfer Tax System. Tax Compliance and Panning. TCP CPA Exam",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=gniDrbX7hX0"
          },
          {
            title: "Master Gift Tax Rules | TCP CPA Exam | Advanced Taxation | Intermediate Taxation",
            creator: "Universal CPA - #1 Course for Visual Learners",
            channelUrl: "https://www.youtube.com/@UniversalCPA",
            url: "https://www.youtube.com/watch?v=xp-zGP5NmEs"
          },
          {
            title: "🏛️ Estate Versus a Trust Explained — CPA Exam (TCP) | Taxation Course",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=LxfkZwhpbOg"
          }
        ],
        resources: [
          {
            title: "IRS Estate and Gift Taxes Overview",
            source: "IRS",
            url: "https://www.irs.gov/publications"
          }
        ]
      },
      {
        id: "tcp-1031-property",
        code: "TCP-07",
        standard: "IRC §§ 1031 · 1033 · 1231 · 267",
        title: "Advanced Property Planning: § 1031, § 1033, § 1231 & § 267",
        level: "Intermediate",
        summary:
          "Deferred § 1031 exchange deadlines (45-day ID / 180-day close), multi-party boot & net mortgage relief netting, § 1033 involuntary conversions, § 1231 5-year lookback recapture, installment sales (§ 453), and related-party loss disallowance (§ 267).",
        tip:
          "Mortgage netting asymmetry in § 1031: **Cash Boot PAID CAN offset Debt Relief RECEIVED**, whereas **Excess Debt Assumed CANNOT offset Cash Boot RECEIVED**! If you receive even $1 of net cash, you have recognized gain (up to Realized Gain).",
        tags: ["Section 1031", "45-Day Rule", "180-Day Rule", "Section 1231 Lookback", "Section 267", "Installment Sale"],
        concepts: [
          "Section 1031 covers U.S. real property held for business/investment ONLY (strictly excludes inventory, stocks, partnerships)",
          "45-day written identification & 180-day (or return due date) closing windows via Qualified Intermediary",
          "Section 1231 Net Gain is LTCG, EXCEPT prior 5-year nonrecaptured § 1231 losses convert gain to ordinary income",
          "Section 267 related-party sale loss disallowed to seller; later offsets unrelated-party gain when buyer resells",
          "Installment method (§ 453): Gross Profit % = Gross Profit / Contract Price (depreciation recapture § 1245 still taxed 100% in Year 1)"
        ],
        formulas: [
          {
            title: "Installment Sale Gross Profit Ratio",
            latex: "\\text{GP\\%} = \\frac{\\text{Selling Price} - \\text{Adj. Basis} - \\text{Selling Exp.}}{\\text{Selling Price} - \\text{Mortgage Assumed (up to Basis)}}",
            note: "Year 1 § 1245 depreciation recapture steps up Adjusted Basis inside the Gross Profit numerator."
          }
        ],
        videos: [
          {
            title: "Like Kind Exchange 1031 Section  CPA Simulation",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=Z3SGKaXALcc"
          },
          {
            title: "Section 1031 Non taxable exchange",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=5MYthnWOc4k"
          },
          {
            title: "Section 1031 Like-King Exchange. CPA Exam",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=JZLpA6t1edE"
          }
        ],
        resources: [
          {
            title: "IRS Pub 544 Sales and Other Dispositions of Assets",
            source: "IRS",
            url: "https://www.irs.gov/publications"
          }
        ]
      },
      {
        id: "tcp-351-reorgs",
        code: "TCP-08",
        standard: "IRC §§ 351 · 357 · 368",
        title: "Corporate Formation Planning (§ 351) & Reorganizations (§ 368)",
        level: "Advanced",
        summary:
          "Structuring § 351 tax-free formations vs. taxable sales, § 357(b) tax-avoidance liabilities vs. § 357(c) liabilities in excess of basis gain, and § 368 Type A (statutory merger), Type B (stock-for-voting-stock), and Type C (stock-for-assets) reorganizations.",
        tip:
          "Watch the **Section 357(c)** liability trap: When total liabilities assumed by the corporation exceed total adjusted basis of all assets transferred by a shareholder, the excess (`Liabilities - Total Basis`) IS **Taxable Gain** to that shareholder, and increases corporate asset basis accordingly!",
        tags: ["Section 351", "Section 357(c)", "Section 368", "Corporate Reorg", "Type A", "Type B"],
        concepts: [
          "Section 351 boot recognition: lesser of Realized Gain or (Cash + FMV of Non-Stock Boot); losses NEVER recognized",
          "Section 357(c) excess liability gain = Liabilities Assumed - Aggregate Tax Basis of Contributed Assets",
          "Type A Reorganization (Statutory Merger/Consolidation): flexible consideration (typically >=40% stock for Continuity of Interest)",
          "Type B Reorganization: STRICTLY Voting Stock ONLY (zero boot permitted!) acquiring >=80% control",
          "Type C Reorganization: substantially all target assets (>=70% gross / >=90% net FMV) acquired solely for voting stock (20% boot exception)"
        ],
        formulas: [
          {
            title: "Section 357(c) Excess Liability Gain",
            latex: "\\text{Gain}_{\\text{357(c)}} = \\max\\!\\big(0,\\; \\sum \\text{Liabilities Assumed} - \\sum \\text{Adjusted Basis Transferred}\\big)",
            note: "If § 357(b) tax avoidance purpose applies, ALL liabilities assumed count as boot!"
          }
        ],
        videos: [
          {
            title: "Corporation Formation Section 351 Strategies Tax Compliance and Planning. TCP CPA Exam",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=R8padQ-4rDI"
          },
          {
            title: "Section 351 Service Contribution:  Corporation Perspective",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=N2HR__1VeRs"
          },
          {
            title: "Tax Free Reorganizations in U.S. Corporate Tax",
            creator: "Edspira",
            channelUrl: "https://www.youtube.com/@Edspira",
            url: "https://www.youtube.com/watch?v=Raa-FdE9l-M"
          }
        ],
        resources: [
          {
            title: "IRS Pub 542 Corporations",
            source: "IRS",
            url: "https://www.irs.gov/publications"
          }
        ]
      },
      {
        id: "tcp-redemptions-entity",
        code: "TCP-09",
        standard: "IRC §§ 302 · 318 · 331 · 332",
        title: "Stock Redemptions, Attribution (§ 318), Liquidations & Entity Choice",
        level: "Advanced",
        summary:
          "Exchange (capital gain) vs. Dividend treatment in Stock Redemptions (§ 302(b) Substantially Disproportionate <50% total vote AND <80% of prior ownership), § 318 family/entity attribution, complete liquidations (§§ 331/332/336), and entity choice tax modeling.",
        tip:
          "Remember **Section 318 Family Attribution** includes ONLY: **Spouse, Children, Parents, and Grandchildren** — **SIBLINGS (brothers/sisters) and Grandparents are NEVER attributed** under § 318! Also notice § 302(b)(2) requires BOTH `<50% voting power post-redemption` AND `<80% of prior voting & common %`.",
        tags: ["Stock Redemption", "Section 302", "Section 318", "Liquidation", "Section 332", "Entity Choice"],
        concepts: [
          "Redemption = Capital Exchange if: Not essentially equivalent, Substantially disproportionate (<50% vote & <80% prior %), or Complete termination",
          "Section 318 family attribution (Spouse, Parents, Children, Grandchildren — NOT siblings or in-laws)",
          "Complete Liquidation (§ 331 / § 336): Both Corporation (FMV - Basis gain/loss) AND Shareholder (FMV - Stock Basis) recognize gain/loss",
          "80% Subsidiary Liquidation (§ 332 / § 337): Completely TAX-FREE to Parent Corp & Subsidiary (carryover asset basis)",
          "C-Corp double taxation vs. Pass-through QBI & SE tax tradeoffs in entity selection"
        ],
        formulas: [
          {
            title: "Substantially Disproportionate Test (§ 302(b)(2))",
            latex: "\\text{Post Vote\\%} < 50\\% \\quad \\land \\quad \\text{Post Vote\\%} < 0.80 \\times \\text{Pre Vote\\%}",
            note: "Must satisfy test AFTER applying § 318 constructive ownership attribution."
          }
        ],
        videos: [
          {
            title: "Chapter 4 Lecture on stock redemptions & attribution rules...and walkthrough of HW prob C:4-43",
            creator: "Bonnie Hammer",
            channelUrl: "https://www.youtube.com/@BonnieHammerAccounting",
            url: "https://www.youtube.com/watch?v=dM2nCrrTU50"
          },
          {
            title: "S Corp Distributions: AAA, OAA & Stock Basis Explained",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=9Jt_gzFnu_A"
          }
        ],
        resources: [
          {
            title: "IRS Pub 542 Corporate Reorganizations & Liquidations",
            source: "IRS",
            url: "https://www.irs.gov/publications"
          }
        ]
      },
      {
        id: "tcp-international-gilti",
        code: "TCP-10",
        standard: "IRC §§ 951 · 951A · 901 · 250",
        title: "International Tax Compliance: CFCs, Subpart F, GILTI & FTC",
        level: "Advanced",
        summary:
          "U.S. Shareholder (>=10% vote or value) & Controlled Foreign Corporation (>50% owned by U.S. shareholders), immediate Subpart F passive/related-party inclusions, GILTI (§ 951A) QBAI 10% return & § 250 50% C-Corp deduction, and Foreign Tax Credit limitations.",
        tip:
          "For a **Controlled Foreign Corporation (CFC)**, check BOTH steps: Step 1 — Count ONLY **U.S. Shareholders** owning **>= 10%** (vote OR value, directly or constructively). Step 2 — If those U.S. Shareholders collectively own **> 50%**, it is a CFC! U.S. C-Corporations receive a 50% § 250 deduction against GILTI plus an 80% deemed-paid Foreign Tax Credit.",
        tags: ["CFC", "GILTI", "Subpart F", "Foreign Tax Credit", "Section 250", "QBAI"],
        concepts: [
          "U.S. Shareholder (>=10% vote or value) & CFC (>50% aggregate ownership by U.S. Shareholders)",
          "Subpart F income (passive foreign personal holding company income, related-party sales/services) taxed immediately",
          "GILTI = Net CFC Tested Income minus 10% Net Deemed Tangible Income Return (QBAI) minus specified interest",
          "Corporate Section 250 deduction: 50% of GILTI & § 78 gross-up (not available to individuals unless § 962 election)",
          "Foreign Tax Credit (FTC) Basket Cap: US Tax Before FTC * (Foreign Source TI / Worldwide TI)"
        ],
        formulas: [
          {
            title: "GILTI Inclusion & Foreign Tax Credit Limitation",
            latex: "\\text{GILTI} = \\text{Net Tested Income} - 0.10 \\cdot \\text{QBAI}, \\qquad \\text{FTC Limit} = \\text{U.S. Tax} \\times \\frac{\\text{Foreign Source TI}}{\\text{Worldwide TI}}",
            note: "Unused general/passive FTCs carry back 1 year and forward 10 years; GILTI basket FTCs cannot carry over."
          }
        ],
        videos: [
          {
            title: "GILTI Explained: Historical 2018 Rules & Calculation",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=6OpaqfypuWM"
          },
          {
            title: "CPA TCP Exam Changes and Content for 2026-By Darius Clark.",
            creator: "Darius Clark",
            channelUrl: "https://www.youtube.com/@i75CPAReview",
            url: "https://www.youtube.com/watch?v=J3eymMAN3X0"
          }
        ],
        resources: [
          {
            title: "IRS International Tax Compliance & Form 5471",
            source: "IRS",
            url: "https://www.irs.gov/publications"
          }
        ]
      }
    ]
  }
);
