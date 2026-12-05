/* ==========================================================================
   CPA Nexus — Core Sections Database (FAR, AUD, REG)
   Aligned to AICPA CPA Evolution Blueprints
   ========================================================================== */

window.CPA_SECTIONS = window.CPA_SECTIONS || [];

window.CPA_SECTIONS.push(
  {
    id: "far",
    code: "FAR",
    group: "Core",
    name: "Financial Accounting & Reporting",
    weightNote: "Area I: 25–35% · Area II: 30–40% · Area III: 25–35%",
    examFormat: "50 MCQs · 7 TBSs · 4 Hours",
    color: "#0f2744",
    description:
      "Authoritative U.S. GAAP financial statement preparation, recognition, measurement, disclosures, NFP accounting (ASC 958), and state/local governmental reporting (GASB).",
    units: [
      {
        id: "far-conceptual-framework",
        code: "FAR-01",
        standard: "SFAC No. 8 · ASC 105",
        title: "Conceptual Framework, GAAP Hierarchy & Presentation",
        level: "Foundation",
        summary:
          "Objective of general purpose financial reporting, fundamental qualitative characteristics (relevance and faithful representation), enhancing characteristics, accrual basis recognition, and the two-level FASB Codification hierarchy.",
        tip:
          "On CPA MCQs, distinguish fundamental qualities (Relevance = predictive value, confirmatory value, materiality; Faithful Representation = completeness, neutrality, free from error) from enhancing qualities (comparability, verifiability, timeliness, understandability).",
        tags: ["ASC 105", "SFAC 8", "GAAP Hierarchy", "Qualitative Characteristics", "Going Concern"],
        concepts: [
          "Single authoritative source of non-governmental U.S. GAAP (FASB ASC)",
          "Relevance (predictive/confirmatory/materiality) vs. Faithful Representation",
          "Cost constraint on useful financial information",
          "Going concern evaluation under ASC 205-40 (one year from issuance date)",
          "Interim reporting discrete vs. integral view under ASC 270"
        ],
        formulas: [
          {
            title: "Comprehensive Income Identity (ASC 220)",
            latex: "\\text{CI} = \\text{Net Income} + \\text{OCI}",
            note: "PUFE items enter OCI: Pension adjustments, Unrealized AFS debt gains/losses, Foreign currency translation, Effective cash flow hedges."
          },
          {
            title: "Basic Accounting Equation",
            latex: "\\text{Assets} = \\text{Liabilities} + \\text{Stockholders' Equity}",
            note: "Articulated across balance sheet, income statement, and statement of equity."
          }
        ],
        videos: [
          {
            title: "FASB's Conceptual Framework.",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=LFipFrdiZ44"
          },
          {
            title: "Statement of Cash Flows: Indirect Method Step-by-Step Example",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=RFjGfREbdSY"
          }
        ],
        resources: [
          {
            title: "FASB Accounting Standards Codification Portal",
            source: "FASB",
            url: "https://www.fasb.org"
          },
          {
            title: "AICPA CPA Exam Blueprints — Core Sections",
            source: "AICPA & CIMA",
            url: "https://www.aicpa-cima.com/resources/download/learn-what-is-tested-on-the-cpa-exam"
          }
        ]
      },
      {
        id: "far-cash-flows",
        code: "FAR-02",
        standard: "ASC 230",
        title: "Statement of Cash Flows: Indirect & Direct Methods",
        level: "Core",
        summary:
          "Classification of cash inflows and outflows across Operating, Investing, and Financing sections, reconciliation of net income to operating cash flow via the indirect method, and noncash investing/financing disclosures.",
        tip:
          "Under U.S. GAAP (ASC 230), interest paid, interest received, and dividends received are ALWAYS Operating cash flows, while dividends paid are ALWAYS Financing cash flows. Taxes paid are always Operating unless specifically linked to a distinct financing/investing item.",
        tags: ["ASC 230", "Cash Flows", "Indirect Method", "Direct Method", "Working Capital"],
        concepts: [
          "Operating vs. Investing vs. Financing classification rules under ASC 230",
          "Working capital delta signs: increase in noncash CA deducts cash; increase in CL adds cash",
          "Noncash adjustments: depreciation, amortization, bond discount/premium, gains/losses on disposal",
          "Direct method cash collected from customers & cash paid to suppliers formulas",
          "Restricted cash included in beginning and ending cash reconciliation"
        ],
        formulas: [
          {
            title: "Indirect Operating Cash Flow Reconciliation",
            latex: "\\text{CFO} = \\text{NI} + \\text{Noncash Expenses} - \\text{Gains} + \\text{Losses} - \\Delta \\text{CA}_{\\text{noncash}} + \\Delta \\text{CL}",
            note: "Noncash expenses include depreciation, intangible amortization, and bond discount amortization."
          },
          {
            title: "Direct Cash Collected from Customers",
            latex: "\\text{Cash Collected} = \\text{Sales} - \\Delta \\text{A/R} + \\Delta \\text{Unearned Revenue}",
            note: "Deduct net increase in accounts receivable; add net increase in contract liabilities."
          }
        ],
        videos: [
          {
            title: "Statement of Cash Flows: Indirect Method Step-by-Step Example",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=RFjGfREbdSY"
          },
          {
            title: "Statement of Cash Flows:  Comprehensive Example",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=zfQEhWBkioM"
          }
        ],
        resources: [
          {
            title: "FASB ASC 230 Statement of Cash Flows",
            source: "FASB",
            url: "https://www.fasb.org"
          }
        ]
      },
      {
        id: "far-revenue-asc606",
        code: "FAR-03",
        standard: "ASC 606",
        title: "Revenue Recognition: Five-Step Model & Modifications",
        level: "Core",
        summary:
          "Contract identification, distinct performance obligations, transaction price determination (variable consideration, constraint, significant financing component), SSP allocation, and point-in-time vs. over-time recognition.",
        tip:
          "Memorize the 3 criteria for over-time recognition: (1) Customer simultaneously receives & consumes benefits, (2) Performance creates/enhances asset controlled by customer, OR (3) Asset has no alternative use AND entity has an enforceable right to payment for performance completed to date.",
        tags: ["ASC 606", "5-Step Model", "SSP", "Contract Assets", "Variable Consideration"],
        concepts: [
          "Five-step model: Contract -> Performance Obligations -> Transaction Price -> Allocation -> Recognition",
          "Variable consideration estimation: Expected Value vs. Most Likely Amount",
          "Standalone Selling Price (SSP) allocation & residual approach",
          "Principal (gross revenue) vs. Agent (net commission) control test",
          "Contract modifications: separate contract vs. prospective termination vs. cumulative catch-up"
        ],
        formulas: [
          {
            title: "Percentage-of-Completion Progress Ratio",
            latex: "\\text{Progress}_t = \\frac{\\text{Costs Incurred to Date}}{\\text{Costs Incurred to Date} + \\text{Estimated Costs to Complete}}",
            note: "Cumulative revenue = Progress_t * Total Contract Price; deduct prior periods recognized."
          },
          {
            title: "Allocated Transaction Price",
            latex: "\\text{Allocated Price}_i = \\text{Total Price} \\times \\frac{\\text{SSP}_i}{\\sum_k \\text{SSP}_k}",
            note: "Allocate discounts proportionately unless observable evidence ties discount to specific obligations."
          }
        ],
        videos: [
          {
            title: "ASC 606 Revenue Recognition: 5 Steps & Contract Criteria",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=V0BGbt0RdiQ"
          },
          {
            title: "How to solve CPA Exam Simulations. Fair Value V. Equity Method. INtermediate Accounting CPA exam FAR",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=kNGOrFGD-K0"
          }
        ],
        resources: [
          {
            title: "FASB ASC 606 Revenue from Contracts with Customers",
            source: "FASB",
            url: "https://www.fasb.org"
          }
        ]
      },
      {
        id: "far-inventory-cecl",
        code: "FAR-04",
        standard: "ASC 330 · ASC 326",
        title: "Inventory Cost Flow, LCNRV & CECL Credit Losses",
        level: "Core",
        summary:
          "FIFO, LIFO, Dollar-Value LIFO, lower of cost or net realizable value (LCNRV) vs. lower of cost or market (LCM for LIFO/retail), purchase commitments, and Current Expected Credit Losses (CECL) for receivables and HTM debt.",
        tip:
          "FIFO, Weighted Average, and Specific Identification use LCNRV (\\(\\text{NRV} = \\text{Selling Price} - \\text{Completion/Disposal Costs}\\)). Only LIFO and Retail Inventory Method still test LCM (Market = Replacement Cost bounded by NRV ceiling and \\(\\text{NRV} - \\text{Normal Margin}\\) floor).",
        tags: ["ASC 330", "ASC 326", "CECL", "FIFO", "LIFO", "LCNRV", "Receivables"],
        concepts: [
          "FOB Shipping Point vs. FOB Destination and consigned goods ownership rules",
          "LCNRV (FIFO/Weighted Avg) vs. LCM ceiling/floor corridor (LIFO/Retail)",
          "Dollar-Value LIFO price index & layer liquidation calculations",
          "Gross profit method & conventional retail inventory estimation",
          "CECL allowance for credit losses: lifetime expected loss estimation on amortized cost"
        ],
        formulas: [
          {
            title: "Cost of Goods Sold & Ending Inventory",
            latex: "\\text{COGS} = \\text{BI} + \\text{Net Purchases} - \\text{EI}",
            note: "Net Purchases = Gross Purchases - Returns/Allowances - Purchase Discounts + Freight-In."
          },
          {
            title: "Net Realizable Value & LCM Floor",
            latex: "\\text{NRV} = \\text{SP} - \\text{Costs to Complete and Sell}, \\qquad \\text{Floor} = \\text{NRV} - \\text{Normal Profit}",
            note: "LCM selects middle value among Replacement Cost, NRV (ceiling), and Floor."
          }
        ],
        videos: [
          {
            title: "FIFO vs. LIFO Practice Questions | COGS & Inventory | CPA FAR",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=tBu9rqlnatM"
          },
          {
            title: "FIFO LIFO Weighted Average Inventory Cost Flow Methods",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=HLDOUNKlcGQ"
          },
          {
            title: "CECL Explained: Credit Losses, HTM vs. AFS & Journal Entries",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=cqDim_jw3U8"
          }
        ],
        resources: [
          {
            title: "FASB ASC 330 Inventory & ASC 326 Credit Losses",
            source: "FASB",
            url: "https://www.fasb.org"
          }
        ]
      },
      {
        id: "far-ppe-impairment",
        code: "FAR-05",
        standard: "ASC 360 · ASC 350",
        title: "PP&E Acquisition, Interest Capitalization & Impairment",
        level: "Core",
        summary:
          "Initial capitalization of land, buildings, and equipment, avoidable interest capitalization during self-construction (ASC 835-20), depreciation methods, nonmonetary exchanges with/without commercial substance, and two-step impairment vs. indefinite-lived intangibles.",
        tip:
          "For PP&E held for use (ASC 360), Step 1 Recoverability uses UNDISCOUNTED future cash flows (\\(\\sum \\text{CF} < \\text{Carrying Amount}\\) triggers impairment). Step 2 Loss equals \\(\\text{Carrying Amount} - \\text{Fair Value}\\). Restoration of prior impairment is prohibited for held-for-use assets.",
        tags: ["ASC 360", "ASC 350", "Impairment", "Depreciation", "Goodwill", "Capitalized Interest"],
        concepts: [
          "Basket purchase allocation by relative fair values",
          "Avoidable interest capitalization = lesser of avoidable interest and actual interest incurred",
          "Nonmonetary exchanges: commercial substance (full gain/loss) vs. lacking commercial substance",
          "ASC 360 two-step recoverability test (undiscounted cash flows) vs. fair value loss",
          "ASC 350 Goodwill & indefinite-lived intangible quantitative impairment test (single-step fair value)"
        ],
        formulas: [
          {
            title: "Double-Declining Balance Depreciation",
            latex: "\\text{Dep}_t = \\frac{2}{n} \\times \\text{Book Value}_{t-1}",
            note: "Ignore salvage value initially, but never depreciate net book value below salvage value."
          },
          {
            title: "Held-for-Use Impairment Loss (ASC 360)",
            latex: "\\text{Loss} = \\text{Carrying Value} - \\text{Fair Value} \\quad (\\text{if } \\sum \\text{Undiscounted CF} < \\text{CV})",
            note: "Held-for-sale assets are measured at lower of carrying value or FV minus cost to sell; subsequent recovery up to prior write-down is allowed."
          }
        ],
        videos: [
          {
            title: "🎙️ Asset Impairment & Recoverability — CPA Exam FAR",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=TanhqoIDgxU"
          },
          {
            title: "Depreciation, Impairments, & Depletion | Chapter 11 - Intermediate Accounting",
            creator: "Last Minute Lecture",
            channelUrl: "https://www.youtube.com/@LastMinuteLecture",
            url: "https://www.youtube.com/watch?v=T2bWqjCQFkw"
          }
        ],
        resources: [
          {
            title: "FASB ASC 360 Property, Plant & Equipment",
            source: "FASB",
            url: "https://www.fasb.org"
          }
        ]
      },
      {
        id: "far-investments-equity",
        code: "FAR-06",
        standard: "ASC 320 · 321 · 323",
        title: "Debt & Equity Investments & Equity Method",
        level: "Intermediate",
        summary:
          "Accounting for HTM debt securities (amortized cost), AFS debt securities (FV-OCI), Trading debt securities (FV-NI), equity investments (<20% FV-NI under ASC 321), and significant influence (20%–50% Equity Method under ASC 323).",
        tip:
          "Under the Equity Method, dividends received do NOT go to dividend income—they credit (reduce) the Investment account. Also amortize any excess fair value attributed to depreciable PP&E over its remaining useful life, reducing Equity in Investee Earnings.",
        tags: ["ASC 320", "ASC 321", "ASC 323", "Equity Method", "AFS", "HTM", "Trading"],
        concepts: [
          "HTM (amortized cost), AFS (FV with unrealized gains/losses in OCI), Trading (FV-NI)",
          "Credit losses on AFS debt securities capped at \\(\\text{Amortized Cost} - \\text{FV}\\)",
          "Equity securities without readily determinable FV: measurement alternative (cost minus impairment +/- observable price changes)",
          "Equity Method baseline rollforward: Beg Balance + % Net Income - % Dividends - Excess FV Amortization",
          "Fair Value Option (ASC 825) election routes unrealized changes to Net Income"
        ],
        formulas: [
          {
            title: "Equity Method Carrying Value Rollforward",
            latex: "\\text{Inv}_{\\text{end}} = \\text{Inv}_{\\text{beg}} + w \\cdot \\text{NI} - w \\cdot \\text{Div} - \\text{FV Excess Amort.}",
            note: "Here w is the investor's ownership percentage (typically 20% to 50%)."
          }
        ],
        videos: [
          {
            title: "How to Answer CPA exam Questions   Equity Method",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=aDl2zp8P-Hc"
          },
          {
            title: "How to solve CPA Exam Simulations. Fair Value V. Equity Method. INtermediate Accounting CPA exam FAR",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=kNGOrFGD-K0"
          },
          {
            title: "CECL Explained: Credit Losses, HTM vs. AFS & Journal Entries",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=cqDim_jw3U8"
          }
        ],
        resources: [
          {
            title: "FASB ASC 323 Investments — Equity Method & Joint Ventures",
            source: "FASB",
            url: "https://www.fasb.org"
          }
        ]
      },
      {
        id: "far-leases-asc842",
        code: "FAR-07",
        standard: "ASC 842",
        title: "Leases: Lessee Classification, ROU Assets & Disclosures",
        level: "Advanced",
        summary:
          "OWNES finance vs. operating lease classification tests, initial measurement of lease liability and Right-of-Use (ROU) asset, straight-line operating lease expense vs. front-loaded finance lease expense, and short-term lease exemptions.",
        tip:
          "Remember OWNES: Ownership transfers, Written purchase option reasonably certain, Net present value \\(\\ge 90\\%\\) of FV, Economic life \\(\\ge 75\\%\\), Specialized asset with no alternative use. Use the Lessor's implicit rate if known; otherwise use the Lessee's incremental borrowing rate.",
        tags: ["ASC 842", "Leases", "ROU Asset", "OWNES", "Finance Lease", "Operating Lease"],
        concepts: [
          "OWNES classification criteria (any one met -> Finance Lease for Lessee)",
          "Initial Lease Liability = PV of lease payments + guaranteed residual value deficiency + reasonably certain purchase option",
          "ROU Asset = Lease Liability + initial direct costs + prepaid rent - lease incentives",
          "Finance Lease: separate interest expense (effective interest) + straight-line ROU amortization",
          "Operating Lease: single straight-line lease cost; ROU amortization is plug (Straight-line Cost - Interest)"
        ],
        formulas: [
          {
            title: "Initial Right-of-Use (ROU) Asset",
            latex: "\\text{ROU}_0 = \\text{PV}(\\text{Lease Pmts}) + \\text{Prepaid Rent} + \\text{IDC} - \\text{Incentives}",
            note: "IDC denotes Initial Direct Costs incremental to executing the lease."
          },
          {
            title: "Operating Lease Periodic ROU Amortization",
            latex: "\\text{ROU Amort}_t = \\text{Straight-Line Lease Cost} - r \\cdot \\text{Lease Liability}_{t-1}",
            note: "Both Operating and Finance leases amortize Lease Liability using the effective interest rate r."
          }
        ],
        videos: [
          {
            title: "Introduction to Accounting for Leases: Lessee. CPA Exam FAR",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=WQm9WmW5UpY"
          },
          {
            title: "Accounting for Leases: Lessee Disclosures. CPA exam FAR",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=_ykxco7FWAg"
          }
        ],
        resources: [
          {
            title: "FASB ASC 842 Leases Standard",
            source: "FASB",
            url: "https://www.fasb.org"
          }
        ]
      },
      {
        id: "far-bonds-equity",
        code: "FAR-08",
        standard: "ASC 470 · ASC 505",
        title: "Bonds Payable, Effective Interest & Stockholders' Equity",
        level: "Core",
        summary:
          "Bond pricing at par/discount/premium, effective interest amortization, debt issuance costs (direct reduction of carrying amount), debt extinguishment gains/losses, treasury stock (cost vs. par methods), and preferred dividends.",
        tip:
          "Never confuse Stated (Coupon) Rate and Effective (Market) Yield: Cash Interest Paid ALWAYS equals \\(\\text{Face Value} \\times \\text{Stated Rate}\\), while Interest Expense ALWAYS equals \\(\\text{Beginning Carrying Value} \\times \\text{Effective Yield}\\).",
        tags: ["ASC 470", "ASC 505", "Bonds", "Effective Interest", "Treasury Stock", "Equity"],
        concepts: [
          "Issue price = PV of face principal + PV of periodic coupon annuity discounted at market yield",
          "Between-interest-date bond issuances (accrued interest receivable from buyer)",
          "Debt issuance costs presented as a direct deduction from bond carrying value (like a discount)",
          "Early extinguishment gain/loss = Reacquisition Price - Net Carrying Value (including unamortized issuance costs)",
          "Treasury Stock under Cost Method: APIC-TS absorbs losses only to prior credit balance; excess hits Retained Earnings"
        ],
        formulas: [
          {
            title: "Effective Interest Expense & Amortization",
            latex: "\\text{Int Exp}_t = \\text{CV}_{t-1} \\cdot r_{\\text{eff}}, \\qquad \\Delta\\text{CV}_t = \\text{Int Exp}_t - \\text{Face} \\cdot r_{\\text{stated}}",
            note: "Discounts amortize upward toward Face Value; premiums amortize downward toward Face Value."
          },
          {
            title: "Extinguishment Gain or Loss",
            latex: "\\text{Gain (Loss)} = (\\text{Face} - \\text{Unamort. Disc/Issuance} + \\text{Unamort. Prem}) - \\text{Call Price}",
            note: "Positive result indicates a Gain on Extinguishment of Debt."
          }
        ],
        videos: [
          {
            title: "Bonds Payable: Effective Interest Method, Discount & Premium",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=TGOinJSwZHE"
          },
          {
            title: "Effective Interest Method  FAR CPA Exam Practice",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=cPIz_zrha2c"
          },
          {
            title: "Stockholders’ Equity CPA FAR Simulation | Treasury Stock & Paid-In Capital",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=4WgUblFoeRw"
          },
          {
            title: "Treasury Stock. FAR CPA Exam",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=XU7bXUgoCI4"
          }
        ],
        resources: [
          {
            title: "FASB ASC 470 Debt & ASC 505 Equity",
            source: "FASB",
            url: "https://www.fasb.org"
          }
        ]
      },
      {
        id: "far-income-taxes",
        code: "FAR-09",
        standard: "ASC 740",
        title: "Accounting for Income Taxes: DTA, DTL & Valuation Allowance",
        level: "Advanced",
        summary:
          "Permanent vs. temporary book-tax differences, recognition of Deferred Tax Assets (DTA) and Deferred Tax Liabilities (DTL) using enacted future tax rates, valuation allowance (>50% more-likely-than-not threshold), and uncertain tax positions.",
        tip:
          "Quick rule for asset/liability basis differences: When \\(\\text{Book Asset} > \\text{Tax Asset}\\) (e.g., MACRS vs. straight-line), future taxable amounts arise -> **DTL**. When \\(\\text{Book Liability} > \\text{Tax Liability}\\) (e.g., warranty or unearned rent), future deductible amounts arise -> **DTA**. All DTAs and DTLs are classified as **Noncurrent** on GAAP balance sheets.",
        tags: ["ASC 740", "Deferred Taxes", "DTA", "DTL", "Valuation Allowance", "Enacted Rate"],
        concepts: [
          "Permanent differences (municipal bond interest, 50% meals, fines, officers' life insurance) never create DTA/DTL",
          "Temporary differences: depreciation, warranty accruals, installment sales, unearned revenue, bad debt allowance",
          "Enacted future tax rates (not proposed rates) measure DTA and DTL balances",
          "Valuation allowance reduces DTA if >50% likely some or all DTA will not be realized",
          "Two-step uncertain tax position (UTP) recognition (>50% technical merits) and cumulative probability measurement"
        ],
        formulas: [
          {
            title: "Total Income Tax Expense (Plug Formula)",
            latex: "\\text{Total Tax Exp} = \\text{Current Tax Payable} + \\Delta \\text{DTL} - \\Delta \\text{DTA} + \\Delta \\text{Val. Allow.}",
            note: "Increases in net deferred tax liabilities add to GAAP income tax expense."
          },
          {
            title: "Deferred Tax Liability Balance",
            latex: "\\text{DTL}_{\\text{end}} = \\sum_t (\\text{Future Taxable Amount}_t \\times \\tau_{\\text{enacted}, t})",
            note: "Apply the specific enacted tax rate for each scheduled reversal year."
          }
        ],
        videos: [
          {
            title: "Deferred Tax Liability Explained. CPA Exam",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=MvdAaLbZOc0"
          },
          {
            title: "Deferred Tax Assets and Liabilities.  Comprehensive Problem!",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=YL6EiBhGvM4"
          },
          {
            title: "Valuation Allowance Deferred Tax Asset",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=x67gGpT9M4Q"
          },
          {
            title: "Deferred Tax Asset and Liability. CPA Exam Simulation. Intermediate Accounting.",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=jpqarQDvjJk"
          }
        ],
        resources: [
          {
            title: "FASB ASC 740 Income Taxes Overview",
            source: "FASB",
            url: "https://www.fasb.org"
          }
        ]
      },
      {
        id: "far-nfp-gov",
        code: "FAR-10",
        standard: "ASC 958 · GASB 33/34",
        title: "Not-for-Profit Accounting & Governmental Fund Basics",
        level: "Core",
        summary:
          "NFP net asset classifications (Without Donor Restrictions vs. With Donor Restrictions), unconditional vs. conditional pledges, contributed services/collections, and modified accrual budgetary accounting (BAE-BAE) for Governmental Funds.",
        tip:
          "A NFP **Condition** has BOTH a barrier to overcome AND a right of return/release—no revenue until the condition is substantially met. A **Restriction** (time or purpose) records revenue immediately in Net Assets With Donor Restrictions until released upon satisfaction.",
        tags: ["ASC 958", "Not-for-Profit", "Net Assets", "GASB", "Modified Accrual", "Encumbrances"],
        concepts: [
          "Two NFP net asset classes: Without Donor Restrictions & With Donor Restrictions",
          "Unconditional promises to give (PV at recognition) vs. conditional pledges (refundable advance)",
          "Contributed nonfinancial services: recognize only if specialized skills OR creates/enhances nonfinancial asset",
          "Governmental fund basis (Modified Accrual — current financial resources) vs. Proprietary/Fiduciary (Full Accrual)",
          "BAE-BAE budgetary journal entries & encumbrances reserving fund balance"
        ],
        formulas: [
          {
            title: "Governmental Available Fund Balance Equation",
            latex: "\\text{Current Assets} - \\text{Current Liabilities} = \\text{Fund Balance}",
            note: "Governmental funds exclude capital assets and long-term general obligation bonds."
          },
          {
            title: "NFP Net Assets Ending Balance",
            latex: "\\text{NA}_{\\text{WDR}, t} = \\text{NA}_{\\text{WDR}, t-1} + \\text{Restricted Rev} - \\text{Reclassifications Released}",
            note: "Releases from restriction transfer amounts symmetrically from With to Without Donor Restrictions."
          }
        ],
        videos: [
          {
            title: "FAR Simulation: ASC 958 Donor Restrictions, Pledges and Releases",
            creator: "ChatCPA",
            channelUrl: "https://www.youtube.com/@chatcpa",
            url: "https://www.youtube.com/watch?v=66GopgE5vA8"
          },
          {
            title: "Contribution Revenue for Not For Profit. Condition and Unconditional Pledges CPA Exam FAR",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=dIodvnvjOk4"
          },
          {
            title: "Budgetary Accounting | CPA Simulation | Government and Not For Profit Course | CPA Exam FAR",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=ONcVxvNNnhc"
          },
          {
            title: "How to Answer CPA Exam Questions - Governmental Accounting",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=gubDZ-SA28A"
          }
        ],
        resources: [
          {
            title: "GASB Governmental Accounting Standards",
            source: "GASB",
            url: "https://www.gasb.org"
          },
          {
            title: "FASB ASC 958 Not-for-Profit Entities",
            source: "FASB",
            url: "https://www.fasb.org"
          }
        ]
      }
    ]
  },

  {
    id: "aud",
    code: "AUD",
    group: "Core",
    name: "Auditing & Attestation",
    weightNote: "Area I: 15–25% · Area II: 25–35% · Area III: 30–40% · Area IV: 10–20%",
    examFormat: "78 MCQs · 7 TBSs · 4 Hours",
    color: "#163859",
    description:
      "AICPA Code of Professional Conduct, PCAOB/SEC independence, GAAS risk assessment, COSO internal control, SOC reports, statistical audit sampling, unmodified/modified opinions, SSARS, and SSAE attestation.",
    units: [
      {
        id: "aud-ethics-independence",
        code: "AUD-01",
        standard: "AICPA Code · Sarbanes-Oxley",
        title: "Ethics, Independence & PCAOB / SOX Standards",
        level: "Foundation",
        summary:
          "AICPA conceptual framework for independence (7 threat categories, covered members, immediate vs. close relatives), Sarbanes-Oxley Title II prohibited nonattest services, partner rotation (5-year lead/concurring), and cooling-off rules.",
        tip:
          "Remember the SOX 1-year cooling-off rule: an audit firm loses independence for an issuer if the CEO, CFO, Controller, or Chief Accounting Officer participated in the audit as a member of the audit engagement team within the preceding 1 year.",
        tags: ["Independence", "AICPA Code", "Covered Member", "SOX", "PCAOB"],
        concepts: [
          "Covered members: engagement team, individuals able to influence, partner in same office, firm & benefit plans",
          "Immediate family (spouse & dependents) vs. close relatives (parents, siblings, non-dependent children)",
          "7 threats: Self-review, Advocacy, Adverse interest, Familiarity, Undue influence, Self-interest, Management participation",
          "AICPA vs. PCAOB rules on bookkeeping, tax services, and contingent fees",
          "SOX 5-year lead/concurring partner rotation & Audit Committee pre-approval of non-audit services"
        ],
        formulas: [
          {
            title: "Direct vs. Material Indirect Financial Interest Rule",
            latex: "\\text{Direct Financial Interest} > \\$0 \\implies \\text{Independence Impaired}",
            note: "Any direct financial interest by a covered member impairs independence regardless of materiality."
          }
        ],
        videos: [
          {
            title: "AICPA Code of Professioanl Conduct Independence",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=WqO154vaDw4"
          },
          {
            title: "Integrated Audit:  Introduction and Management Responsibility",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=W2jBXQy2YaE"
          }
        ],
        resources: [
          {
            title: "PCAOB Auditing & Ethics Standards",
            source: "PCAOB",
            url: "https://www.pcaobus.org"
          },
          {
            title: "AICPA CPA Exam Blueprints",
            source: "AICPA & CIMA",
            url: "https://www.aicpa-cima.com/resources/download/learn-what-is-tested-on-the-cpa-exam"
          }
        ]
      },
      {
        id: "aud-audit-risk",
        code: "AUD-02",
        standard: "AU-C 200 · 315 · 320",
        title: "Audit Risk Model, Materiality & Planning",
        level: "Core",
        summary:
          "Pre-engagement acceptance, engagement letters, Audit Risk Model (\\(AR = IR \\times CR \\times DR\\)), inverse relationship between RMM and Detection Risk, and planning materiality vs. performance materiality.",
        tip:
          "Inherent Risk (\\(IR\\)) and Control Risk (\\(CR\\)) exist independently of the audit (the auditor assesses them, never sets them). Detection Risk (\\(DR\\)) is the ONLY component controlled by the auditor via the **Nature, Timing, and Extent** of substantive procedures.",
        tags: ["Audit Risk Model", "Detection Risk", "Materiality", "AU-C 315", "Planning"],
        concepts: [
          "Engagement letter terms and predecessor auditor inquiry (with client permission)",
          "Audit Risk (\\(AR\\)) inverse relationship with Detection Risk (\\(DR\\)) as RMM rises",
          "Higher RMM requires more persuasive evidence (N), closer to year-end (T), larger sample sizes (E)",
          "Performance materiality set below overall materiality to reduce aggregation risk",
          "Fraud risk triangle (Incentive, Opportunity, Rationalization) & management override of controls (AU-C 240)"
        ],
        formulas: [
          {
            title: "Audit Risk Model (ARM)",
            latex: "\\text{AR} = \\text{RMM} \\times \\text{DR} = (\\text{IR} \\times \\text{CR}) \\times \\text{DR}",
            note: "Solved for Detection Risk: DR = AR / (IR * CR). Lower acceptable DR mandates stronger substantive testing."
          }
        ],
        videos: [
          {
            title: "Audit Risk Model Explained",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=wnQOe7sI-TY"
          },
          {
            title: "Risk Assessment Internal Control COSO Framework.",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=3M48Xn6IDx8"
          }
        ],
        resources: [
          {
            title: "PCAOB Risk Assessment Standards (AS 2110)",
            source: "PCAOB",
            url: "https://www.pcaobus.org"
          }
        ]
      },
      {
        id: "aud-coso-internal-control",
        code: "AUD-03",
        standard: "COSO ICIF · AU-C 265",
        title: "COSO Internal Control & Deficiency Communication",
        level: "Core",
        summary:
          "CRIME 5 components and 17 principles of COSO Internal Control (Control Environment, Risk Assessment, Information & Communication, Monitoring, Existing Control Activities), segregation of duties (ARC), and reporting material weaknesses.",
        tip:
          "Remember **ARC** for incompatible duties that must be segregated: **A**uthorization, **R**ecordkeeping, and **C**ustody of assets. Also know the deficiency ladder: Control Deficiency -> Significant Deficiency (important enough to merit governance attention) -> Material Weakness (reasonable possibility material misstatement won't be prevented/detected).",
        tags: ["COSO", "CRIME", "Segregation of Duties", "Material Weakness", "AU-C 265"],
        concepts: [
          "CRIME 5 components and EBOCA (Control Environment) principles",
          "Segregation of Authorization, Recordkeeping, and Asset Custody (ARC)",
          "Walkthroughs to evaluate design and implementation (vs. operating effectiveness)",
          "Control Deficiency vs. Significant Deficiency vs. Material Weakness (written within 60 days of report release under GAAS)",
          "IT General Controls (ITGCs) vs. Application (Automated) Controls"
        ],
        formulas: [
          {
            title: "Material Weakness Threshold Logic",
            latex: "\\text{Material Weakness} \\iff \\text{Reasonable Possibility} \\land \\text{Material Misstatement Not Prevented/Detected}",
            note: "Both Significant Deficiencies and Material Weaknesses require written communication to management and those charged with governance."
          }
        ],
        videos: [
          {
            title: "Risk Assessment Internal Control COSO Framework.",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=3M48Xn6IDx8"
          },
          {
            title: "COSO Control Environment Explained: Tone at the Top | CPA AUD",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=OPBKupZ2J2M"
          }
        ],
        resources: [
          {
            title: "PCAOB Auditing Standards",
            source: "PCAOB",
            url: "https://www.pcaobus.org"
          }
        ]
      },
      {
        id: "aud-integrated-soc",
        code: "AUD-04",
        standard: "AS 2201 · AU-C 402",
        title: "Integrated Audits & Service Organizations (SOC Reports)",
        level: "Intermediate",
        summary:
          "Auditing ICFR in an issuer integrated audit (top-down approach, AS 2201), testing controls across periods, evaluating complementary user entity controls (CUECs), and using SOC 1 Type 1 vs. SOC 1 Type 2 reports.",
        tip:
          "Only a **SOC 1 Type 2** report (which covers BOTH design AND operating effectiveness over a specified period) can be relied upon by a user auditor to reduce Control Risk! A Type 1 report covers design at a single point in time only. Never make reference to the service auditor in an unmodified user-entity report.",
        tags: ["AS 2201", "Integrated Audit", "SOC 1", "Type 2", "AU-C 402", "ICFR"],
        concepts: [
          "Top-down risk-based ICFR approach: entity-level -> significant accounts -> relevant assertions -> controls",
          "Issuer integrated audit issues two opinions (Financial Statements & ICFR), either combined or separate",
          "Single material weakness mandates an Adverse opinion on ICFR (cannot issue qualified ICFR opinion)",
          "SOC 1 Type 1 (design at a point in time) vs. SOC 1 Type 2 (design + operating effectiveness over a period)",
          "No reference to service auditor in unmodified opinion on user entity's financial statements"
        ],
        formulas: [
          {
            title: "SOC Report Reliance Condition",
            latex: "\\text{Control Risk Reduction} \\implies \\text{SOC 1 Type 2} \\land \\text{Service Auditor Competence/Independence}",
            note: "SOC 2 reports focus on security/availability/confidentiality/privacy rather than financial reporting."
          }
        ],
        videos: [
          {
            title: "Integrated Audit:  Introduction and Management Responsibility",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=W2jBXQy2YaE"
          },
          {
            title: "Service Organizations:  SOC 1 SOC 2 and Soc 3. Information Systems and Controls ISC CPA Exam",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=phlV2EzVfsg"
          }
        ],
        resources: [
          {
            title: "PCAOB AS 2201 Integrated Audit of ICFR",
            source: "PCAOB",
            url: "https://www.pcaobus.org"
          }
        ]
      },
      {
        id: "aud-evidence-assertions",
        code: "AUD-05",
        standard: "AU-C 330 · 500 · 520",
        title: "Audit Evidence, Management Assertions & Analytics",
        level: "Core",
        summary:
          "Sufficiency and appropriateness of audit evidence, reliability hierarchy, transaction vs. account balance assertions, Vouching (Existence/Occurrence) vs. Tracing (Completeness), and substantive analytical procedures.",
        tip:
          "Directional testing is tested heavily on AUD simulations: **Vouching** goes backward from the GL/Journal -> Source Document (tests **Existence / Occurrence** for overstatement). **Tracing** goes forward from Source Document -> GL/Journal (tests **Completeness** for understatement).",
        tags: ["Audit Evidence", "Assertions", "Vouching", "Tracing", "AU-C 500", "Analytical Procedures"],
        concepts: [
          "Sufficiency (quantity) vs. Appropriateness (relevance + reliability)",
          "Reliability hierarchy: Auditor direct observation > External independent > Effective IC internal > Oral inquiry",
          "Account balance assertions: Existence, Rights & Obligations, Completeness, Accuracy/Valuation/Allocation, Classification, Presentation",
          "Vouching (Overstatement -> Existence) vs. Tracing (Understatement -> Completeness)",
          "Analytical procedures: mandatory in planning and final overall review; optional as substantive tests"
        ],
        formulas: [
          {
            title: "Precision & Reliability Hierarchy",
            latex: "\\text{Direct Personal Knowledge} > \\text{External Documentary} > \\text{Strong-IC Internal} > \\text{Inquiry Alone}",
            note: "Inquiry alone is never sufficient to test operating effectiveness of controls or detect material misstatement."
          }
        ],
        videos: [
          {
            title: "📖 Evaluating the Evidence in an Audit Explained — CPA Exam (AUD) | Auditing Course",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=BlZ8ntOlp3s"
          },
          {
            title: "The 12 Audit Procedures - CPA Exam | Auditing Course",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=KOqdu2omVV4"
          }
        ],
        resources: [
          {
            title: "PCAOB Audit Evidence Standard (AS 1105)",
            source: "PCAOB",
            url: "https://www.pcaobus.org"
          }
        ]
      },
      {
        id: "aud-substantive-procedures",
        code: "AUD-06",
        standard: "AU-C 501 · 505 · 560 · 580",
        title: "Transaction Cycles, Confirmations, Estimates & Subsequent Events",
        level: "Core",
        summary:
          "Substantive procedures across revenue, expenditure (search for unrecorded liabilities), cash (bank cutoff statement), inventory observation, AR positive vs. negative confirmations, Type I vs. Type II subsequent events, and management rep letters.",
        tip:
          "Management Written Representation Letters (AU-C 580) MUST be dated the **same date as the auditor's report** (not earlier). Refusal by management to provide the rep letter constitutes a scope limitation leading to a **Disclaimer of Opinion** or withdrawal.",
        tags: ["Confirmations", "Subsequent Events", "Search for Unrecorded Liabilities", "Rep Letter", "AU-C 560"],
        concepts: [
          "Positive vs. Negative A/R confirmations (negative requires low RMM, many small balances, high response expectation)",
          "Bank transfer schedule & cutoff bank statement to detect kiting and lapping",
          "Search for unrecorded liabilities: inspect subsequent cash disbursements & unmatched receiving reports",
          "Type I subsequent events (recognized — condition existed at B/S date) vs. Type II (disclosed only)",
          "Dual dating when a major Type II event occurs between original report date and release"
        ],
        formulas: [
          {
            title: "Projected Misstatement from Substantive Sample",
            latex: "\\text{Projected Misstatement} = \\text{Sample Misstatement} \\times \\frac{\\text{Population Book Value}}{\\text{Sample Book Value}}",
            note: "Compare Total Projected + Known Misstatement against Tolerable Misstatement."
          }
        ],
        videos: [
          {
            title: "The 12 Audit Procedures - CPA Exam | Auditing Course",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=KOqdu2omVV4"
          },
          {
            title: "📖 Evaluating the Evidence in an Audit Explained — CPA Exam (AUD) | Auditing Course",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=BlZ8ntOlp3s"
          }
        ],
        resources: [
          {
            title: "PCAOB Auditing Standard on Confirmations (AS 2310)",
            source: "PCAOB",
            url: "https://www.pcaobus.org"
          }
        ]
      },
      {
        id: "aud-audit-sampling",
        code: "AUD-07",
        standard: "AU-C 530",
        title: "Audit Sampling: Attribute, Classical Variables & MUS",
        level: "Intermediate",
        summary:
          "Sampling vs. nonsampling risk, Attribute Sampling for tests of controls (Risk of Assessing Control Risk Too Low vs. Too High), and Monetary Unit Sampling (MUS / PPS) & Classical Variables Sampling for substantive dollar testing.",
        tip:
          "Effectiveness risks (Audit Risk failures) are: **Risk of Assessing Control Risk Too Low** (controls) and **Risk of Incorrect Acceptance** (substantive). Efficiency risks are: Too High (controls) and Incorrect Rejection (substantive).",
        tags: ["Attribute Sampling", "MUS", "PPS", "Sampling Risk", "Tolerable Misstatement"],
        concepts: [
          "Risk of Incorrect Acceptance & Assessing CR Too Low impair audit effectiveness",
          "Sample size drivers: inverse with tolerable rate/misstatement and acceptable risk; direct with expected deviation/std dev",
          "Attribute sampling: compare Upper Deviation Rate (\\(\\text{Sample Deviation Rate} + \\text{Allowance}\\)) to Tolerable Rate",
          "Monetary Unit Sampling (MUS): automatically stratifies large balances; weak at detecting understated/zero balances",
          "Ratio, Difference, and Mean-per-Unit classical variables estimation"
        ],
        formulas: [
          {
            title: "MUS Sampling Interval & Sample Size",
            latex: "\\text{Sampling Interval} = \\frac{\\text{Tolerable Misstatement}}{\\text{Reliability Factor}}, \\qquad n = \\frac{\\text{Population Book Value}}{\\text{Sampling Interval}}",
            note: "Items >= Sampling Interval are 100% examined; smaller logical units trigger one selection per interval."
          },
          {
            title: "Attribute Upper Deviation Limit",
            latex: "\\text{UDL} = \\text{Sample Deviation Rate} + \\text{Allowance for Sampling Risk}",
            note: "Reject control reliance whenever UDL > Tolerable Deviation Rate."
          }
        ],
        videos: [
          {
            title: "Attribute Sampling Audit | CPA Exam",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=fMxFCTZClLU"
          },
          {
            title: "📖 Evaluating the Evidence in an Audit Explained — CPA Exam (AUD) | Auditing Course",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=BlZ8ntOlp3s"
          }
        ],
        resources: [
          {
            title: "PCAOB Audit Sampling (AS 2315)",
            source: "PCAOB",
            url: "https://www.pcaobus.org"
          }
        ]
      },
      {
        id: "aud-unmodified-reports",
        code: "AUD-08",
        standard: "AU-C 700 · 706 · AS 3101",
        title: "Unmodified Audit Opinions, Emphasis & CAMs",
        level: "Core",
        summary:
          "Structure of nonissuer (AICPA SAS 134 / AU-C 700: Opinion FIRST) vs. issuer (PCAOB AS 3101: Opinion FIRST + tenure + Critical Audit Matters) reports, Emphasis-of-Matter / Other-Matter paragraphs, going concern, and group audits.",
        tip:
          "Both AICPA (AU-C 700) and PCAOB (AS 3101) place the **Opinion** section FIRST! Going concern substantial doubt receives a dedicated section titled **Substantial Doubt About the Entity's Ability to Continue as a Going Concern** (Nonissuer) or an Explanatory Paragraph following Opinion (PCAOB).",
        tags: ["AU-C 700", "AS 3101", "Unmodified Opinion", "Emphasis of Matter", "CAMs", "Going Concern"],
        concepts: [
          "Nonissuer report order: Opinion -> Basis for Opinion -> [Going Concern / KAMs] -> Management Resp -> Auditor Resp",
          "PCAOB report includes auditor tenure year and Critical Audit Matters (CAMs) communicated to audit committee",
          "Emphasis-of-Matter (relates to matter presented/disclosed in F/S) vs. Other-Matter (not presented/disclosed in F/S)",
          "Group auditor decision: assume responsibility (no mention) vs. make reference to component auditor (in Opinion & Basis)",
          "Going concern disclosure period: 1 year from financial statement issuance/availability (U.S. GAAP)"
        ],
        formulas: [
          {
            title: "Opinion Order Mnemonic (Nonissuer AU-C 700)",
            latex: "\\text{Title (Independent)} \\rightarrow \\text{Addressee} \\rightarrow \\text{Opinion} \\rightarrow \\text{Basis} \\rightarrow \\text{Responsibilities}",
            note: "Basis for Opinion explicitly affirms auditor independence under AICPA/ethical rules."
          }
        ],
        videos: [
          {
            title: "4 Conditions for Unmodified Audit Opinion",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=iCAzwv0X_a4"
          },
          {
            title: "Qualified opinion | Adverse Opinion | Audit Report |Unqualified Opinion Not Justified | CPA Exam AUD",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=t8H74IfK5O4"
          }
        ],
        resources: [
          {
            title: "PCAOB AS 3101 The Auditor's Report",
            source: "PCAOB",
            url: "https://www.pcaobus.org"
          }
        ]
      },
      {
        id: "aud-modified-reports",
        code: "AUD-09",
        standard: "AU-C 705",
        title: "Modified Opinions: Qualified, Adverse & Disclaimer",
        level: "Core",
        summary:
          "Decision matrix distinguishing GAAP departures (material -> Qualified; material & pervasive -> Adverse) from Scope Limitations (material -> Qualified; material & pervasive -> Disclaimer), and required wording shifts in Basis for Opinion.",
        tip:
          "Memorize the 2x2 Matrix: **GAAP Misstatement** = Qualified (*except for*) if material only, **Adverse** (*do not present fairly*) if material & pervasive. **Scope Limitation** = Qualified (*except for*) if material only, **Disclaimer** (*do not express an opinion*) if material & pervasive.",
        tags: ["AU-C 705", "Qualified Opinion", "Adverse Opinion", "Disclaimer", "Scope Limitation"],
        concepts: [
          "Definition of Pervasive: not confined to specific elements, OR substantial proportion of F/S, OR fundamental to understanding",
          "GAAP Departure: Qualified ('except for the effects of...') vs. Adverse ('do not present fairly')",
          "Scope Limitation: Qualified ('except for the possible effects of...') vs. Disclaimer ('do not express an opinion')",
          "Lack of independence mandates a Disclaimer of Opinion (never a Qualified opinion)",
          "Piecemeal opinions are prohibited alongside an Adverse opinion or Disclaimer on overall F/S"
        ],
        formulas: [
          {
            title: "AU-C 705 Opinion Modification Matrix",
            latex: "\\begin{array}{c|cc} \\text{Issue} & \\text{Material, Not Pervasive} & \\text{Material \\& Pervasive} \\\\ \\hline \\text{GAAP Departure} & \\text{Qualified} & \\text{Adverse} \\\\ \\text{Scope Limitation} & \\text{Qualified} & \\text{Disclaimer} \\end{array}",
            note: "Basis for Opinion section is renamed to Basis for Qualified / Adverse / Disclaimer of Opinion."
          }
        ],
        videos: [
          {
            title: "Qualified Opinion and Adverse Opinion Explained",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=eAK9efA8HkQ"
          },
          {
            title: "Modified Opinion and Qualified Opinion in Audit report Explained.  GAAS Issue",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=m4-YCwSLgVw"
          },
          {
            title: "Qualified opinion | Adverse Opinion | Audit Report |Unqualified Opinion Not Justified | CPA Exam AUD",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=t8H74IfK5O4"
          }
        ],
        resources: [
          {
            title: "PCAOB Departures from Unqualified Opinions (AS 3105)",
            source: "PCAOB",
            url: "https://www.pcaobus.org"
          }
        ]
      },
      {
        id: "aud-ssars-ssae",
        code: "AUD-10",
        standard: "AR-C 70/80/90 · AT-C",
        title: "SSARS (Prep, Compilation, Review) & SSAE Attestation",
        level: "Core",
        summary:
          "Comparison of SSARS nonissuer engagements (Preparation AR-C 70, Compilation AR-C 80, Review AR-C 90) vs. SSAE Attestation engagements (Examination, Review, Agreed-Upon Procedures) regarding independence, assurance level, and report structure.",
        tip:
          "**Preparation (AR-C 70)**: No report, no independence required, nonattest legend on every page. **Compilation (AR-C 80)**: Report issued, NO assurance, independence NOT required (must disclose if lacking). **Review (AR-C 90)**: Limited assurance via **Inquiry + Analytical Procedures**, independence REQUIRED.",
        tags: ["SSARS", "Compilation", "Review", "Preparation", "SSAE", "AUP", "Attestation"],
        concepts: [
          "SSARS applies only to unaudited historical financial statements of nonissuers",
          "Preparation: nonattest service; 'No assurance is provided' on each page",
          "Compilation: written report; independence not required (disclose if impaired); no inquiry/analytics required",
          "Review: limited/negative assurance ('not aware of any material modifications'); inquiry + analytical procedures + rep letter",
          "SSAE Attestation: Examination (reasonable assurance), Review (limited assurance), AUP (no assurance, procedures agreed by specified parties)"
        ],
        formulas: [
          {
            title: "Assurance & Independence Comparison",
            latex: "\\text{Prep (None, No Indep)} < \\text{Comp (None, Disclose Indep)} < \\text{Review (Limited, Indep Req)} < \\text{Audit (Reasonable, Indep Req)}",
            note: "All SSAE attestation engagements (Examination, Review, AUP) require independence."
          }
        ],
        videos: [
          {
            title: "Compilation and Review: CPA simulation",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=g7lmOAPcYyE"
          },
          {
            title: "Example: Compilation and Review Engagement | Auditing and Attestation | CPA Exam",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=Nc0yQJC2Yz8"
          },
          {
            title: "Attestation Engagement | Auditing and Attestation | CPA Exam",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=l6RdrTy4rWQ"
          },
          {
            title: "Examination Report for Attestation Engagement  Explained SSAE",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=qT5giV12hdk"
          }
        ],
        resources: [
          {
            title: "AICPA CPA Exam Blueprints — AUD Section",
            source: "AICPA & CIMA",
            url: "https://www.aicpa-cima.com/resources/download/learn-what-is-tested-on-the-cpa-exam"
          }
        ]
      }
    ]
  },

  {
    id: "reg",
    code: "REG",
    group: "Core",
    name: "Taxation & Regulation",
    weightNote: "Area I: 10–20% · Area II: 15–25% · Area III: 5–15% · Area IV: 22–32% · Area V: 23–33%",
    examFormat: "72 MCQs · 8 TBSs · 4 Hours",
    color: "#1e3a5f",
    description:
      "Treasury Circular 230, preparer penalties, AICPA SSTS, Business Law (Contracts, Agency, UCC, Bankruptcy, Securities), Federal Individual Taxation, Property Transactions, C Corps, S Corps, and Partnerships.",
    units: [
      {
        id: "reg-ethics-circular230",
        code: "REG-01",
        standard: "Circular 230 · IRC § 6694 · SSTS",
        title: "Treasury Circular 230, Tax Penalties & AICPA SSTS",
        level: "Foundation",
        summary:
          "Who may practice before the IRS, prohibited contingent fees on original returns, prompt error notification (no obligation to unilaterally inform IRS), preparer understatement penalties (IRC § 6694), and privilege limits under § 7525.",
        tip:
          "Upon discovering a client error on a prior return, a CPA must **promptly advise the client** of the error and potential consequences—the CPA may NOT inform the IRS without the client's express consent, and should consider withdrawing if the client refuses to amend.",
        tags: ["Circular 230", "IRC 6694", "SSTS", "Preparer Penalties", "Tax Privilege"],
        concepts: [
          "Practice before the IRS: CPAs, Attorneys, Enrolled Agents (no contingent fees for original returns)",
          "IRC § 6694(a) unreasonable position penalty: greater of $1,000 or 50% of preparer fee (substantial authority >40%)",
          "IRC § 6694(b) willful/reckless conduct: greater of $5,000 or 75% of preparer fee",
          "AICPA SSTS No. 1: undisclosed position requires realistic possibility (~33%); disclosed requires reasonable basis (~20%)",
          "IRC § 7525 accountant-client privilege covers only noncriminal civil tax matters with the IRS (never criminal or state tax)"
        ],
        formulas: [
          {
            title: "IRC § 6694 Preparer Penalty Floors",
            latex: "\\text{Unreasonable} = \\max(\\$1,000,\\, 0.50 \\cdot \\text{Fee}), \\qquad \\text{Willful/Reckless} = \\max(\\$5,000,\\, 0.75 \\cdot \\text{Fee})",
            note: "Substantial authority (~40%) defends undisclosed positions; reasonable basis (~20%) defends disclosed positions (Form 8275)."
          }
        ],
        videos: [
          {
            title: "CPA Circular 230 | CPA Practice Learning Material | CPA Training | CPA Tutorial | Preparing for CPA",
            creator: " BISP Solutions",
            channelUrl: "https://www.youtube.com/@BISPSolutions",
            url: "https://www.youtube.com/watch?v=3ep4XJK9Qkc"
          },
          {
            title: "AICPA Code of Professioanl Conduct Independence",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=WqO154vaDw4"
          }
        ],
        resources: [
          {
            title: "IRS Tax Forms, Publications & Circular 230",
            source: "IRS",
            url: "https://www.irs.gov/publications"
          }
        ]
      },
      {
        id: "reg-contracts-agency",
        code: "REG-02",
        standard: "Common Law · UCC Art. 2 · Agency",
        title: "Contracts (Common Law & UCC) & Agency Relationships",
        level: "Core",
        summary:
          "Offer, acceptance (mailbox rule vs. option contracts), consideration vs. UCC firm offers, Statute of Frauds (MYLEGS + UCC $500 goods threshold), defenses (fraud in factum vs. inducement), remedies, and agent authority/liability.",
        tip:
          "Common Law uses the **Mirror Image Rule** (any differing term is a rejection + counteroffer) and requires new consideration to modify. UCC Article 2 (sale of goods) drops the mirror image rule between merchants, requires NO consideration to modify in good faith, and covers goods at or above $500 under Statute of Frauds.",
        tags: ["Contracts", "UCC Art 2", "Statute of Frauds", "Mailbox Rule", "Agency"],
        concepts: [
          "Mailbox rule: acceptance effective upon dispatch (unless offer states otherwise); rejections/revocations effective upon receipt",
          "UCC Merchant's Firm Offer: signed writing by merchant, irrevocable for stated time (max 3 months) without consideration",
          "Statute of Frauds MYLEGS: Marriage, >1 Year, Land, Executor, Goods >= $500, Suretyship",
          "Undisclosed principal: both agent and principal (once discovered) can be held liable by third party",
          "Actual (express/implied) vs. Apparent authority vs. Ratification"
        ],
        formulas: [
          {
            title: "Contract Expectation Damages",
            latex: "\\text{Damages} = \\text{Value Promised} - \\text{Value Delivered} - \\text{Mitigated / Avoided Cost}",
            note: "Liquidated damages are enforceable if reasonable in light of anticipated harm and not punitive."
          }
        ],
        videos: [
          {
            title: "Contract Formation | CPA Exam REG | Business Law",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=xmL0VzsG1H8"
          },
          {
            title: "Introduction to Secured Transactions. CPA Exam REG",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=CQmgYty06XY"
          }
        ],
        resources: [
          {
            title: "Uniform Commercial Code (UCC) Full Text",
            source: "Cornell LII",
            url: "https://www.law.cornell.edu/ucc"
          }
        ]
      },
      {
        id: "reg-secured-bankruptcy",
        code: "REG-03",
        standard: "UCC Art. 9 · 11 U.S.C. Ch 7/11",
        title: "Secured Transactions, Suretyship & Bankruptcy",
        level: "Core",
        summary:
          "Attachment (Value, Rights in Collateral, Agreement/Possession/Control) and Perfection (Filing, Possession, Automatic PMSI in consumer goods), priority conflicts, surety defenses, and Bankruptcy Chapters 7 & 11 distribution priority (SAG-WEG-CTI).",
        tip:
          "Automatic perfection applies ONLY to a **Purchase Money Security Interest (PMSI) in consumer goods**! Equipment PMSIs require filing within **20 days** of debtor possession for superpriority; Inventory PMSIs require filing AND written notice to prior conflicting creditors BEFORE delivery.",
        tags: ["UCC Art 9", "PMSI", "Attachment", "Perfection", "Bankruptcy", "Chapter 7", "SAG-WEG-CTI"],
        concepts: [
          "Attachment 3 requirements: Creditor gives value + Debtor has rights in collateral + Authenticated security agreement/possession/control",
          "Priority: Perfected > Unperfected; First to file or perfect wins among perfected creditors",
          "Buyer in the Ordinary Course of Business (BIOC) takes free of prior perfected security interests created by seller",
          "Involuntary bankruptcy petition: 12+ creditors -> 3+ petitioning creditors; <12 creditors -> 1 creditor meeting aggregate threshold",
          "Chapter 7 unsecured priority order: Domestic Support -> Admin Expenses -> Gap Claims -> Wages -> Employee Benefits -> Consumer Deposits -> Taxes -> Intoxication/General"
        ],
        formulas: [
          {
            title: "Attachment & Perfection Sequence",
            latex: "\\text{Attachment (3 Elements)} + \\text{Perfection (File / Possess / Control / Auto PMSI)} = \\text{Priority Enforceability}",
            note: "Perfection cannot occur until attachment has occurred, though a financing statement may be pre-filed."
          }
        ],
        videos: [
          {
            title: "Introduction to Secured Transactions. CPA Exam REG",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=CQmgYty06XY"
          },
          {
            title: "Chapter 7 Bankruptcy Liquidation. CPA Exam REG",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=WHOofDa3itM"
          }
        ],
        resources: [
          {
            title: "UCC Article 9 — Secured Transactions",
            source: "Cornell LII",
            url: "https://www.law.cornell.edu/ucc"
          }
        ]
      },
      {
        id: "reg-securities-law",
        code: "REG-04",
        standard: "1933 Act Sec. 11 · 1934 Act 10b-5",
        title: "Federal Securities Acts & Accountant Civil Liability",
        level: "Intermediate",
        summary:
          "Securities Act of 1933 IPO registration & exemptions (Reg A, Reg D 506(b)/506(c)), Section 11 civil liability (plaintiff proves ONLY misstatement + purchase + loss; CPA proves due diligence), and Exchange Act of 1934 Rule 10b-5 scienter requirement.",
        tip:
          "Contrast 1933 Section 11 vs. 1934 Rule 10b-5: Under **Section 11**, plaintiff does NOT need to prove reliance, privity, or CPA scienter/negligence—the burden shifts to the CPA to prove Due Diligence. Under **Rule 10b-5**, plaintiff MUST prove **Scienter** (intent to deceive or reckless disregard), reliance, and loss causation.",
        tags: ["1933 Act", "1934 Act", "Section 11", "Rule 10b-5", "Scienter", "Reg D"],
        concepts: [
          "Securities Act of 1933 regulates primary issuances (S-1 registration: Prospectus + Audited F/S)",
          "Exempt securities (gov bonds, banks, <270-day commercial paper) vs. Exempt transactions (Reg D Rule 506)",
          "Section 11 due diligence defense: CPA proves reasonable investigation through registration effective date",
          "Securities Exchange Act of 1934 periodic filings (10-K, 10-Q, 8-K, Section 16 insider short-swing profits)",
          "Common law fraud vs. Ultramares / Restatement / Foreseeability third-party ordinary negligence standards"
        ],
        formulas: [
          {
            title: "Section 11 vs. Rule 10b-5 Burden Split",
            latex: "\\text{Sec. 11: } P \\text{ shows Loss + Material Misstatement}; \\qquad \\text{10b-5: } P \\text{ proves Scienter + Reliance}",
            note: "Mere ordinary negligence by an auditor fails to trigger Rule 10b-5 fraud liability."
          }
        ],
        videos: [
          {
            title: "Understanding the Securities Act of 1933 & Securities Exchange Act of 1934 in Financial Markets",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=VF_nIn8nViY"
          },
          {
            title: "Securities Act of 1933 CPA Exam",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=VifJ3BPUJKA"
          },
          {
            title: "Securities Act of 1934 Explained for  CPA Exam",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=GS2oYN4ZD_A"
          },
          {
            title: "Securities Act of 1933 Section 11   CPA Liability",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=gq7DkTuGSkA"
          }
        ],
        resources: [
          {
            title: "Cornell LII — Federal Securities Law",
            source: "Cornell LII",
            url: "https://www.law.cornell.edu/ucc"
          }
        ]
      },
      {
        id: "reg-individual-agi",
        code: "REG-05",
        standard: "IRC §§ 61–67 · Form 1040",
        title: "Individual Gross Income, For-AGI vs. Itemized Deductions",
        level: "Core",
        summary:
          "Form 1040 computation structure, taxable vs. excluded gross income (municipal interest, life insurance death benefits, physical injury damages, scholarships), Adjustments for AGI (HSA, SE tax 50%, student loan interest, IRA), and Schedule A itemized limitations.",
        tip:
          "Know the Schedule A traps: SALT (state & local taxes) is capped at **$10,000** ($5,000 MFS); Medical expenses are deductible ONLY above **7.5% of AGI**; Mortgage interest applies to acquisition debt up to **$750,000**; Personal casualty losses require a federally declared disaster.",
        tags: ["Form 1040", "AGI", "Schedule A", "Itemized Deductions", "Gross Income", "Dependents"],
        concepts: [
          "Gross income exclusions: municipal bond interest, life insurance proceeds, gifts/inheritances, qualified scholarships (tuition)",
          "Adjustments (Above-the-Line / For-AGI): HSA, 1/2 SE tax, SE health insurance, educator expenses, IRA, student loan interest",
          "Filing statuses (MFJ, QW, HoH, Single, MFS) & CARES/CARES Qualifying Child vs. Qualifying Relative dependency tests",
          "Itemized Deductions: Medical (>7.5% AGI), SALT ($10k cap), Qualified Residence Interest ($750k debt cap), Charity (60%/30%/50% AGI)",
          "Refundable credits (EITC, Child Tax Credit refundable portion) vs. Nonrefundable credits (Child & Dependent Care, Lifetime Learning)"
        ],
        formulas: [
          {
            title: "Individual Federal Income Tax Formula",
            latex: "\\text{Taxable Income} = (\\text{Gross Income} - \\text{For-AGI Adj.}) - \\max(\\text{Std Ded},\\, \\text{Itemized}) - \\text{QBI}",
            note: "AGI = Gross Income minus For-AGI Adjustments; AGI drives percentage floors and phaseouts."
          }
        ],
        videos: [
          {
            title: "Income Tax Formula. CPA/EA Exam.  Tax Course",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=gQjNzqz2GOQ"
          },
          {
            title: "AICPA CPA Exam Simulation Adjusted Gross Income",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=AWsaRgakVwU"
          },
          {
            title: "For AGI vs. From AGI Deductions Explained | Tax Examples",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=0eSI3aCEJPc"
          }
        ],
        resources: [
          {
            title: "IRS Publications & Form 1040 Instructions",
            source: "IRS",
            url: "https://www.irs.gov/publications"
          }
        ]
      },
      {
        id: "reg-qbi-deduction",
        code: "REG-06",
        standard: "IRC § 199A",
        title: "Qualified Business Income (QBI) Deduction (§ 199A)",
        level: "Intermediate",
        summary:
          "20% pass-through deduction for sole proprietorships, partnerships, and S corporations, Specified Service Trade or Business (SSTB) exclusions above phase-in ranges, and the W-2 wage / UBIA limitation above threshold taxable income.",
        tip:
          "Remember **SSTB** exclusions (health, law, accounting, consulting, financial services—NOT engineering or architecture!): below the lower taxable income threshold, EVEN an SSTB gets the full 20% QBI deduction! Above the upper threshold, SSTBs get **$0**, while non-SSTBs are capped by the Wage/UBIA test.",
        tags: ["QBI", "Section 199A", "SSTB", "W-2 Wage Limit", "UBIA", "Pass-Through"],
        concepts: [
          "QBI excludes W-2 wages, reasonable S corp compensation, guaranteed payments to partners, and capital gains/dividends",
          "Overall QBI deduction cannot exceed 20% of (Taxable Income before QBI minus Net Capital Gain)",
          "Full deduction below phase-in threshold even for SSTBs",
          "Above threshold non-SSTB limit: greater of (50% of W-2 wages) OR (25% of W-2 wages + 2.5% of UBIA)",
          "Phase-in interpolation calculation inside the $50k Single / $100k MFJ phase-in corridor"
        ],
        formulas: [
          {
            title: "Non-SSTB Wage / UBIA Limit & Overall Cap",
            latex: "\\text{QBI Ded} = \\min\\!\\Big(0.20(\\text{TI} - \\text{NCG}),\\; \\max\\!\\big(\\min(0.20\\cdot\\text{QBI},\\, \\max(0.50 W_2,\\, 0.25 W_2 + 0.025\\,\\text{UBIA}))\\big)\\Big)",
            note: "SSTBs phase completely out of eligibility once Taxable Income exceeds the upper corridor bound."
          }
        ],
        videos: [
          {
            title: "🏢 Qualified Business Income Deduction (OBBBA) — CPA Exam (REG) | Enrolled Agent Exam + Quiz",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=7bPYrybEDzg"
          },
          {
            title: "QBI Deduction 2026: W-2 Wage & UBIA Limits Explained | CPA REG & EA (+ Quiz)",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=fMO5u6wF5Dw"
          }
        ],
        resources: [
          {
            title: "IRS Qualified Business Income Deduction (IRC § 199A)",
            source: "IRS",
            url: "https://www.irs.gov/publications"
          }
        ]
      },
      {
        id: "reg-cost-recovery-property",
        code: "REG-07",
        standard: "IRC §§ 168 · 179 · 1014 · 1031",
        title: "Cost Recovery Ordering (§ 179/MACRS) & § 1031 Property",
        level: "Core",
        summary:
          "Depreciation ordering sequence (§ 179 -> Bonus Depreciation -> MACRS regular conventions: half-year, mid-quarter >40% Q4, mid-month realty), gift/inheritance basis rules, § 1245/1250 recapture, and § 1031 like-kind real estate exchanges.",
        tip:
          "Always apply **Section 179 FIRST** (capped by both annual statutory max and business taxable income), **Bonus Depreciation SECOND**, and **MACRS Table THIRD**! Check Q4 acquisitions: if $>40\\%$ of personalty is placed in service in Q4, ALL personalty for that year uses Mid-Quarter instead of Half-Year.",
        tags: ["MACRS", "Section 179", "Mid-Quarter", "Section 1031", "Like-Kind", "Gift Basis", "Section 1245"],
        concepts: [
          "Cost recovery sequence: Sec. 179 expense -> Bonus depreciation -> MACRS regular percentages",
          "Half-Year vs. Mid-Quarter (>40% placed in service in last 3 months) vs. Mid-Month (27.5-yr residential / 39-yr nonresidential)",
          "Gift basis dual rule: Gain basis = Donor's basis; Loss basis = lesser of Donor's basis or FMV at gift; no gain/loss if sold in between",
          "Inherited property basis = Step-up (or down) to FMV at death (or alternate valuation date) & automatic long-term holding",
          "Section 1031 (Real Property held for business/investment ONLY): Recognized Gain = lesser of Realized Gain or Net Boot Received"
        ],
        formulas: [
          {
            title: "Section 1031 Gain Recognized & New Basis",
            latex: "\\text{Gain Recognized} = \\min(\\text{Realized Gain},\\, \\text{Boot Received}), \\qquad \\text{New Basis} = \\text{FMV}_{\\text{new}} - \\text{Deferred Gain}",
            note: "Losses are NEVER recognized in a qualifying Section 1031 like-kind exchange (even with boot)."
          },
          {
            title: "Taxable Gain or Loss on Property Sale",
            latex: "\\text{Realized Gain (Loss)} = (\\text{Cash} + \\text{FMV Received} + \\text{Debt Relieved}) - \\text{Adjusted Basis}",
            note: "Section 1245 recaptures lesser of prior depreciation or gain as ordinary income on personalty."
          }
        ],
        videos: [
          {
            title: "Section 179 Deduction: Cost Recovery Ordering with MACRS — CPA Exam",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=F-hAmYvCiMA"
          },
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
            title: "IRS Pub 946 How to Depreciate Property & Pub 544",
            source: "IRS",
            url: "https://www.irs.gov/publications"
          }
        ]
      },
      {
        id: "reg-ccorp-351",
        code: "REG-08",
        standard: "IRC §§ 351 · 11 · 243 · 301",
        title: "C Corporations: § 351 Formation, Taxable Income & DRD",
        level: "Core",
        summary:
          "Tax-free corporate formations (§ 351 80% control test, boot, excess liabilities under § 357(c)), Schedule M-1/M-3 book-tax reconciliations, Dividends Received Deduction (50%/65%/100%), Charitable Contribution 10% limit, Net Capital Loss carryback/forward, and Current/Accumulated E&P.",
        tip:
          "Corporate **Net Capital Losses CANNOT offset ordinary income**—they carry back 3 years and forward 5 years ONLY against capital gains! Also watch the **10% Charitable Limit**: Taxable Income BEFORE Charity, DRD, and Capital Loss Carrybacks.",
        tags: ["C Corp", "Section 351", "DRD", "Schedule M-1", "E&P", "Form 1120"],
        concepts: [
          "Section 351 nonrecognition: property transfers solely for stock with >=80% voting & nonvoting control immediately after",
          "Services transferred for stock count as ordinary income to recipient and break 80% control if >20% without property",
          "DRD tiers: <20% owned = 50% DRD; 20% to <80% owned = 65% DRD; >=80% affiliated = 100% DRD (subject to TI limitation unless NOL)",
          "Schedule M-1 permanent vs. temporary reconciliations (federal tax expense, 50% meals, municipal bond interest, excess capital losses)",
          "Corporate distributions: Current E&P (pro-rata) -> Accumulated E&P (chronological) -> Return of Basis -> Capital Gain"
        ],
        formulas: [
          {
            title: "Shareholder Stock Basis Under § 351",
            latex: "\\text{Stock Basis} = \\text{Adjusted Basis Given} - \\text{Boot Received} - \\text{Debt Assumed} + \\text{Gain Recognized}",
            note: "Corporation takes carryover basis increased by any gain recognized by transferor shareholder."
          },
          {
            title: "C Corp 10% Charitable Deduction Cap",
            latex: "\\text{Charitable Cap} = 0.10 \\times (\\text{TI before Charity, DRD, Capital Loss Carryback})",
            note: "Excess charitable contributions carry forward 5 years."
          }
        ],
        videos: [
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
        id: "reg-scorp-basis",
        code: "REG-09",
        standard: "IRC §§ 1361–1375 · Form 1120-S",
        title: "S Corporations: Eligibility, Stock/Debt Basis & AAA",
        level: "Core",
        summary:
          "S election eligibility (<=100 shareholders, eligible domestic individuals/estates/certain trusts, one class of stock), separately stated Schedule K-1 items, shareholder Stock & Direct Debt Basis ordering, and AAA/OAA distribution tiers.",
        tip:
          "CRITICAL S Corp vs. Partnership trap: Entity-level bank loans (third-party debt) **DO NOT increase an S corp shareholder's basis**, even if personally guaranteed! Only **direct shareholder loans** to the S corp create Debt Basis. Also remember Stock Basis ordering for losses: **Beg Basis + Income + Non-deductible/Capital adds - Distributions -> THEN Losses**.",
        tags: ["S Corp", "Form 1120-S", "Stock Basis", "Debt Basis", "AAA", "Built-in Gains"],
        concepts: [
          "S election by 15th day of 3rd month is retroactive to Jan 1; >50% consent terminates election",
          "Stock Basis ordering: Beg Basis + Income Items -> LESS Distributions -> LESS Nondeductible Exp -> LESS Losses/Deductions",
          "Losses exceeding Stock Basis reduce Debt Basis; subsequent net income restores Debt Basis FIRST before Stock Basis",
          "Fringe benefits for >2% shareholders are taxable compensation (deductible by S corp, self-employed health adjustment on 1040)",
          "AAA (Accumulated Adjustments Account) tracks post-1982 S corp earnings for tax-free distributions if prior C corp E&P exists"
        ],
        formulas: [
          {
            title: "S Corp Shareholder Stock Basis Ordering",
            latex: "\\text{Basis}_{\\text{end}} = \\max\\!\\big(0,\\; \\text{Basis}_{\\text{beg}} + \\text{Income Items} - \\text{Distributions} - \\text{Nonded. Exp} - \\text{Losses}\\big)",
            note: "Never drop Stock Basis below zero; excess losses carry forward indefinitely."
          }
        ],
        videos: [
          {
            title: "S Corporation Explained: Taxation, Election & Rules | CPA & EA",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=GGlhZfhmIVs"
          },
          {
            title: "S Corporation Stock Basis.",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=bFykqyIBs6s"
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
            title: "IRS Form 1120-S & Shareholder Basis Rules",
            source: "IRS",
            url: "https://www.irs.gov/publications"
          }
        ]
      },
      {
        id: "reg-partnership-basis",
        code: "REG-10",
        standard: "IRC §§ 721–752 · Form 1065",
        title: "Partnerships: Formations, Outside Basis & Distributions",
        level: "Core",
        summary:
          "Tax-free partner property contributions (§ 721, no 80% control needed), debt relief adjustments to outside basis (§ 752), recourse vs. nonrecourse liability allocation, guaranteed payments, and nonliquidating vs. liquidating distributions.",
        tip:
          "A **Liquidating Distribution** ALWAYS reduces the partner's Outside Basis to **$0**! Cash reduces basis first; remaining outside basis becomes the substituted basis of distributed property (never recognize loss unless ONLY cash/unrealized receivables/inventory are received). Nonliquidating distributions take carryover basis capped by remaining outside basis.",
        tags: ["Partnership", "Form 1065", "Outside Basis", "Section 721", "Section 752", "Guaranteed Payments"],
        concepts: [
          "No 80% control test under § 721 (unlike corporate § 351), EXCEPT service-for-capital-interest creates immediate ordinary income",
          "Increases in partnership liabilities treated as deemed cash contributions (increase Outside Basis); decreases treated as deemed distributions",
          "Recourse liabilities go to economic-risk-of-loss partners; Nonrecourse liabilities go by profit-sharing ratios",
          "Guaranteed payments: deductible by partnership in ordinary income & taxable to partner regardless of partnership profit",
          "Built-in gain/loss on contributed property (§ 704(c)) must be allocated back to the contributing partner upon sale"
        ],
        formulas: [
          {
            title: "Partner Outside Basis on Formation",
            latex: "\\text{Outside Basis} = \\text{Cash} + \\text{Adj. Basis of Property} - \\text{Debt Assumed by Others} + \\text{Share of Partnership Debt}",
            note: "If Net Debt Relieved > Pre-debt Basis, the partner recognizes Capital Gain to avoid negative basis."
          },
          {
            title: "Nonliquidating vs. Liquidating Property Basis",
            latex: "\\text{Nonliq. Prop Basis} = \\min(\\text{Inside Basis},\\, \\text{Post-Cash Outside Basis}), \\quad \\text{Liq. Prop Basis} = \\text{Post-Cash Outside Basis}",
            note: "In liquidating distributions, remaining outside basis is allocated across distributed properties after cash."
          }
        ],
        videos: [
          {
            title: "Partnership Formation Contributing Property; CPA Exam Simulation",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=qVvCB_oIzJ4"
          },
          {
            title: "Partnership Tax Basis Explained: Increases, Decreases & Examples | CPA REG",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=tjQbGjO-U2Q"
          },
          {
            title: "Partnership Taxation: Partner's Basis.",
            creator: "Farhat Lectures | CPA, CMA, EA & Accounting",
            channelUrl: "https://www.youtube.com/@Farhatlectures",
            url: "https://www.youtube.com/watch?v=vCICF8G8lm0"
          }
        ],
        resources: [
          {
            title: "IRS Pub 541 Partnerships",
            source: "IRS",
            url: "https://www.irs.gov/publications"
          }
        ]
      }
    ]
  }
);
