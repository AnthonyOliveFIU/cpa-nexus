/* ==========================================================================
   CPA Nexus — Sample CPA Exam Bank (60 AICPA-Style MCQs + 12 Interactive TBSs)
   Covers all 6 CPA Evolution Sections (FAR, AUD, REG, BAR, ISC, TCP)
   ========================================================================== */

window.CPA_EXAM_BANK = {
  mcqs: [
    /* ===================== FAR (10 MCQs) ===================== */
    {
      id: "mcq-far-01",
      section: "FAR",
      unitId: "far-conceptual-framework",
      blueprint: "Area I — Conceptual Framework & Financial Reporting",
      stem:
        "According to FASB Concepts Statement No. 8, which pair of attributes represents the two fundamental qualitative characteristics that make accounting information useful to primary users?",
      options: [
        "Comparability and timeliness",
        "Relevance and faithful representation",
        "Verifiability and neutrality",
        "Consistency and predictive value"
      ],
      answerIndex: 1,
      citation: "SFAC No. 8, Chapter 3 (QC5–QC18)",
      explanation:
        "Relevance (predictive value, confirmatory value, materiality) and Faithful Representation (completeness, neutrality, freedom from error) are the two fundamental qualitative characteristics. Comparability, verifiability, timeliness, and understandability are enhancing characteristics."
    },
    {
      id: "mcq-far-02",
      section: "FAR",
      unitId: "far-cash-flows",
      blueprint: "Area I — Statement of Cash Flows (ASC 230)",
      stem:
        "During Year 2, Apex Corp. reported Net Income of $420,000, depreciation expense of $65,000, a $18,000 gain on equipment sale, an increase in Accounts Receivable of $32,000, and a decrease in Accounts Payable of $14,000. Under the indirect method, what is Apex Corp.'s net cash provided by operating activities?",
      options: ["$421,000", "$457,000", "$485,000", "$449,000"],
      answerIndex: 0,
      citation: "ASC 230-10-45-28",
      explanation:
        "CFO = $420,000 (NI) + $65,000 (Depr) - $18,000 (Gain) - $32,000 (Increase in A/R) - $14,000 (Decrease in A/P) = $421,000."
    },
    {
      id: "mcq-far-03",
      section: "FAR",
      unitId: "far-revenue-asc606",
      blueprint: "Area III — Revenue Recognition (ASC 606)",
      stem:
        "Venture Builders signed a $4,000,000 fixed-price contract qualifying for over-time revenue recognition under ASC 606. In Year 1, Venture incurred $1,200,000 of costs and estimates $1,800,000 of additional costs to complete. How much revenue should Venture recognize in Year 1?",
      options: ["$1,200,000", "$1,600,000", "$2,400,000", "$2,666,667"],
      answerIndex: 1,
      citation: "ASC 606-10-25-27 to 30",
      explanation:
        "Total estimated cost = $1,200,000 + $1,800,000 = $3,000,000. Percentage complete = $1,200,000 / $3,000,000 = 40%. Year 1 revenue = 40% × $4,000,000 = $1,600,000."
    },
    {
      id: "mcq-far-04",
      section: "FAR",
      unitId: "far-inventory-cecl",
      blueprint: "Area II — Inventory Valuation (ASC 330)",
      stem:
        "Boreal Co. uses the LIFO cost flow assumption for an inventory item with historical cost of $52, expected selling price of $64, estimated disposal cost of $8, normal profit margin of $9, and current replacement cost of $45. At what unit amount should Boreal value this item?",
      options: ["$45", "$47", "$52", "$56"],
      answerIndex: 1,
      citation: "ASC 330-10-35-1C to 4",
      explanation:
        "Because Boreal uses LIFO, Lower of Cost or Market (LCM) applies. NRV (ceiling) = $64 - $8 = $56. Floor = $56 - $9 = $47. Replacement cost ($45) falls below the Floor ($47), so designated Market = $47. Lower of Cost ($52) or Market ($47) = $47."
    },
    {
      id: "mcq-far-05",
      section: "FAR",
      unitId: "far-ppe-impairment",
      blueprint: "Area II — Property, Plant & Equipment Impairment (ASC 360)",
      stem:
        "Harbor Mfg. holds machinery (held for use) with a carrying amount of $500,000. Estimated future undiscounted cash flows are $470,000, discounted present value of cash flows is $410,000, and current fair value is $425,000. What impairment loss must Harbor recognize?",
      options: ["$0", "$30,000", "$75,000", "$90,000"],
      answerIndex: 2,
      citation: "ASC 360-10-35-17 to 21",
      explanation:
        "Step 1 (Recoverability): Undiscounted future cash flows ($470,000) < Carrying Value ($500,000), confirming the asset is impaired. Step 2 (Measurement for held-for-use): Impairment loss = Carrying Value ($500,000) - Fair Value ($425,000) = $75,000."
    },
    {
      id: "mcq-far-06",
      section: "FAR",
      unitId: "far-investments-equity",
      blueprint: "Area II — Equity Method Investments (ASC 323)",
      stem:
        "On Jan 1, Oak Corp. acquired 30% of Pine Inc. for $450,000, giving Oak significant influence. Pine's net assets had book value of $1,200,000, and Oak's excess purchase price ($90,000) was solely attributable to depreciable equipment with a 10-year remaining life. Pine earned $200,000 net income and paid $50,000 in dividends during the year. What is Oak's Dec 31 Investment carrying balance?",
      options: ["$486,000", "$495,000", "$501,000", "$510,000"],
      answerIndex: 0,
      citation: "ASC 323-10-35-13",
      explanation:
        "Beginning balance = $450,000. Add 30% of Net Income (+$60,000). Subtract 30% of Dividends (-$15,000). Subtract annual amortization of 10-year FV excess ($90,000 / 10 = -$9,000). Ending balance = $450,000 + $60,000 - $15,000 - $9,000 = $486,000."
    },
    {
      id: "mcq-far-07",
      section: "FAR",
      unitId: "far-leases-asc842",
      blueprint: "Area III — Lessee Lease Accounting (ASC 842)",
      stem:
        "On Jan 1, Year 1, Beacon Co. signed a 5-year lease requiring $100,000 annual year-end payments. The PV of lease payments at the 6% implicit rate is $421,236. Beacon paid $12,000 in initial direct costs and received a $5,000 lease incentive at commencement. What is Beacon's initial Right-of-Use (ROU) asset balance?",
      options: ["$421,236", "$428,236", "$433,236", "$438,236"],
      answerIndex: 1,
      citation: "ASC 842-20-30-5",
      explanation:
        "Initial ROU Asset = Initial Lease Liability ($421,236) + Initial Direct Costs ($12,000) - Lease Incentives Received ($5,000) = $428,236."
    },
    {
      id: "mcq-far-08",
      section: "FAR",
      unitId: "far-bonds-equity",
      blueprint: "Area II — Bonds Payable & Effective Interest (ASC 835)",
      stem:
        "On Jan 1, Year 1, Ridgeway Corp. issued $1,000,000 of 6% bonds paying interest annually on Dec 31 for $957,876 to yield an effective rate of 7%. What is Ridgeway's bond carrying value on Dec 31, Year 1?",
      options: ["$957,876", "$964,927", "$971,245", "$1,000,000"],
      answerIndex: 1,
      citation: "ASC 835-30-35-2",
      explanation:
        "Year 1 Interest Expense = $957,876 × 7% = $67,051. Cash interest paid = $1,000,000 × 6% = $60,000. Discount amortized = $67,051 - $60,000 = $7,051. Ending Carrying Value = $957,876 + $7,051 = $964,927."
    },
    {
      id: "mcq-far-09",
      section: "FAR",
      unitId: "far-income-taxes",
      blueprint: "Area III — Accounting for Income Taxes (ASC 740)",
      stem:
        "At Dec 31, Year 1, Summit Inc. reports warranty liabilities for GAAP of $80,000 (not yet deductible for tax until paid) and accelerated tax depreciation exceeding book depreciation by $120,000. Enacted tax rates are 21% in Year 1 and 25% in future years. What noncurrent Deferred Tax Asset and Liability should Summit report at Dec 31, Year 1?",
      options: [
        "DTA $16,800 and DTL $25,200",
        "DTA $20,000 and DTL $30,000",
        "Net current DTL $8,400",
        "DTA $0 and DTL $10,000"
      ],
      answerIndex: 1,
      citation: "ASC 740-10-30-8 & ASC 740-10-45-4",
      explanation:
        "Future deductible temporary difference (Warranty $80,000) × Future enacted rate (25%) = $20,000 Noncurrent DTA. Future taxable temporary difference (Deprec. $120,000) × Future enacted rate (25%) = $30,000 Noncurrent DTL."
    },
    {
      id: "mcq-far-10",
      section: "FAR",
      unitId: "far-nfp-gov",
      blueprint: "Area II/III — Not-for-Profit Entities (ASC 958)",
      stem:
        "In Year 1, a local charity received a $150,000 cash contribution restricted for a new youth STEM lab to be built in Year 2, plus a $40,000 cash grant explicitly conditioned on matching $40,000 from other donors (right of return applies). Zero matching funds were raised in Year 1. How much Contribution Revenue does the charity recognize in Year 1?",
      options: ["$0", "$40,000", "$150,000", "$190,000"],
      answerIndex: 2,
      citation: "ASC 958-605-25-5A to 5F",
      explanation:
        "Donor-imposed purpose restrictions ($150,000) are recognized IMMEDIATELY as Contribution Revenue — With Donor Restrictions. Donor-imposed conditions ($40,000 with both a matching barrier and right of return) are recorded as a Refundable Advance liability until substantially met."
    },

    /* ===================== AUD (10 MCQs) ===================== */
    {
      id: "mcq-aud-01",
      section: "AUD",
      unitId: "aud-ethics-independence",
      blueprint: "Area I — Independence & Sarbanes-Oxley",
      stem:
        "Under the AICPA Code of Professional Conduct, which individual's direct ownership of 10 shares of an attest client's common stock would NOT impair the audit firm's independence?",
      options: [
        "A staff auditor assigned to the client's audit engagement team",
        "A tax partner in the same office who works 15 hours on the client's tax compliance",
        "A non-partner tax manager in a different office who provides zero services to the client",
        "The assurance practice office managing partner where the engagement partner practices"
      ],
      answerIndex: 2,
      citation: "AICPA ET § 1.240.010 (Covered Member Definition)",
      explanation:
        "A non-partner staff/manager in a different office who does not work on the attest engagement and is not in a position to influence the engagement is NOT a Covered Member, so an immaterial direct interest (<5% control) does not impair independence."
    },
    {
      id: "mcq-aud-02",
      section: "AUD",
      unitId: "aud-audit-risk",
      blueprint: "Area II — Audit Risk Model (AU-C 200)",
      stem:
        "An auditor assesses that the Risk of Material Misstatement (RMM) for inventory valuation has increased significantly due to new obsolete product lines, while acceptable overall Audit Risk remains constant at 5%. How must the auditor adjust Detection Risk and substantive testing?",
      options: [
        "Increase acceptable Detection Risk and move substantive testing to interim dates",
        "Decrease acceptable Detection Risk and increase the persuasiveness and extent of year-end substantive testing",
        "Increase Control Risk to compensate for higher Inherent Risk",
        "Decrease Audit Risk by expanding analytical procedures only"
      ],
      answerIndex: 1,
      citation: "AU-C 200.A41–A46",
      explanation:
        "Detection Risk moves inversely with RMM (DR = AR / RMM). Higher RMM lowers acceptable Detection Risk, forcing the auditor to adjust Nature (more reliable external/direct evidence), Timing (closer to year-end), and Extent (larger sample sizes) of substantive tests."
    },
    {
      id: "mcq-aud-03",
      section: "AUD",
      unitId: "aud-coso-internal-control",
      blueprint: "Area II — Segregation of Duties & COSO",
      stem:
        "To maintain effective segregation of duties over cash disbursements in a medium-sized entity, which three incompatible functions must be assigned to separate personnel?",
      options: [
        "Purchasing, Receiving, and Budget Forecasting",
        "Authorization of transactions, Recordkeeping, and Custody of assets",
        "Mailing checks, Bank reconciliation, and Footing the sales journal",
        "Internal audit, Board audit committee, and External confirmation"
      ],
      answerIndex: 1,
      citation: "COSO Internal Control — Integrated Framework (Control Activities)",
      explanation:
        "Incompatible duties that must be segregated follow the ARC principle: Authorization, Recordkeeping, and Custody of related assets."
    },
    {
      id: "mcq-aud-04",
      section: "AUD",
      unitId: "aud-integrated-soc",
      blueprint: "Area II/III — Service Organizations (AU-C 402)",
      stem:
        "A manufacturing audit client outsources its entire payroll processing to PayCloud Inc. Which service auditor report enables the user auditor to rely on PayCloud's internal controls to reduce the assessed Control Risk for payroll?",
      options: [
        "SOC 1 Type 1 Report",
        "SOC 1 Type 2 Report",
        "SOC 2 Type 1 Report",
        "SOC 3 General-Use Report"
      ],
      answerIndex: 1,
      citation: "AU-C 402.16 & AT-C 320",
      explanation:
        "Only a SOC 1 Type 2 report provides evidence regarding BOTH the suitability of design AND the operating effectiveness of ICFR-relevant controls over a specified period. Type 1 reports address design at a point in time only."
    },
    {
      id: "mcq-aud-05",
      section: "AUD",
      unitId: "aud-evidence-assertions",
      blueprint: "Area III — Assertions & Directional Testing (AU-C 500)",
      stem:
        "During revenue cycle testing, an auditor selects a sample of shipping bills of lading from the warehouse shipping log and traces them forward to approved sales invoices and the sales journal. Which management assertion is this procedure primarily designed to test?",
      options: ["Occurrence", "Cutoff only", "Completeness", "Classification"],
      answerIndex: 2,
      citation: "AU-C 315 / AU-C 500",
      explanation:
        "Tracing forward from source documents (bills of lading) to the accounting records (sales journal) tests Completeness (detecting unrecorded/understated sales). Vouching backward from the journal to bills of lading tests Occurrence (overstatement)."
    },
    {
      id: "mcq-aud-06",
      section: "AUD",
      unitId: "aud-substantive-procedures",
      blueprint: "Area III — Written Representations (AU-C 580)",
      stem:
        "In a nonissuer financial statement audit, how should the management written representation letter be dated, and what is the reporting consequence if the CFO refuses to sign it?",
      options: [
        "Dated the same date as the balance sheet; issue a Qualified opinion",
        "Dated the same date as the auditor's report; issue a Disclaimer of opinion (or withdraw)",
        "Dated within 60 days after report release; add an Emphasis-of-Matter paragraph",
        "Dated before interim fieldwork; issue an Adverse opinion"
      ],
      answerIndex: 1,
      citation: "AU-C 580.20 & AU-C 580.26",
      explanation:
        "Written representations cover events through the date of the auditor's report and must carry that exact date. Management refusal to provide written representations creates a pervasive scope limitation requiring a Disclaimer of opinion or withdrawal."
    },
    {
      id: "mcq-aud-07",
      section: "AUD",
      unitId: "aud-audit-sampling",
      blueprint: "Area III — Audit Sampling Risks (AU-C 530)",
      stem:
        "Which two audit sampling risks impair audit effectiveness (leading to an inappropriate audit opinion) rather than merely reducing audit efficiency?",
      options: [
        "Risk of assessing control risk too high and risk of incorrect rejection",
        "Risk of assessing control risk too low and risk of incorrect acceptance",
        "Risk of nonsampling error and risk of material misstatement",
        "Risk of over-auditing and risk of premature sign-off"
      ],
      answerIndex: 1,
      citation: "AU-C 530.05",
      explanation:
        "Effectiveness risks occur when the sample leads the auditor to mistakenly rely on defective controls (Risk of Assessing Control Risk Too Low) or mistakenly accept a materially misstated balance (Risk of Incorrect Acceptance)."
    },
    {
      id: "mcq-aud-08",
      section: "AUD",
      unitId: "aud-unmodified-reports",
      blueprint: "Area IV — Auditor's Reports (AU-C 700 / AS 3101)",
      stem:
        "Under AICPA SAS 134 (AU-C 700), which section appears immediately first (after the report title and addressee) in an unmodified auditor's report on a nonissuer's financial statements?",
      options: [
        "Management's Responsibility for the Financial Statements",
        "Auditor's Responsibility for the Audit",
        "Basis for Opinion",
        "Opinion"
      ],
      answerIndex: 3,
      citation: "AU-C 700.24",
      explanation:
        "Both AU-C 700 (nonissuers) and PCAOB AS 3101 (issuers) require the 'Opinion' section to appear first, immediately followed by 'Basis for Opinion'."
    },
    {
      id: "mcq-aud-09",
      section: "AUD",
      unitId: "aud-modified-reports",
      blueprint: "Area IV — Modifications to the Opinion (AU-C 705)",
      stem:
        "A client refused to allow the auditor to observe physical inventory (representing 38% of total assets) or inspect underlying perpetual inventory records, and alternative procedures were not feasible. Because the potential effects are both material and pervasive, which opinion must the auditor express?",
      options: [
        "Qualified opinion due to GAAP departure",
        "Adverse opinion",
        "Disclaimer of opinion",
        "Unmodified opinion with an Other-Matter paragraph"
      ],
      answerIndex: 2,
      citation: "AU-C 705.09",
      explanation:
        "Inability to obtain sufficient appropriate audit evidence (a Scope Limitation) whose possible effects are BOTH material and pervasive requires a Disclaimer of Opinion ('we do not express an opinion'). Adverse applies to pervasive known GAAP departures."
    },
    {
      id: "mcq-aud-10",
      section: "AUD",
      unitId: "aud-ssars-ssae",
      blueprint: "Area IV — SSARS Review Engagements (AR-C 90)",
      stem:
        "Which statement accurately contrasts a SSARS Compilation engagement (AR-C 80) with a SSARS Review engagement (AR-C 90) for a private company?",
      options: [
        "A Compilation requires auditor independence, whereas a Review does not",
        "A Review provides limited assurance primarily through inquiry and analytical procedures and requires independence",
        "Both a Compilation and a Review require obtaining an understanding of internal control and testing controls",
        "Neither engagement requires a written engagement letter"
      ],
      answerIndex: 1,
      citation: "AR-C 80 & AR-C 90",
      explanation:
        "A SSARS Review provides limited assurance via inquiry and analytical procedures, requires accountant independence, and requires a management representation letter. A Compilation provides zero assurance and permits lack of independence if disclosed in the compilation report."
    },

    /* ===================== REG (10 MCQs) ===================== */
    {
      id: "mcq-reg-01",
      section: "REG",
      unitId: "reg-ethics-circular230",
      blueprint: "Area I — Circular 230 & Practitioner Duties",
      stem:
        "While preparing a client's Year 2 Form 1040, a CPA discovers a material mathematical error on the client's Year 1 return prepared by a prior CPA that understated Year 1 tax by $9,000. Under Treasury Circular 230 and AICPA SSTS, what is the CPA's required duty?",
      options: [
        "Notify the IRS immediately even if the client forbids disclosure",
        "Correct the error silently by adjusting Year 2 deductions downward",
        "Promptly advise the client of the noncompliance and recommend filing an amended return, without notifying the IRS absent client consent",
        "Withdraw from the engagement before speaking with the client"
      ],
      answerIndex: 2,
      citation: "Circular 230 § 10.21 & AICPA SSTS No. 6",
      explanation:
        "Circular 230 § 10.21 and SSTS No. 6 require the practitioner to promptly inform the client of the error/omission and advise on consequences/corrective action (Form 1040-X). The CPA cannot unilaterally notify the IRS without client consent."
    },
    {
      id: "mcq-reg-02",
      section: "REG",
      unitId: "reg-contracts-agency",
      blueprint: "Area II — Business Law: UCC Article 2 Contracts",
      stem:
        "On Monday, Apex Wholesalers (a merchant) sent a signed written email to Beta Retail offering to sell 500 commercial printers at $220 each and stating the offer would remain open for 60 days. Beta gave zero consideration to hold the offer open. Under UCC Article 2, which statement is correct?",
      options: [
        "The offer is freely revocable by Apex at any time prior to acceptance due to lack of consideration",
        "The offer is an irrevocable Merchant's Firm Offer for the full 60 days",
        "The offer is enforceable only for 30 days maximum under the UCC",
        "An email cannot satisfy a signed writing under the UCC"
      ],
      answerIndex: 1,
      citation: "UCC § 2-205 (Firm Offers)",
      explanation:
        "Under UCC § 2-205, a signed writing (including authenticated electronic record) by a merchant giving assurance to hold an offer for goods open is irrevocable without consideration for the time stated, capped at 3 months (90 days)—so 60 days is fully enforceable."
    },
    {
      id: "mcq-reg-03",
      section: "REG",
      unitId: "reg-secured-bankruptcy",
      blueprint: "Area II — UCC Article 9 Secured Transactions",
      stem:
        "On March 1, First Bank lent $15,000 to Consumer Tom to purchase a grand piano for his home, took an authenticated security agreement, and never filed a UCC-1 financing statement. On March 10, Second Finance lent Tom $8,000 secured by the same piano and filed a valid UCC-1 on March 11. Who holds priority in the piano?",
      options: [
        "Second Finance, because it filed a UCC-1 first",
        "First Bank, because a PMSI in consumer goods perfects automatically upon attachment",
        "Both creditors share priority pro-rata based on loan size",
        "Neither creditor has a perfected interest without physical possession"
      ],
      answerIndex: 1,
      citation: "UCC § 9-309(1) & § 9-322",
      explanation:
        "First Bank holds a Purchase Money Security Interest (PMSI) in consumer goods, which perfects AUTOMATICALLY at attachment on March 1 without filing a UCC-1, beating Second Finance's March 11 filing."
    },
    {
      id: "mcq-reg-04",
      section: "REG",
      unitId: "reg-securities-law",
      blueprint: "Area II — Federal Securities Acts (1933 vs. 1934)",
      stem:
        "An investor purchased shares in an initial public offering registered under the Securities Act of 1933 and suffered a loss due to a material financial statement misstatement. Under Section 11 of the 1933 Act, what must the plaintiff investor prove to establish a prima facie case against the CPA?",
      options: [
        "The CPA acted with scienter (intent to deceive or recklessness)",
        "The plaintiff directly relied on the audited financial statements and was in privity with the CPA",
        "Only that the plaintiff acquired the registered security, suffered a loss, and the registration statement contained a material misstatement",
        "The CPA committed gross negligence in conducting the audit"
      ],
      answerIndex: 2,
      citation: "Securities Act of 1933, Section 11",
      explanation:
        "Under Section 11, a purchaser need NOT prove reliance, privity, negligence, or scienter—only purchase of the security, loss, and a material misstatement/omission in the registration statement. The CPA must affirmatively prove due diligence."
    },
    {
      id: "mcq-reg-05",
      section: "REG",
      unitId: "reg-individual-agi",
      blueprint: "Area IV — Individual Federal Taxation (For-AGI vs. Itemized)",
      stem:
        "Which of the following taxpayer outlays is deductible FOR Adjusted Gross Income (Above-the-Line) on Schedule 1 of Form 1040 rather than as an Itemized Deduction on Schedule A?",
      options: [
        "State and local property taxes paid on a primary residence",
        "Cash charitable contributions to a qualifying 501(c)(3) university",
        "One-half of self-employment tax paid by a sole proprietor",
        "Unreimbursed personal medical expenses exceeding 7.5% of AGI"
      ],
      answerIndex: 2,
      citation: "IRC § 62(a)(1) & § 164(f)",
      explanation:
        "One-half of self-employment tax, HSA contributions, SE health insurance, traditional IRA contributions, and qualifying student loan interest are Above-the-Line adjustments deductible For AGI regardless of whether the taxpayer itemizes."
    },
    {
      id: "mcq-reg-06",
      section: "REG",
      unitId: "reg-qbi-deduction",
      blueprint: "Area IV — Qualified Business Income Deduction (IRC § 199A)",
      stem:
        "Grant, a single taxpayer whose taxable income before QBI is $320,000 (above the statutory SSTB phaseout ceiling), owns 100% of an engineering consulting firm (not an SSTB) generating $150,000 of QBI, paying $40,000 in W-2 wages, and holding $200,000 of UBIA property. What is Grant's § 199A QBI deduction?",
      options: ["$0", "$20,000", "$25,000", "$30,000"],
      answerIndex: 1,
      citation: "IRC § 199A(b)(2) & (d)(2)",
      explanation:
        "Engineering and architecture are explicitly excluded from Specified Service Trades or Businesses (SSTBs) under § 199A(d)(2)(A). Above the phaseout threshold, Grant's QBI deduction is the lesser of 20% of QBI ($30,000) or the Wage/UBIA cap: max(50% × $40,000 = $20,000; 25% × $40,000 + 2.5% × $200,000 = $15,000) = $20,000."
    },
    {
      id: "mcq-reg-07",
      section: "REG",
      unitId: "reg-cost-recovery-property",
      blueprint: "Area III — Property Transactions: § 1031 Like-Kind Exchanges",
      stem:
        "Taylor exchanged commercial warehouse realty (Adjusted Basis $180,000, FMV $270,000, subject to a $50,000 mortgage assumed by the buyer) for another commercial building (FMV $200,000) plus $20,000 cash. What is Taylor's recognized gain and new tax basis in the replacement building under § 1031?",
      options: [
        "Recognized Gain $20,000; New Basis $180,000",
        "Recognized Gain $70,000; New Basis $180,000",
        "Recognized Gain $90,000; New Basis $200,000",
        "Recognized Gain $50,000; New Basis $160,000"
      ],
      answerIndex: 1,
      citation: "IRC § 1031(b) & (d)",
      explanation:
        "Amount Realized = $200,000 (building) + $20,000 (cash) + $50,000 (debt relieved) = $270,000. Realized Gain = $270,000 - $180,000 = $90,000. Net Boot Received = $20,000 cash + $50,000 debt relief = $70,000. Recognized Gain = min($90,000, $70,000) = $70,000. Deferred Gain = $20,000, so New Basis = $200,000 FMV - $20,000 deferred gain = $180,000."
    },
    {
      id: "mcq-reg-08",
      section: "REG",
      unitId: "reg-ccorp-351",
      blueprint: "Area V — C Corporations: § 351 Formations & DRD",
      stem:
        "Horizon C Corp. received $100,000 in dividends from Domestic Sub Inc., in which Horizon owns a 35% equity stake. Before the Dividends Received Deduction (DRD) and without any charitable deductions, Horizon's taxable income is $200,000. What is Horizon's DRD?",
      options: ["$50,000", "$65,000", "$80,000", "$100,000"],
      answerIndex: 1,
      citation: "IRC § 243(a)(1) & § 243(c)",
      explanation:
        "Ownership of 20% to <80% qualifies for the 65% DRD ($100,000 × 65% = $65,000). Because 65% of Taxable Income ($130,000) exceeds $65,000, the taxable income limitation does not restrict the deduction."
    },
    {
      id: "mcq-reg-09",
      section: "REG",
      unitId: "reg-scorp-basis",
      blueprint: "Area V — S Corporations: Shareholder Stock & Debt Basis",
      stem:
        "On Jan 1, Mia owned 50% of SunS Corp. with a stock basis of $20,000. During the year, SunS Corp. obtained a $100,000 recourse bank loan personally guaranteed by Mia, distributed $12,000 to Mia, and reported an ordinary operating loss of $60,000 (Mia's 50% share = $30,000). How much loss may Mia currently deduct on Form 1040 (before PAL/at-risk)?",
      options: ["$8,000", "$20,000", "$30,000", "$58,000"],
      answerIndex: 0,
      citation: "IRC § 1366(d) & § 1367(a)",
      explanation:
        "Third-party bank loans do NOT increase an S corp shareholder's basis even with a personal guarantee. Ordering: Beginning Basis ($20,000) - Distribution ($12,000) = $8,000 remaining basis before losses. Mia deducts $8,000 and suspends $22,000 indefinitely."
    },
    {
      id: "mcq-reg-10",
      section: "REG",
      unitId: "reg-partnership-basis",
      blueprint: "Area V — Partnerships: Liquidating Distributions (§ 732(b))",
      stem:
        "Devon is a 25% partner in Crest Partnership with an outside basis of $75,000. Crest makes a complete liquidating distribution to Devon consisting of $15,000 cash and equipment (partnership inside basis $48,000, FMV $80,000). What gain/loss does Devon recognize and what is Devon's basis in the distributed equipment?",
      options: [
        "No gain/loss; Equipment basis = $48,000",
        "No gain/loss; Equipment basis = $60,000",
        "Capital loss of $12,000; Equipment basis = $48,000",
        "Capital gain of $20,000; Equipment basis = $80,000"
      ],
      answerIndex: 1,
      citation: "IRC § 731(a) & § 732(b)",
      explanation:
        "In a liquidating distribution, cash ($15,000) reduces outside basis first ($75,000 - $15,000 = $60,000). Because property other than cash/receivables/inventory is received, NO loss is recognized, and the entire remaining outside basis ($60,000) becomes Devon's substituted basis in the equipment."
    },

    /* ===================== BAR (10 MCQs) ===================== */
    {
      id: "mcq-bar-01",
      section: "BAR",
      unitId: "bar-financial-ratios",
      blueprint: "Area I — Financial Statement Ratios",
      stem:
        "Meridian Inc. reports ending Cash $40,000, Marketable Securities $25,000, Net Accounts Receivable $95,000, Inventory $140,000, Prepaid Insurance $20,000, and Total Current Liabilities $160,000. What is Meridian's Quick (Acid-Test) Ratio?",
      options: ["0.41", "1.00", "1.88", "2.00"],
      answerIndex: 1,
      citation: "Liquidity Ratio Standards",
      explanation:
        "Quick Assets = Cash ($40,000) + Marketable Securities ($25,000) + Net A/R ($95,000) = $160,000 (excludes Inventory and Prepaids). Quick Ratio = $160,000 / $160,000 = 1.00."
    },
    {
      id: "mcq-bar-02",
      section: "BAR",
      unitId: "bar-cvp-breakeven",
      blueprint: "Area I — Cost-Volume-Profit & Breakeven Analysis",
      stem:
        "Atlas Corp. sells Product Alpha for $80/unit (variable cost $50/unit) and Product Beta for $120/unit (variable cost $60/unit) in a constant 3:1 unit sales mix (3 Alpha per 1 Beta). Annual fixed costs are $450,000. How many TOTAL combined units must Atlas sell to break even?",
      options: ["7,500 units", "10,000 units", "12,000 units", "15,000 units"],
      answerIndex: 2,
      citation: "Cost Accounting — Multi-Product CVP",
      explanation:
        "CM_Alpha = $30, CM_Beta = $60. Bundle (3 Alpha + 1 Beta = 4 units) CM = (3 × $30) + (1 × $60) = $150. Bundles needed = $450,000 / $150 = 3,000 bundles. Total units = 3,000 bundles × 4 units/bundle = 12,000 units (9,000 Alpha + 3,000 Beta)."
    },
    {
      id: "mcq-bar-03",
      section: "BAR",
      unitId: "bar-variance-analysis",
      blueprint: "Area I — Standard Costing Variances",
      stem:
        "Delta Co.'s standard calls for 4 lbs of raw material per unit at $5.00/lb. During May, Delta produced 1,000 units, purchased 4,500 lbs for $21,600 ($4.80/lb), and used 4,200 lbs in production. What are Delta's Material Price Variance (isolated at purchase) and Material Quantity Variance?",
      options: [
        "$900 Favorable Price; $1,000 Unfavorable Quantity",
        "$840 Favorable Price; $1,000 Unfavorable Quantity",
        "$900 Unfavorable Price; $2,500 Unfavorable Quantity",
        "$840 Unfavorable Price; $960 Unfavorable Quantity"
      ],
      answerIndex: 0,
      citation: "Flexible Budgeting & Standard Cost Variances",
      explanation:
        "Material Price Variance (on AQ purchased) = ($4.80 - $5.00) × 4,500 lbs = -$900 ($900 Favorable). Standard Quantity allowed = 1,000 × 4 lbs = 4,000 lbs. Material Quantity Variance = (4,200 - 4,000) × $5.00 = +$1,000 ($1,000 Unfavorable)."
    },
    {
      id: "mcq-bar-04",
      section: "BAR",
      unitId: "bar-wacc-capm",
      blueprint: "Area I — Cost of Capital (WACC & CAPM)",
      stem:
        "A firm's market-value capital structure is 40% Debt and 60% Common Equity. Bonds yield 6% pre-tax, marginal tax rate is 25%, risk-free rate is 3%, market risk premium (Rm - Rf) is 6%, and firm Beta is 1.25. What is the firm's Weighted Average Cost of Capital (WACC)?",
      options: ["8.10%", "8.70%", "9.30%", "10.50%"],
      answerIndex: 0,
      citation: "Corporate Finance — WACC & CAPM",
      explanation:
        "After-tax cost of debt = 6% × (1 - 0.25) = 4.50%. Cost of equity via CAPM = 3% + 1.25 × (6%) = 10.50%. WACC = (0.40 × 4.50%) + (0.60 × 10.50%) = 1.80% + 6.30% = 8.10%."
    },
    {
      id: "mcq-bar-05",
      section: "BAR",
      unitId: "bar-capital-budgeting",
      blueprint: "Area I — Capital Budgeting & Cash Flows",
      stem:
        "A proposed $200,000 machine depreciated straight-line over 5 years ($0 salvage) generates $90,000 in annual pre-tax cash operating savings. If the corporate tax rate is 20%, what is the annual after-tax operating cash flow?",
      options: ["$64,000", "$72,000", "$80,000", "$90,000"],
      answerIndex: 2,
      citation: "Capital Budgeting — Depreciation Tax Shield",
      explanation:
        "Annual Depreciation = $200,000 / 5 = $40,000. Annual After-Tax OCF = Cash Savings × (1 - t) + (Depreciation × t) = $90,000 × 0.80 + ($40,000 × 0.20) = $72,000 + $8,000 = $80,000."
    },
    {
      id: "mcq-bar-06",
      section: "BAR",
      unitId: "bar-business-combinations",
      blueprint: "Area II — Business Combinations (ASC 805)",
      stem:
        "Parent Co. paid $900,000 cash to acquire 75% of Sub Co. On acquisition date, the 25% Noncontrolling Interest had a fair value of $280,000, Sub's net assets had book value of $850,000, and Sub's equipment was undervalued by $150,000. Parent also paid $35,000 in external legal/advisory acquisition fees. Under ASC 805, how much Goodwill is recognized?",
      options: ["$150,000", "$180,000", "$215,000", "$330,000"],
      answerIndex: 1,
      citation: "ASC 805-30-30-1 & ASC 805-10-25-23",
      explanation:
        "Total Acquisition Value = $900,000 (Parent) + $280,000 (NCI FV) = $1,180,000. Fair Value of Identifiable Net Assets = $850,000 + $150,000 = $1,000,000. Goodwill = $1,180,000 - $1,000,000 = $180,000. Acquisition fees ($35,000) are expensed immediately."
    },
    {
      id: "mcq-bar-07",
      section: "BAR",
      unitId: "bar-consolidations-interco",
      blueprint: "Area II — Consolidated Intercompany Eliminations (ASC 810)",
      stem:
        "Parent (80% owner of Sub) sold inventory costing $60,000 to Sub for $100,000 during Year 1. By Dec 31, Year 1, Sub had resold 75% of that inventory to external customers. How much unrealized intercompany profit must be eliminated from Ending Inventory in the Year 1 consolidating worksheet?",
      options: ["$8,000", "$10,000", "$30,000", "$40,000"],
      answerIndex: 1,
      citation: "ASC 810-10-45-8",
      explanation:
        "Gross profit on transfer = $100,000 - $60,000 = $40,000 (40% GP margin). Because 25% remains in Sub's ending inventory ($25,000 at transfer price), unrealized profit eliminated = 25% × $40,000 = $10,000 (debited to COGS, credited to Ending Inventory). Note: 100% of unrealized profit is eliminated regardless of 80% ownership!"
    },
    {
      id: "mcq-bar-08",
      section: "BAR",
      unitId: "bar-derivatives-fx",
      blueprint: "Area II — Derivatives & Foreign Currency (ASC 815 / 830)",
      stem:
        "A U.S. parent translates the financial statements of a self-contained European subsidiary whose functional currency is the Euro (EUR) into the USD reporting currency. Under ASC 830, how are Balance Sheet accounts translated and where is the resulting Translation Adjustment reported?",
      options: [
        "All assets/liabilities at historical rates; adjustment in Net Income",
        "Assets/liabilities at current year-end spot rate, equity at historical rates; adjustment in OCI",
        "Monetary items at current rate, nonmonetary items at historical rate; adjustment in Net Income",
        "Revenues and expenses at year-end spot rate; adjustment in Retained Earnings"
      ],
      answerIndex: 1,
      citation: "ASC 830-30-45-3 to 12",
      explanation:
        "Moving from Functional Currency (EUR) to Reporting Currency (USD) uses the Current Rate Translation Method: assets and liabilities translate at the balance sheet spot rate, equity at historical rates, and the Cumulative Translation Adjustment (CTA) goes to Other Comprehensive Income (OCI)."
    },
    {
      id: "mcq-bar-09",
      section: "BAR",
      unitId: "bar-stock-comp-leases",
      blueprint: "Area II — Share-Based Compensation (ASC 718)",
      stem:
        "On Jan 1, Year 1, Vanguard Corp. granted 10,000 equity-classified stock options with a grant-date Black-Scholes fair value of $18/option vesting over 3 years of continuous service. By Dec 31, Year 1, market stock volatility rose and option fair value increased to $25/option. Assuming zero forfeitures, what Compensation Expense does Vanguard record in Year 1?",
      options: ["$60,000", "$83,333", "$180,000", "$250,000"],
      answerIndex: 0,
      citation: "ASC 718-10-30-2 & ASC 718-10-35-2",
      explanation:
        "Equity-classified stock options are measured ONCE at Grant-Date Fair Value ($18 × 10,000 = $180,000) and amortized straight-line over the 3-year vesting period ($180,000 / 3 = $60,000 per year). Subsequent changes in fair value are ignored."
    },
    {
      id: "mcq-bar-10",
      section: "BAR",
      unitId: "bar-gasb-gov",
      blueprint: "Area III — State & Local Government (GASB 34)",
      stem:
        "Under GASB 34's 10% and 5% Major Fund quantitative test, which categories of municipal funds are included in the 5% combined denominator AND can be required to report as separate Major Fund columns?",
      options: [
        "Governmental Funds and Internal Service Funds only",
        "Governmental Funds and Enterprise Funds only",
        "General Fund, Special Revenue Funds, and Pension Trust Funds",
        "All Governmental, Proprietary, and Fiduciary Funds"
      ],
      answerIndex: 1,
      citation: "GASB Statement No. 34, Para. 76",
      explanation:
        "The 10%/5% Major Fund criteria apply ONLY to Governmental Funds and Enterprise Funds (General Fund is always major). Internal Service Funds are combined in a single Proprietary column, and Fiduciary Funds are excluded from government-wide statements and major fund testing."
    },

    /* ===================== ISC (10 MCQs) ===================== */
    {
      id: "mcq-isc-01",
      section: "ISC",
      unitId: "isc-blueprint-architecture",
      blueprint: "Area I — IT Governance & Change Management",
      stem:
        "Which segregation-of-duties control best prevents unauthorized or malicious code changes from being deployed into a company's production ERP environment?",
      options: [
        "Granting application developers read-only access to the production source-code repository and restricting production migration rights strictly to independent IT Operations staff upon CAB approval",
        "Requiring developers to review and approve their own pull requests prior to deployment",
        "Using batch hash totals on customer invoice uploads",
        "Running weekly automated penetration scans against the public marketing website"
      ],
      answerIndex: 0,
      citation: "AICPA ISC Blueprint — IT Change Management Controls",
      explanation:
        "Effective SDLC change management strictly separates Software Development (coding in dev/test), Change Approval (CAB/business owner), and Production Promotion (IT Operations/Release Engineering), ensuring developers lack write access to Production."
    },
    {
      id: "mcq-isc-02",
      section: "ISC",
      unitId: "isc-cia-triad",
      blueprint: "Area II — CIA Security Triad & Cryptography",
      stem:
        "An enterprise appends a SHA-256 hash encrypted with the Treasury CFO's private key to all outgoing electronic ACH wire instruction files. Which two CIA & security properties does this digital signature directly enforce?",
      options: [
        "Availability and Confidentiality",
        "Integrity and Non-repudiation",
        "Degaussing and Network Segmentation",
        "Redundancy and Availability"
      ],
      answerIndex: 1,
      citation: "NIST SP 800-53 & Cryptography Principles",
      explanation:
        "A digital signature (digest encrypted by sender's private key) proves the file was not altered in transit (Integrity) and guarantees the sender cannot deny signing it (Authentication & Non-repudiation). It does NOT encrypt the payload for Confidentiality."
    },
    {
      id: "mcq-isc-03",
      section: "ISC",
      unitId: "isc-nist-identify-tiers",
      blueprint: "Area II — NIST Cybersecurity Framework (CSF)",
      stem:
        "In the NIST Cybersecurity Framework, what is the primary management purpose of comparing an entity's 'Current Profile' against its 'Target Profile'?",
      options: [
        "To obtain mandatory federal Tier 4 certification before IPO registration",
        "To identify cybersecurity outcome gaps and prioritize risk-informed remediation investments",
        "To replace financial statement internal controls over financial reporting",
        "To measure hardware depreciation across cloud regions"
      ],
      answerIndex: 1,
      citation: "NIST Cybersecurity Framework (Profiles Section)",
      explanation:
        "Comparing the Current Profile (current security posture) to the Target Profile (desired outcomes aligned to risk appetite and mission) reveals actionable gaps used to prioritize security roadmap budgets."
    },
    {
      id: "mcq-isc-04",
      section: "ISC",
      unitId: "isc-nist-respond-recover",
      blueprint: "Area II — Incident Response Lifecycle",
      stem:
        "An organization's SIEM raises an alert confirming an active ransomware binary encrypting files on a finance file server. According to NIST SP 800-61 incident response best practices, what immediate technical action should occur first during Containment?",
      options: [
        "Reformat the server hard drive immediately and discard memory dumps",
        "Isolate the compromised server from the network while preserving volatile forensic evidence",
        "Notify the public press prior to validating incident scope",
        "Restore backups onto the same network segment without patching the initial entry vector"
      ],
      answerIndex: 1,
      citation: "NIST SP 800-61 Rev. 2 (Containment, Eradication & Recovery)",
      explanation:
        "Immediate network isolation (containment) stops lateral spread across the network while keeping volatile RAM/log evidence intact before root-cause eradication and clean restoration."
    },
    {
      id: "mcq-isc-05",
      section: "ISC",
      unitId: "isc-cis-controls",
      blueprint: "Area II — CIS Critical Security Controls v8",
      stem:
        "Why do CIS Controls #1 (Inventory and Control of Enterprise Assets) and #2 (Inventory and Control of Software Assets) appear first in CIS Critical Security Controls v8?",
      options: [
        "Because asset inventories satisfy SOC 1 Type 1 financial statement assertions automatically",
        "Because an organization cannot effectively configure, monitor, authenticate, or patch hardware and software assets it does not know exist",
        "Because CIS Controls #1 and #2 only apply to Tier 4 government defense contractors",
        "Because they eliminate the need for TLS encryption"
      ],
      answerIndex: 1,
      citation: "CIS Critical Security Controls v8",
      explanation:
        "Complete, actively maintained inventories of unauthorized and authorized hardware/software assets form the foundational prerequisite for vulnerability management, secure configuration, and access control."
    },
    {
      id: "mcq-isc-06",
      section: "ISC",
      unitId: "isc-threats-mitigation",
      blueprint: "Area II — Cyber Threats & Preventive Technical Controls",
      stem:
        "Which secure coding control directly prevents SQL Injection (SQLi) vulnerabilities in a web-based customer portal?",
      options: [
        "Deploying RAID-5 storage arrays",
        "Using parameterized queries (prepared statements) with strict input type validation",
        "Requiring monthly password rotation without MFA",
        "Switching from HTTPS to HTTP inside the corporate DMZ"
      ],
      answerIndex: 1,
      citation: "OWASP Top 10 / NIST Secure Software Development",
      explanation:
        "Parameterized queries strictly separate executable SQL code structure from user-supplied literal parameters, neutralizing embedded SQL commands."
    },
    {
      id: "mcq-isc-07",
      section: "ISC",
      unitId: "isc-data-normalization",
      blueprint: "Area I — Relational Database Normalization",
      stem:
        "A normalized table `OrderLine(OrderID, ItemID, Quantity, VendorID, VendorPhone)` has a composite Primary Key `(OrderID, ItemID)`. Notice `VendorID` depends on `ItemID` (only part of the composite key), and `VendorPhone` depends on `VendorID` (a non-key attribute). Which two normal forms are violated?",
      options: [
        "First Normal Form (1NF) only",
        "Second Normal Form (partial dependency) and Third Normal Form (transitive dependency)",
        "Referential integrity only",
        "Zero normal forms are violated because all attributes are atomic"
      ],
      answerIndex: 1,
      citation: "Relational Database Theory — 1NF, 2NF, 3NF",
      explanation:
        "`VendorID` depending only on `ItemID` (part of composite PK) violates 2NF (partial dependency). `VendorPhone` depending on non-key `VendorID` violates 3NF (transitive dependency)."
    },
    {
      id: "mcq-isc-08",
      section: "ISC",
      unitId: "isc-data-protection",
      blueprint: "Area II — Cryptographic Key Management & PKI",
      stem:
        "In a TLS web session handshake, why does the browser use asymmetric public-key cryptography initially and then switch to symmetric AES cryptography for transferring bulk webpage payloads?",
      options: [
        "Asymmetric encryption cannot secure small session keys",
        "Symmetric encryption is significantly faster and lower-overhead for bulk data once the shared session key is safely exchanged asymmetrically",
        "AES keys do not require confidentiality",
        "Public keys must remain secret on the user's device"
      ],
      answerIndex: 1,
      citation: "NIST SP 800-52 TLS Guidelines",
      explanation:
        "Hybrid cryptosystems combine asymmetric cryptography's safe key exchange/authentication over untrusted networks with symmetric AES's high computational throughput for bulk data encryption."
    },
    {
      id: "mcq-isc-09",
      section: "ISC",
      unitId: "isc-bcdr-resilience",
      blueprint: "Area I/II — Business Continuity & Disaster Recovery",
      stem:
        "A brokerage firm sets a policy requiring core trading engines to resume full execution within 30 minutes of a regional data center failure, with no more than 5 minutes of recent trade history lost. What do 30 minutes and 5 minutes represent respectively?",
      options: [
        "30 min = RPO; 5 min = RTO",
        "30 min = RTO; 5 min = RPO",
        "30 min = MTD; 5 min = ALE",
        "30 min = MTTP; 5 min = SLA"
      ],
      answerIndex: 1,
      citation: "NIST SP 800-34 Contingency Planning",
      explanation:
        "Recovery Time Objective (RTO = 30 min) is the maximum acceptable downtime duration to restore service. Recovery Point Objective (RPO = 5 min) is the maximum tolerable age of lost data determined by backup/replication frequency."
    },
    {
      id: "mcq-isc-10",
      section: "ISC",
      unitId: "isc-soc-engagements",
      blueprint: "Area III — AICPA SOC 1, 2 & 3 Engagements",
      stem:
        "Under the AICPA Trust Services Criteria for a SOC 2 engagement, which criteria category MUST be included in every SOC 2 report, while the remaining four categories are optional based on service commitments?",
      options: ["Privacy", "Processing Integrity", "Security (Common Criteria)", "Confidentiality"],
      answerIndex: 2,
      citation: "AICPA Trust Services Criteria (TSP Section 100)",
      explanation:
        "Security (Common Criteria) is mandatory in every SOC 2 and SOC 3 engagement. Availability, Processing Integrity, Confidentiality, and Privacy may be added selectively depending on scope."
    },

    /* ===================== TCP (10 MCQs) ===================== */
    {
      id: "mcq-tcp-01",
      section: "TCP",
      unitId: "tcp-blueprint-strategy",
      blueprint: "Area I — Individual Tax Planning & NIIT (IRC § 1411)",
      stem:
        "Elena and Marcus file MFJ with Modified AGI of $290,000, consisting of $230,000 in active wages and $60,000 in taxable interest and qualified dividends. Their NIIT MFJ threshold is $250,000. What is their 3.8% Net Investment Income Tax (NIIT)?",
      options: ["$0", "$1,520", "$2,280", "$11,020"],
      answerIndex: 1,
      citation: "IRC § 1411",
      explanation:
        "NIIT = 3.8% × LESSER of (1) Net Investment Income ($60,000) OR (2) MAGI over $250,000 MFJ threshold ($290,000 - $250,000 = $40,000). NIIT = 3.8% × $40,000 = $1,520."
    },
    {
      id: "mcq-tcp-02",
      section: "TCP",
      unitId: "tcp-compensation-iso",
      blueprint: "Area I — Equity Compensation: ISOs (IRC § 422)",
      stem:
        "Two years and four months ago, Jordan was granted 1,000 Incentive Stock Options (ISOs) at a $20/share strike price. Jordan exercised all 1,000 ISOs 14 months ago when stock FMV was $55/share, and sold all shares today for $75/share. For regular tax purposes today, what income does Jordan recognize?",
      options: [
        "$35,000 ordinary income and $20,000 LTCG",
        "$55,000 ordinary income",
        "$55,000 Long-Term Capital Gain",
        "$20,000 Long-Term Capital Gain"
      ],
      answerIndex: 2,
      citation: "IRC § 421(a) & § 422(a)",
      explanation:
        "Jordan met BOTH ISO qualifying holding periods (>2 years from grant AND >1 year from exercise). For regular tax, zero ordinary wage income is ever recognized; the entire ($75 - $20) × 1,000 = $55,000 spread is taxed as Long-Term Capital Gain! (Note: $35,000 was an AMT adjustment in the year of exercise)."
    },
    {
      id: "mcq-tcp-03",
      section: "TCP",
      unitId: "tcp-retirement-planning",
      blueprint: "Area I — Retirement Planning: Self-Employed SEP-IRA",
      stem:
        "Dana is a sole proprietor whose Schedule C net profit is $108,000 and whose self-employment tax is $15,260 (deductible half = $7,630). Assuming no other employees, what is Dana's maximum deductible SEP-IRA contribution (using the 20% effective self-employed rate)?",
      options: ["$20,074", "$21,600", "$25,093", "$27,000"],
      answerIndex: 0,
      citation: "IRC § 404(a)(8) & IRS Pub 560",
      explanation:
        "Net self-employment earnings base = $108,000 - $7,630 (1/2 SE tax) = $100,370. Effective owner SEP limit = 20% × $100,370 = $20,074 (because 25% of [Net SE - SEP] solves to 0.25/1.25 = 20%)."
    },
    {
      id: "mcq-tcp-04",
      section: "TCP",
      unitId: "tcp-amt-planning",
      blueprint: "Area I — Alternative Minimum Tax (Form 6251)",
      stem:
        "When reconciling Regular Taxable Income to Alternative Minimum Taxable Income (AMTI), which item is a permanent exclusion preference added back to AMTI that NEVER generates a future Minimum Tax Credit (MTC) carryforward?",
      options: [
        "Incentive Stock Option (ISO) bargain element upon exercise",
        "Private activity municipal bond interest exempt from regular tax",
        "MACRS vs. ADS depreciation timing difference on business equipment",
        "Completed-contract long-term construction timing deferral"
      ],
      answerIndex: 1,
      citation: "IRC § 53(d)(1)(B) & § 57(a)(5)",
      explanation:
        "Private activity municipal bond interest (not issued for essential gov purposes) is an exclusion preference that increases AMTI permanently and never reverses, so it does not generate an MTC carryforward. Deferral items (ISO spread, MACRS depreciation) do create MTC."
    },
    {
      id: "mcq-tcp-05",
      section: "TCP",
      unitId: "tcp-passive-loss",
      blueprint: "Area I — Passive Activity Losses (IRC § 469(i))",
      stem:
        "Nadia actively participates in a rental residential property that she owns 100% and suffers a $22,000 net rental loss this year. Her Modified AGI before the rental loss is $124,000 (single). Assuming sufficient tax and at-risk basis, how much of the rental loss may Nadia deduct against her W-2 salary?",
      options: ["$0", "$12,000", "$13,000", "$22,000"],
      answerIndex: 2,
      citation: "IRC § 469(i)(3)",
      explanation:
        "Max $25,000 active-participation rental allowance is reduced by 50% of MAGI exceeding $100,000: Reduction = 0.50 × ($124,000 - $100,000) = $12,000. Remaining cap = $25,000 - $12,000 = $13,000. Nadia deducts $13,000 now and suspends $9,000."
    },
    {
      id: "mcq-tcp-06",
      section: "TCP",
      unitId: "tcp-gift-estate-trusts",
      blueprint: "Area I — Wealth Transfer & Fiduciary Taxation",
      stem:
        "During the current year (assuming an $18,000 annual gift tax exclusion), wealthy donor Arthur paid $42,000 directly to a university for his granddaughter's graduate tuition AND gave his granddaughter $18,000 cash for living expenses. What total Taxable Gift (before lifetime exemption) must Arthur report on Form 709?",
      options: ["$0", "$18,000", "$24,000", "$42,000"],
      answerIndex: 0,
      citation: "IRC § 2503(b) & § 2503(e)",
      explanation:
        "Direct tuition payments paid straight to the educational institution qualify for the UNLIMITED § 2503(e) educational exclusion, leaving the full $18,000 annual gift exclusion intact to cover the $18,000 cash gift ($0 taxable gift)."
    },
    {
      id: "mcq-tcp-07",
      section: "TCP",
      unitId: "tcp-1031-property",
      blueprint: "Area IV — Related-Party Loss Rules (IRC § 267)",
      stem:
        "Marcus sold investment land with an adjusted basis of $90,000 to his wholly-owned C corporation (100% owned) for its fair market value of $70,000. One year later, the corporation sold the land to an unrelated third party for $85,000. What gain or loss does the C corporation recognize on the $85,000 resale?",
      options: [
        "$15,000 capital gain",
        "$5,000 capital loss",
        "$0 recognized gain or loss",
        "$20,000 capital gain"
      ],
      answerIndex: 2,
      citation: "IRC § 267(a)(1) & § 267(d)",
      explanation:
        "Marcus's $20,000 loss on sale to his controlled corporation is disallowed under § 267(a)(1). Under § 267(d), the buyer corporation's $15,000 subsequent gain ($85,000 - $70,000 basis) is offset by the previously disallowed $20,000 loss—yielding $0 gain recognized (and unused $5,000 loss disappears permanently)."
    },
    {
      id: "mcq-tcp-08",
      section: "TCP",
      unitId: "tcp-351-reorgs",
      blueprint: "Area II/III — Corporate Formation Liabilities (§ 357(c))",
      stem:
        "In a valid § 351 incorporation, Priya transfers a warehouse (Adjusted Basis $110,000, FMV $250,000) subject to a $145,000 business mortgage assumed by NewCorp solely in exchange for 100% of NewCorp common stock. What gain does Priya recognize and what is her stock basis?",
      options: [
        "Recognized Gain $0; Stock Basis $0",
        "Recognized Gain $35,000; Stock Basis $0",
        "Recognized Gain $140,000; Stock Basis $110,000",
        "Recognized Gain $35,000; Stock Basis $35,000"
      ],
      answerIndex: 1,
      citation: "IRC § 357(c) & § 358(a)",
      explanation:
        "Because the liability assumed ($145,000) exceeds the adjusted basis of assets transferred ($110,000), Priya recognizes gain under § 357(c) equal to $145,000 - $110,000 = $35,000. Stock Basis = Basis given ($110,000) - Debt assumed ($145,000) + Gain recognized ($35,000) = $0."
    },
    {
      id: "mcq-tcp-09",
      section: "TCP",
      unitId: "tcp-redemptions-entity",
      blueprint: "Area III — Stock Redemptions & Attribution (IRC §§ 302 / 318)",
      stem:
        "OakCorp has 100 voting shares outstanding: Father owns 40 shares, Daughter owns 30 shares, and Father's Sister owns 30 shares. OakCorp redeems all 40 of Father's shares. After the redemption, considering § 318 family attribution, what percentage of OakCorp voting stock does Father constructively own?",
      options: ["0%", "40%", "50%", "100%"],
      answerIndex: 2,
      citation: "IRC § 318(a)(1) & § 302(b)",
      explanation:
        "After redeeming Father's 40 shares, 60 shares remain outstanding (30 owned by Daughter, 30 by Father's Sister). Under § 318(a)(1), a taxpayer constructively owns shares owned by Spouse, Children, Parents, and Grandchildren — NEVER siblings! Thus Father owns Daughter's 30 shares / 60 total shares = 50% constructively (failing <50% vote for § 302(b)(2)!)."
    },
    {
      id: "mcq-tcp-10",
      section: "TCP",
      unitId: "tcp-international-gilti",
      blueprint: "Area II — International Tax Compliance (GILTI § 951A)",
      stem:
        "USCorp (a domestic C corporation) owns 100% of ForeignCo, a CFC with $400,000 of Net Tested Income and $1,000,000 in Qualified Business Asset Investment (QBAI), zero tested interest expense, and zero foreign taxes paid. Ignoring FX and § 250 modifications, what is USCorp's gross GILTI inclusion under § 951A before the § 250 deduction?",
      options: ["$100,000", "$150,000", "$300,000", "$400,000"],
      answerIndex: 2,
      citation: "IRC § 951A(b)(1)–(2)",
      explanation:
        "Net Deemed Tangible Income Return = 10% × QBAI ($1,000,000) = $100,000. Gross GILTI inclusion = Net CFC Tested Income ($400,000) - $100,000 = $300,000. (As a C Corp, USCorp then receives a 50% § 250 deduction = $150,000 net taxable)."
    },

    /* ===================== EXPANDED FAR BANK (+40 MCQs = 50 FAR) ===================== */
    {
      id: "mcq-far-11",
      section: "FAR",
      unitId: "far-conceptual-framework",
      blueprint: "Area I — Conceptual Framework & Financial Reporting",
      stem:
        "Under ASC 205-40 (Going Concern), when evaluating whether substantial doubt exists about an entity's ability to continue as a going concern, management must look forward over what time horizon?",
      options: [
        "12 months from the balance sheet date",
        "One year after the date the financial statements are issued (or available to be issued)",
        "The longer of 12 months from fiscal year-end or the entity's normal operating cycle",
        "24 months after the auditor's report date"
      ],
      answerIndex: 1,
      citation: "ASC 205-40-50-1",
      explanation:
        "ASC 205-40 requires management to evaluate substantial doubt within one year after the date the financial statements are issued (or within one year after the date they are available to be issued for nonpublic entities)—NOT simply 12 months from the balance sheet date."
    },
    {
      id: "mcq-far-12",
      section: "FAR",
      unitId: "far-conceptual-framework",
      blueprint: "Area I — Accounting Changes & Error Corrections (ASC 250)",
      stem:
        "During Year 3, Beacon Co. changed its method of depreciating factory machinery from double-declining balance to straight-line because management concluded straight-line better reflects the pattern of consumption of economic benefits. How should Beacon Co. report this change in Year 3?",
      options: [
        "Retrospectively by restating all prior-period financial statements presented",
        "Prospectively as a change in accounting estimate effected by a change in accounting principle",
        "As a prior-period adjustment to beginning Year 3 Retained Earnings, net of tax",
        "As a cumulative-effect line item inside Year 3 Other Comprehensive Income"
      ],
      answerIndex: 1,
      citation: "ASC 250-10-45-18",
      explanation:
        "Under ASC 250, a change in depreciation, amortization, or depletion method is accounted for as a change in accounting estimate effected by a change in accounting principle and is applied prospectively (current and future periods only)."
    },
    {
      id: "mcq-far-13",
      section: "FAR",
      unitId: "far-conceptual-framework",
      blueprint: "Area I — Discontinued Operations (ASC 205-20)",
      stem:
        "In Year 2, Summit Corp. committed to a formal plan to sell its entire European retail division, representing a strategic shift with a major effect on operations. The division had an operating loss of $300,000 in Year 2, and its carrying value of $1,800,000 exceeded its fair value less costs to sell of $1,450,000 at Dec 31, Year 2. Assuming a 20% tax rate, what discontinued operations loss is reported on Summit's Year 2 income statement?",
      options: [
        "$240,000",
        "$280,000",
        "$520,000",
        "$650,000"
      ],
      answerIndex: 2,
      citation: "ASC 205-20-45-3",
      explanation:
        "Discontinued operations includes both the Year 2 operating loss ($300,000) and the impairment write-down to FV less costs to sell ($1,800,000 - $1,450,000 = $350,000), totaling $650,000 pre-tax. Net of 20% tax: $650,000 × (1 - 0.20) = $520,000."
    },
    {
      id: "mcq-far-14",
      section: "FAR",
      unitId: "far-conceptual-framework",
      blueprint: "Area I — Conceptual Framework (SFAC No. 8)",
      stem:
        "Under FASB Concepts Statement No. 8, which characteristic is classified as an enhancing qualitative characteristic rather than a fundamental qualitative characteristic?",
      options: [
        "Neutrality",
        "Materiality",
        "Completeness",
        "Verifiability"
      ],
      answerIndex: 3,
      citation: "SFAC No. 8, Chapter 3 (QC19–QC34)",
      explanation:
        "Comparability, verifiability, timeliness, and understandability are the four enhancing qualitative characteristics. Neutrality and completeness are ingredients of faithful representation; materiality is an entity-specific aspect of relevance."
    },
    {
      id: "mcq-far-15",
      section: "FAR",
      unitId: "far-cash-flows",
      blueprint: "Area I — Statement of Cash Flows (ASC 230)",
      stem:
        "Under ASC 230, how should restricted cash and restricted cash equivalents be presented on the Statement of Cash Flows?",
      options: [
        "Excluded from ending cash and shown only as an investing activity outflow",
        "Included with cash and cash equivalents when reconciling beginning-of-period and end-of-period total cash on the statement of cash flows",
        "Reported as a separate financing activity line item",
        "Disclosed only in the supplemental noncash investing and financing schedule"
      ],
      answerIndex: 1,
      citation: "ASC 230-10-45-4 (ASU 2016-18)",
      explanation:
        "ASU 2016-18 requires the Statement of Cash Flows to explain the change during the period in the total of cash, cash equivalents, AND amounts generally described as restricted cash or restricted cash equivalents."
    },
    {
      id: "mcq-far-16",
      section: "FAR",
      unitId: "far-cash-flows",
      blueprint: "Area I — Statement of Cash Flows (ASC 230)",
      stem:
        "During Year 1, Pine Corp. paid $85,000 in cash dividends to common shareholders, paid $42,000 in bond interest, received $18,000 in dividends from an equity investment, and acquired a warehouse by issuing a $500,000 long-term mortgage note directly to the seller. What net cash outflow from financing activities should Pine report for Year 1?",
      options: [
        "$85,000",
        "$127,000",
        "$585,000",
        "$67,000"
      ],
      answerIndex: 0,
      citation: "ASC 230-10-45-15 & 50-3",
      explanation:
        "Cash dividends paid ($85,000) are a financing outflow. Bond interest paid ($42,000) and dividends received ($18,000) are operating cash flows under US GAAP. Acquiring a warehouse via a seller mortgage note is a noncash investing and financing activity disclosed separately."
    },
    {
      id: "mcq-far-17",
      section: "FAR",
      unitId: "far-cash-flows",
      blueprint: "Area I — Statement of Cash Flows (ASC 230)",
      stem:
        "Under the direct method of reporting operating cash flows, a company reports Cost of Goods Sold of $620,000, an increase in Merchandise Inventory of $45,000, and an increase in Accounts Payable to suppliers of $30,000. What is cash paid to suppliers?",
      options: [
        "$605,000",
        "$635,000",
        "$665,000",
        "$695,000"
      ],
      answerIndex: 1,
      citation: "ASC 230-10-45-25",
      explanation:
        "Purchases = COGS ($620,000) + Increase in Inventory ($45,000) = $665,000. Cash Paid to Suppliers = Purchases ($665,000) - Increase in A/P ($30,000) = $635,000."
    },
    {
      id: "mcq-far-18",
      section: "FAR",
      unitId: "far-cash-flows",
      blueprint: "Area I — Statement of Cash Flows (ASC 230)",
      stem:
        "When reconciling Net Income to Net Cash Provided by Operating Activities under the indirect method, how should amortization of a bond discount and a loss on the sale of machinery be treated?",
      options: [
        "Both are subtracted from Net Income",
        "Amortization of bond discount is added; loss on sale is subtracted",
        "Both are added back to Net Income",
        "Amortization of bond discount is subtracted; loss on sale is added"
      ],
      answerIndex: 2,
      citation: "ASC 230-10-45-28",
      explanation:
        "Amortization of a bond discount increases interest expense above cash interest paid (noncash expense -> add back). A loss on sale of machinery reduced Net Income without reducing operating cash -> add back."
    },
    {
      id: "mcq-far-19",
      section: "FAR",
      unitId: "far-revenue-asc606",
      blueprint: "Area III — Revenue Recognition (ASC 606)",
      stem:
        "CloudCore sells a software license and 2 years of post-contract support together for a bundled price of $180,000. Standalone selling prices are $150,000 for the functional IP license (delivered immediately on Jan 1, Year 1) and $50,000 for the support (delivered evenly over 24 months). How much revenue should CloudCore recognize in Year 1?",
      options: [
        "$90,000",
        "$135,000",
        "$157,500",
        "$180,000"
      ],
      answerIndex: 2,
      citation: "ASC 606-10-32-28",
      explanation:
        "Total SSP = $150k + $50k = $200k. Allocation: License = 75% × $180k = $135,000 (recognized immediately at point in time). Support = 25% × $180k = $45,000 over 2 years ($22,500 in Year 1). Year 1 total revenue = $135,000 + $22,500 = $157,500."
    },
    {
      id: "mcq-far-20",
      section: "FAR",
      unitId: "far-revenue-asc606",
      blueprint: "Area III — Revenue Recognition (ASC 606)",
      stem:
        "Under ASC 606, an entity recognizes revenue over time rather than at a point in time if any of three criteria are met. Which of the following satisfies one of those criteria?",
      options: [
        "The customer has signed a noncancelable contract and paid a 20% nonrefundable deposit",
        "The entity's performance creates an asset with no alternative use to the entity, and the entity has an enforceable right to payment for performance completed to date",
        "The entity has transferred legal title of standardized inventory held in its warehouse",
        "The entity can reliably estimate the total cost to complete the contract"
      ],
      answerIndex: 1,
      citation: "ASC 606-10-25-27",
      explanation:
        "Over-time recognition applies if: (1) customer simultaneously receives and consumes benefits, (2) customer controls the asset as it is created/enhanced, or (3) asset has no alternative use to the entity AND the entity has an enforceable right to payment for performance completed to date."
    },
    {
      id: "mcq-far-21",
      section: "FAR",
      unitId: "far-revenue-asc606",
      blueprint: "Area III — Revenue Recognition (ASC 606)",
      stem:
        "An online travel marketplace arranges hotel stays between travelers and independent hotels. The hotels set room pricing and bear inventory risk and fulfillment responsibility. A traveler pays $1,200 through the platform; the platform keeps a $180 fee and remits $1,020 to the hotel. What revenue should the platform recognize?",
      options: [
        "$1,200 gross revenue and $1,020 cost of sales",
        "$180 net commission revenue",
        "$1,020 net revenue",
        "$0 until the hotel pays an annual rebate"
      ],
      answerIndex: 1,
      citation: "ASC 606-10-55-36 to 55-39",
      explanation:
        "Because the platform does not control the hotel room before it is transferred to the customer (the hotel bears fulfillment and pricing control), the platform is an agent and recognizes only its $180 net commission."
    },
    {
      id: "mcq-far-22",
      section: "FAR",
      unitId: "far-revenue-asc606",
      blueprint: "Area III — Variable Consideration (ASC 606)",
      stem:
        "Under ASC 606, when a construction contract includes a $100,000 performance bonus for completing a bridge early (binary outcome: earned or not earned), how should the contractor estimate and include the variable consideration?",
      options: [
        "Always exclude variable bonuses until cash is physically collected",
        "Use the most likely amount method and include it only to the extent it is probable that a significant revenue reversal will not occur",
        "Always include 50% of the bonus using straight-line probability",
        "Record the full $100,000 in Other Comprehensive Income until completion"
      ],
      answerIndex: 1,
      citation: "ASC 606-10-32-8 & 32-11",
      explanation:
        "For binary outcomes (achieved or not), the most likely amount method is typically most predictive, and variable consideration is constrained—included only to the extent it is probable that a significant reversal of cumulative revenue will not occur."
    },
    {
      id: "mcq-far-23",
      section: "FAR",
      unitId: "far-inventory-cecl",
      blueprint: "Area II — Inventory Measurement (ASC 330)",
      stem:
        "Vanguard Retail uses the LIFO inventory cost flow assumption. At year-end, Item X has Historical Cost = $48, Replacement Cost = $39, Estimated Selling Price = $55, Disposal Costs = $5, and Normal Profit Margin = $8. Under Lower of Cost or Market (LCM), at what amount per unit should Item X be valued?",
      options: [
        "$39",
        "$42",
        "$48",
        "$50"
      ],
      answerIndex: 1,
      citation: "ASC 330-10-35-1C",
      explanation:
        "LIFO and retail methods use LCM (not LCNRV). Ceiling (NRV) = $55 - $5 = $50. Floor (NRV - Normal Profit) = $50 - $8 = $42. Replacement cost ($39) falls below the floor, so Market = middle of ($50, $39, $42) = $42. Lower of Cost ($48) or Market ($42) = $42."
    },
    {
      id: "mcq-far-24",
      section: "FAR",
      unitId: "far-inventory-cecl",
      blueprint: "Area II — Inventory Cost Inclusion & Consignment (ASC 330)",
      stem:
        "On Dec 31, Year 1, Harbor Mfg. counted $400,000 of goods in its warehouse. Excluded from that count were: (1) $35,000 of goods shipped FOB Shipping Point by a vendor on Dec 30 (arriving Jan 4), (2) $28,000 of Harbor's goods held on consignment by a dealer, and (3) $22,000 of goods Harbor sold FOB Destination on Dec 31 (arriving Jan 3). What is Harbor's correct Dec 31 inventory?",
      options: [
        "$435,000",
        "$463,000",
        "$485,000",
        "$457,000"
      ],
      answerIndex: 2,
      citation: "ASC 330-10-30",
      explanation:
        "Start with $400,000 warehouse count. Add $35,000 in transit purchased FOB Shipping Point (Harbor owns upon shipment), $28,000 out on consignment (still owned by consignor Harbor), and $22,000 sold FOB Destination still in transit on Dec 31 (title passes Jan 3) = $485,000."
    },
    {
      id: "mcq-far-25",
      section: "FAR",
      unitId: "far-inventory-cecl",
      blueprint: "Area II — Credit Losses / CECL (ASC 326)",
      stem:
        "On March 15, Year 2, a company collects $7,500 cash from a customer whose account receivable had previously been written off as uncollectible in Year 1 under the allowance method (ASC 326). What is the net effect of this recovery on total assets and Year 2 net income?",
      options: [
        "Total assets increase by $7,500; Year 2 net income increases by $7,500",
        "Total assets are unchanged; Year 2 net income is unchanged",
        "Total assets increase by $7,500; Year 2 net income is unchanged",
        "Total assets are unchanged; Year 2 net income increases by $7,500"
      ],
      answerIndex: 1,
      citation: "ASC 326-20-35",
      explanation:
        "Recovery reverses the write-off (Dr. A/R $7,500 / Cr. Allowance for Credit Losses $7,500) and records cash (Dr. Cash $7,500 / Cr. A/R $7,500). Cash increases by $7,500 and net A/R decreases by $7,500—leaving both total assets and net income unchanged."
    },
    {
      id: "mcq-far-26",
      section: "FAR",
      unitId: "far-inventory-cecl",
      blueprint: "Area II — Credit Losses / CECL (ASC 326)",
      stem:
        "At Dec 31, Year 2, Delta Corp. has gross Accounts Receivable of $900,000 and an unadjusted credit balance in Allowance for Credit Losses of $6,000. Based on an aging schedule incorporating historical loss rates and reasonable economic forecasts, Delta estimates expected lifetime credit losses of $31,000. What Credit Loss Expense should Delta record for Year 2?",
      options: [
        "$25,000",
        "$31,000",
        "$37,000",
        "$6,000"
      ],
      answerIndex: 0,
      citation: "ASC 326-20-30-1",
      explanation:
        "Under the balance-sheet aging approach, required ending Allowance is $31,000. Since the unadjusted credit balance is already $6,000, the Year 2 Credit Loss Expense adjustment is $31,000 - $6,000 = $25,000."
    },
    {
      id: "mcq-far-27",
      section: "FAR",
      unitId: "far-ppe-impairment",
      blueprint: "Area II — Property, Plant & Equipment (ASC 360)",
      stem:
        "Metro Logistics purchased a parcel of land for $600,000 to build a new distribution center. It paid $18,000 in title search and legal fees, $45,000 to demolish an existing dilapidated structure on the lot, and received $7,000 from selling scrap materials salvaged from the demolition. What total cost should Metro capitalize to the Land account?",
      options: [
        "$618,000",
        "$656,000",
        "$663,000",
        "$600,000"
      ],
      answerIndex: 1,
      citation: "ASC 360-10-30",
      explanation:
        "All costs to get land ready for its intended use are capitalized to Land: $600,000 purchase + $18,000 title/legal + $45,000 demolition - $7,000 salvage proceeds = $656,000."
    },
    {
      id: "mcq-far-28",
      section: "FAR",
      unitId: "far-ppe-impairment",
      blueprint: "Area II — Interest Capitalization (ASC 835-20)",
      stem:
        "During Year 1, Oakwood Co. constructed a warehouse for its own use with weighted-average accumulated expenditures (WAAE) of $1,500,000. Oakwood took out a specific $1,000,000 construction loan at 8% and had $2,000,000 of general debt at a 6% weighted-average rate. Actual total interest incurred in Year 1 was $200,000. How much interest should Oakwood capitalize?",
      options: [
        "$80,000",
        "$90,000",
        "$110,000",
        "$120,000"
      ],
      answerIndex: 2,
      citation: "ASC 835-20-30-3",
      explanation:
        "Avoidable interest = ($1,000,000 specific × 8% = $80,000) + ($500,000 excess WAAE × 6% general = $30,000) = $110,000. Capitalize lesser of avoidable ($110,000) and actual ($200,000) = $110,000."
    },
    {
      id: "mcq-far-29",
      section: "FAR",
      unitId: "far-ppe-impairment",
      blueprint: "Area II — Nonmonetary Exchanges (ASC 845)",
      stem:
        "In a nonmonetary exchange lacking commercial substance, Alpha Co. traded a machine (Carrying Value $60,000, Fair Value $80,000) and received $10,000 cash plus a similar machine worth $70,000. What gain must Alpha Co. recognize on this exchange?",
      options: [
        "$0",
        "$2,500",
        "$10,000",
        "$20,000"
      ],
      answerIndex: 1,
      citation: "ASC 845-10-30-6",
      explanation:
        "When boot received ($10,000) is less than 25% of total consideration ($10k / $80k = 12.5%) in an exchange lacking commercial substance, recognize a pro-rata portion of the $20,000 realized gain: $20,000 × ($10,000 / $80,000) = $2,500."
    },
    {
      id: "mcq-far-30",
      section: "FAR",
      unitId: "far-ppe-impairment",
      blueprint: "Area II — Long-Lived Asset Impairment (ASC 360)",
      stem:
        "An asset held for sale (no longer depreciated) had a carrying value of $320,000, fair value of $290,000, and estimated costs to sell of $15,000 at Dec 31, Year 1. In Year 2, fair value rose to $340,000 with $15,000 costs to sell. What carrying amount is reported at Dec 31, Year 2?",
      options: [
        "$275,000",
        "$320,000",
        "$325,000",
        "$340,000"
      ],
      answerIndex: 1,
      citation: "ASC 360-10-35-40",
      explanation:
        "Held-for-sale assets are measured at lower of carrying value or FV less costs to sell ($290k - $15k = $275k in Y1 -> $45k impairment loss). Subsequent recoveries CAN be recognized up to—but not exceeding—the cumulative impairment loss previously recognized ($320,000 max)."
    },
    {
      id: "mcq-far-31",
      section: "FAR",
      unitId: "far-investments-equity",
      blueprint: "Area II — Debt Investments (ASC 320)",
      stem:
        "On Jan 1, Year 1, Crestview Co. purchased Available-for-Sale (AFS) debt securities at par for $200,000. At Dec 31, Year 1, the fair value was $214,000 (no credit losses). Where should the $14,000 unrealized holding gain be reported?",
      options: [
        "Net income on the Year 1 income statement",
        "Other Comprehensive Income (OCI) for Year 1 and Accumulated OCI on the balance sheet",
        "Deferred revenue until the bonds are sold",
        "Ignored under amortized cost accounting"
      ],
      answerIndex: 1,
      citation: "ASC 320-10-35-1",
      explanation:
        "Unrealized holding gains and losses on AFS debt securities (not due to credit loss) are reported in Other Comprehensive Income (OCI) until realized."
    },
    {
      id: "mcq-far-32",
      section: "FAR",
      unitId: "far-investments-equity",
      blueprint: "Area II — Equity Investments Without Significant Influence (ASC 321)",
      stem:
        "Cedar Inc. holds a 4% common stock investment in a publicly traded supplier (no significant influence). During Year 1, Cedar received $6,000 in cash dividends, and the fair value of the shares declined by $18,000. What is the net impact on Cedar's Year 1 pre-tax income?",
      options: [
        "+$6,000",
        "-$12,000",
        "-$18,000",
        "$0 (unrealized loss goes to OCI)"
      ],
      answerIndex: 1,
      citation: "ASC 321-10-35-1",
      explanation:
        "Under ASC 321, equity investments without significant influence are measured at FVTNI—both dividends (+$6,000) and unrealized holding gains/losses (-$18,000) flow directly through Net Income, yielding -$12,000 net impact."
    },
    {
      id: "mcq-far-33",
      section: "FAR",
      unitId: "far-investments-equity",
      blueprint: "Area II — Equity Method Goodwill & Excess Depreciation (ASC 323)",
      stem:
        "On Jan 1, Year 1, River Corp. paid $500,000 for 30% of Valley Inc., giving River significant influence. At acquisition, Valley's net assets had a book value of $1,200,000 and fair value of $1,400,000 (the $200,000 excess was attributable to equipment with a 5-year remaining life). Valley earned $100,000 and paid $20,000 in dividends in Year 1. What is River's Year 1 equity in earnings of Valley?",
      options: [
        "$18,000",
        "$24,000",
        "$30,000",
        "$12,000"
      ],
      answerIndex: 0,
      citation: "ASC 323-10-35-13",
      explanation:
        "Share of NI = 30% × $100,000 = $30,000. Excess FV step-up attributable to River = 30% × $200,000 = $60,000, amortized over 5 years = $12,000/yr reduction. Equity in earnings = $30,000 - $12,000 = $18,000 (dividends reduce the investment account, not earnings)."
    },
    {
      id: "mcq-far-34",
      section: "FAR",
      unitId: "far-investments-equity",
      blueprint: "Area II — Transition to Equity Method (ASC 323)",
      stem:
        "On Jan 1, Year 1, Mason Co. owned 10% of Slate Inc. (carrying value and fair value = $90,000, accounted for under ASC 321). On Jan 1, Year 2, Mason purchased an additional 20% for $210,000, gaining significant influence. How does Mason account for this transition?",
      options: [
        "Retrospectively restate Year 1 as if the equity method had always been applied",
        "Prospectively add the $210,000 cost to the existing $90,000 carrying basis for a $300,000 initial equity-method balance",
        "Write the original 10% down to historical cost through Retained Earnings",
        "Recognize $210,000 as goodwill immediately in Year 2 Net Income"
      ],
      answerIndex: 1,
      citation: "ASC 323-10-35-33 (ASU 2016-07)",
      explanation:
        "ASU 2016-07 eliminated retroactive step-by-step restatement when qualifying for the equity method. The investor adopts the equity method prospectively by adding the new cost to the existing carrying amount."
    },
    {
      id: "mcq-far-35",
      section: "FAR",
      unitId: "far-leases-asc842",
      blueprint: "Area III — Leases: Classification Criteria (ASC 842)",
      stem:
        "Under ASC 842, which of the following conditions by itself requires a lessee to classify a 4-year equipment lease as a Finance Lease rather than an Operating Lease?",
      options: [
        "The present value of the lease payments equals 65% of the equipment's fair value",
        "The equipment has an expected useful life of 10 years and title reverts to the lessor at Year 4",
        "The equipment is custom-engineered for the lessee and has no alternative use to the lessor at lease end",
        "The lease contains a renewal option that is NOT reasonably certain to be exercised"
      ],
      answerIndex: 2,
      citation: "ASC 842-10-25-2",
      explanation:
        "Under the OWNES criteria (Ownership transfer, Written purchase option reasonably certain, Net PV substantially all [~90%], Economic life major part [~75%], Specialized asset with no alternative use), a specialized asset with no alternative use to the lessor mandates Finance Lease classification."
    },
    {
      id: "mcq-far-36",
      section: "FAR",
      unitId: "far-leases-asc842",
      blueprint: "Area III — Operating Lease Expense & ROU Amortization (ASC 842)",
      stem:
        "On Jan 1, Year 1, a lessee enters an operating lease with 5 annual year-end payments of $50,000 and an 8% discount rate (PV = $199,635; no IDC or incentives). What is the Year 1 total lease expense and Year 1 ROU asset amortization?",
      options: [
        "Lease Expense $50,000; ROU Amortization $34,029",
        "Lease Expense $15,971; ROU Amortization $39,927",
        "Lease Expense $50,000; ROU Amortization $39,927",
        "Lease Expense $55,898; ROU Amortization $39,927"
      ],
      answerIndex: 0,
      citation: "ASC 842-20-25-6",
      explanation:
        "Operating leases recognize a single straight-line lease expense ($50,000/yr). Interest on the lease liability = 8% × $199,635 = $15,971. ROU amortization is the plug: Straight-line lease expense ($50,000) - Interest ($15,971) = $34,029."
    },
    {
      id: "mcq-far-37",
      section: "FAR",
      unitId: "far-leases-asc842",
      blueprint: "Area III — Short-Term Lease Exception (ASC 842)",
      stem:
        "A lessee signs a 10-month warehouse lease with no purchase option and elects the ASC 842 short-term lease practical expedient. How does the lessee account for this lease?",
      options: [
        "Recognize both an ROU asset and a lease liability on the balance sheet at PV",
        "Do not recognize an ROU asset or lease liability; recognize lease payments as expense on a straight-line basis over the 10-month term",
        "Capitalize the payments as leasehold improvements",
        "Only expense payments when cash is paid regardless of payment timing"
      ],
      answerIndex: 1,
      citation: "ASC 842-20-25-2",
      explanation:
        "For leases with a term of 12 months or less (and no purchase option reasonably certain of exercise), a lessee may elect not to recognize ROU assets and lease liabilities, recognizing lease cost straight-line over the lease term."
    },
    {
      id: "mcq-far-38",
      section: "FAR",
      unitId: "far-leases-asc842",
      blueprint: "Area III — Sale-Leaseback Transactions (ASC 842)",
      stem:
        "Seller-lessee sells a building (Carrying Value $700,000, Fair Value $900,000) for $900,000 cash and simultaneously leases it back for 5 years under an operating lease (control transfers under ASC 606). What gain should Seller-lessee recognize at the transaction date?",
      options: [
        "$0 (must defer entire $200,000 over 5 years)",
        "$200,000 recognized immediately in full",
        "$100,000 recognized immediately and $100,000 deferred",
        "Recognized only as an adjustment to OCI"
      ],
      answerIndex: 1,
      citation: "ASC 842-40-25-4",
      explanation:
        "Under ASC 842, when a sale-leaseback qualifies as a sale under ASC 606 and occurs at fair value, the seller-lessee recognizes the full gain ($900,000 - $700,000 = $200,000) immediately at the sale date."
    },
    {
      id: "mcq-far-39",
      section: "FAR",
      unitId: "far-bonds-equity",
      blueprint: "Area II — Bond Issuance Costs & Extinguishment (ASC 835 / 470)",
      stem:
        "On Jan 1, Year 1, Sterling Co. issued $1,000,000 face value bonds at 98 and paid $12,000 in direct bond underwriting/issuance costs. On the Jan 1, Year 1 balance sheet, what is the net carrying amount of the bond liability under ASC 835-30?",
      options: [
        "$968,000",
        "$980,000",
        "$992,000",
        "$1,000,000"
      ],
      answerIndex: 0,
      citation: "ASC 835-30-45-1A",
      explanation:
        "Under ASU 2015-03 (ASC 835-30), debt issuance costs are presented as a direct deduction from the carrying amount of the related debt liability (contra-liability), just like a discount: $980,000 - $12,000 = $968,000."
    },
    {
      id: "mcq-far-40",
      section: "FAR",
      unitId: "far-bonds-equity",
      blueprint: "Area II — Early Extinguishment of Debt (ASC 470-50)",
      stem:
        "Three years before maturity, Cobalt Corp. retired $500,000 face value bonds at 103 ($515,000). On the retirement date, the bonds had an unamortized premium of $22,000 and unamortized bond issue costs of $4,000. What gain or loss on extinguishment must Cobalt recognize?",
      options: [
        "$15,000 loss",
        "$3,000 gain",
        "$11,000 gain",
        "$7,000 loss"
      ],
      answerIndex: 1,
      citation: "ASC 470-50-40-2",
      explanation:
        "Net Carrying Value = Face ($500,000) + Unamortized Premium ($22,000) - Unamortized Issue Costs ($4,000) = $518,000. Because Carrying Value ($518,000) exceeds Reacquisition Price ($515,000), Cobalt recognizes a $3,000 gain."
    },
    {
      id: "mcq-far-41",
      section: "FAR",
      unitId: "far-bonds-equity",
      blueprint: "Area II — Treasury Stock Cost Method (ASC 505-30)",
      stem:
        "Granite Inc. repurchased 1,000 shares of its $1 par common stock for $25 per share (Cost Method; APIC—Treasury Stock balance was $0). Later, Granite reissued 400 of those treasury shares for $21 per share. How does Granite record the $1,600 shortfall on reissuance?",
      options: [
        "Debit Loss on Treasury Stock (Income Statement) $1,600",
        "Debit Retained Earnings $1,600",
        "Debit Common Stock $400 and APIC—Common $1,200",
        "Credit APIC—Treasury Stock $1,600"
      ],
      answerIndex: 1,
      citation: "ASC 505-30-30-8",
      explanation:
        "Corporations never recognize income statement gains or losses on their own stock. Reissuing treasury stock below cost ($21 vs. $25 × 400 = $1,600 shortfall) debits APIC—Treasury Stock to the extent available ($0 here), with any remainder debited to Retained Earnings ($1,600)."
    },
    {
      id: "mcq-far-42",
      section: "FAR",
      unitId: "far-bonds-equity",
      blueprint: "Area II — Small vs. Large Stock Dividends (ASC 505-20)",
      stem:
        "On Oct 1, Orion Corp. (with 100,000 shares of $2 par common stock outstanding) declared a 10% stock dividend when the stock's fair market value was $18 per share. By what amount does Orion's total Retained Earnings decrease?",
      options: [
        "$0 (memo entry only)",
        "$20,000",
        "$180,000",
        "$160,000"
      ],
      answerIndex: 2,
      citation: "ASC 505-20-30-3",
      explanation:
        "A stock dividend under 20%–25% is a small stock dividend and is capitalized at Fair Value: 10% × 100,000 = 10,000 shares × $18 FMV = $180,000 debited to Retained Earnings (Total Stockholders' Equity stays unchanged)."
    },
    {
      id: "mcq-far-43",
      section: "FAR",
      unitId: "far-income-taxes",
      blueprint: "Area III — Temporary vs. Permanent Differences (ASC 740)",
      stem:
        "Which of the following items creates a permanent difference rather than a temporary difference when reconciling GAAP pre-tax income to taxable income?",
      options: [
        "Accrued product warranty expense deductible only when cash claims are paid",
        "Prepaid rent collected in advance and taxed upon cash receipt",
        "Proceeds from a key-executive life insurance policy upon the executive's death (company is beneficiary)",
        "MACRS accelerated tax depreciation exceeding straight-line GAAP depreciation"
      ],
      answerIndex: 2,
      citation: "ASC 740-10-25",
      explanation:
        "Life insurance death benefit proceeds (where the company is beneficiary and premiums were nondeductible) are permanently excluded from taxable income and never reverse—creating no DTA or DTL."
    },
    {
      id: "mcq-far-44",
      section: "FAR",
      unitId: "far-income-taxes",
      blueprint: "Area III — Enacted Tax Rate Changes (ASC 740)",
      stem:
        "At Dec 31, Year 1, Linden Corp. has $200,000 of cumulative taxable temporary differences (resulting in a DTL of $42,000 at the existing 21% rate). On Dec 20, Year 1, Congress enacted a new corporate tax rate of 25% effective Jan 1, Year 2 (when the differences will reverse). How does Linden adjust its DTL in Year 1?",
      options: [
        "Wait until Jan 1, Year 2, to remeasure the DTL",
        "Increase DTL by $8,000 and increase Year 1 Income Tax Expense by $8,000",
        "Increase DTL by $8,000 and charge Retained Earnings as a prior-period adjustment",
        "Record the $8,000 adjustment inside Other Comprehensive Income"
      ],
      answerIndex: 1,
      citation: "ASC 740-10-35-4",
      explanation:
        "Under ASC 740, DTA/DTL balances are remeasured in the period the new tax rate is ENACTED (Year 1) using the rate expected to apply when differences reverse (25% × $200k = $50,000, up $8,000), with the adjustment recognized in Income Tax Expense from continuing operations."
    },
    {
      id: "mcq-far-45",
      section: "FAR",
      unitId: "far-income-taxes",
      blueprint: "Area III — DTA Valuation Allowance (ASC 740)",
      stem:
        "At Year 1 end, Atlas Inc. has a $100,000 gross Deferred Tax Asset and determines it is more likely than not (>50% likelihood) that 40% of the DTA will NOT be realized. Assuming zero beginning valuation allowance and no DTLs, what is the net balance sheet DTA and impact on Year 1 tax expense?",
      options: [
        "Net DTA $40,000 (noncurrent); increases tax expense by $60,000",
        "Net DTA $60,000 (noncurrent); increases tax expense by $40,000",
        "Net DTA $60,000 (current); reduces tax expense by $40,000",
        "Net DTA $100,000 (noncurrent); valuation allowance disclosed only in footnotes"
      ],
      answerIndex: 1,
      citation: "ASC 740-10-30-5 & 45-4",
      explanation:
        "A $40,000 Valuation Allowance (40% × $100,000) reduces the net DTA to $60,000 (classified entirely as noncurrent under ASU 2015-17) and increases Year 1 Income Tax Expense by $40,000."
    },
    {
      id: "mcq-far-46",
      section: "FAR",
      unitId: "far-income-taxes",
      blueprint: "Area III — Uncertain Tax Positions (ASC 740-10-25)",
      stem:
        "Under the ASC 740 two-step model for uncertain tax positions, when may an entity recognize any tax benefit from an uncertain tax position?",
      options: [
        "Only when the IRS issues a final closing agreement",
        "When it is more likely than not (>50%) that the position will be sustained upon examination based on its technical merits",
        "Whenever the tax position has at least a 20% realistic possibility of success",
        "Only if the entity faces zero risk of IRS audit"
      ],
      answerIndex: 1,
      citation: "ASC 740-10-25-6",
      explanation:
        "Step 1 (Recognition) requires a 'more-likely-than-not' (>50%) likelihood of sustaining the position upon audit assuming full knowledge by taxing authorities. Step 2 (Measurement) records the largest amount with >50% cumulative probability."
    },
    {
      id: "mcq-far-47",
      section: "FAR",
      unitId: "far-nfp-gov",
      blueprint: "Area II/III — Not-for-Profit Net Assets (ASC 958)",
      stem:
        "In Year 1, the Board of Trustees of Civic Museum (a nongovernmental NFP) voted to set aside $250,000 of unrestricted operating surplus as an internal endowment to fund future exhibits. How should this $250,000 be classified on the Statement of Financial Position?",
      options: [
        "Net Assets With Donor Restrictions",
        "Net Assets Without Donor Restrictions (with board-designated disclosure)",
        "Temporarily Restricted Liability",
        "Restricted Fiduciary Fund Balance"
      ],
      answerIndex: 1,
      citation: "ASC 958-210-45-9",
      explanation:
        "Only external DONORS can impose restrictions. Internal board designations remain classified under Net Assets Without Donor Restrictions (with amounts/purposes disclosed in notes or on the face)."
    },
    {
      id: "mcq-far-48",
      section: "FAR",
      unitId: "far-nfp-gov",
      blueprint: "Area II/III — NFP Contributed Services (ASC 958-605)",
      stem:
        "A CPA volunteered 40 hours to perform the annual financial statement audit (standard billing rate $200/hr) for a local NFP shelter, which otherwise would have had to hire an outside CPA firm. Simultaneously, 10 community volunteers spent 100 hours serving meals (value $20/hr). What contributed services revenue should the NFP recognize?",
      options: [
        "$0",
        "$2,000",
        "$8,000",
        "$10,000"
      ],
      answerIndex: 2,
      citation: "ASC 958-605-25-16",
      explanation:
        "Contributed services are recognized only if they create/enhance nonfinancial assets OR require specialized skills, are provided by individuals with those skills, and would typically need to be purchased. Only the CPA audit ($8,000) qualifies; general meal serving ($2,000) does not."
    },
    {
      id: "mcq-far-49",
      section: "FAR",
      unitId: "far-nfp-gov",
      blueprint: "Area III — Governmental Fund Accounting (GASB)",
      stem:
        "During the fiscal year, Pineville City's General Fund levied and collected $3,200,000 in property taxes, received $450,000 in unrestricted state grants, transferred $150,000 to the Debt Service Fund, and issued $2,000,000 of long-term bonds (proceeds deposited into Capital Projects Fund). What total General Fund REVENUES should Pineville report under modified accrual?",
      options: [
        "$3,200,000",
        "$3,650,000",
        "$5,650,000",
        "$3,500,000"
      ],
      answerIndex: 1,
      citation: "GASB Codification 1600",
      explanation:
        "General Fund revenues = $3,200,000 property taxes + $450,000 state grants = $3,650,000. Transfers out are Other Financing Uses; bond proceeds in Capital Projects Fund are Other Financing Sources in that fund."
    },
    {
      id: "mcq-far-50",
      section: "FAR",
      unitId: "far-nfp-gov",
      blueprint: "Area III — Governmental Fund Categories (GASB)",
      stem:
        "Which of the following municipal funds uses the full accrual basis of accounting and the economic resources measurement focus?",
      options: [
        "Special Revenue Fund",
        "Capital Projects Fund",
        "Enterprise Fund (Municipal Water Utility)",
        "Permanent Fund"
      ],
      answerIndex: 2,
      citation: "GASB Statement No. 34",
      explanation:
        "Proprietary funds (Enterprise and Internal Service) and Fiduciary funds use full accrual + economic resources. The five governmental funds (General, Special Revenue, Capital Projects, Debt Service, Permanent) use modified accrual + current financial resources."
    },

    /* ===================== EXPANDED AUD BANK (+40 MCQs = 50 AUD) ===================== */
    {
      id: "mcq-aud-11",
      section: "AUD",
      unitId: "aud-ethics-independence",
      blueprint: "Area I — AICPA Code of Professional Conduct",
      stem:
        "Under the AICPA Code of Professional Conduct, which of the following nonattest services performed for a nonissuer audit client would impair the CPA firm's independence even if the client designates a competent individual to oversee the service?",
      options: [
        "Preparing the client's federal corporate income tax return",
        "Assisting with formatting footnote disclosures from client-approved trial balances",
        "Authorizing vendor wire payments and having custody of client cash accounts",
        "Providing advisory recommendations on internal control improvements"
      ],
      answerIndex: 2,
      citation: "AICPA ET § 1.295.030",
      explanation:
        "A member may NEVER assume management responsibilities—such as authorizing transactions or having custody of client assets—even if client management attempts to oversee the service."
    },
    {
      id: "mcq-aud-12",
      section: "AUD",
      unitId: "aud-ethics-independence",
      blueprint: "Area I — Sarbanes-Oxley Act & PCAOB Rules",
      stem:
        "Under Sarbanes-Oxley Act Section 203 and SEC/PCAOB rules, how often must the lead audit partner and the engagement quality reviewer (concurring partner) rotate off an issuer audit engagement?",
      options: [
        "Every 3 years, with a 2-year cooling-off period",
        "Every 5 years, with a 5-year cooling-off period",
        "Every 7 years, with a 2-year cooling-off period",
        "Only when the audit committee requests rotation"
      ],
      answerIndex: 1,
      citation: "SOX § 203 / SEC Rule 2-01(c)(6)",
      explanation:
        "For SEC issuers, the lead (and concurring/engagement quality) audit partner must rotate after 5 consecutive years and is subject to a 5-year cooling-off period."
    },
    {
      id: "mcq-aud-13",
      section: "AUD",
      unitId: "aud-ethics-independence",
      blueprint: "Area I — Contingent Fees & Commissions (ET § 1.510 / § 1.520)",
      stem:
        "A CPA firm is engaged to perform a compilation (with no independence disclosure) and an annual financial statement audit for Harbor Corp. Which fee arrangement is strictly prohibited by the AICPA Code of Professional Conduct?",
      options: [
        "A fixed annual audit fee plus reimbursement for travel expenses",
        "A fee contingent upon Harbor Corp. securing a $5,000,000 bank loan using the audited statements",
        "An hourly billing arrangement for audit fieldwork",
        "A contingent fee for representing an unrelated non-attest client in an IRS examination"
      ],
      answerIndex: 1,
      citation: "AICPA ET § 1.510.001",
      explanation:
        "A CPA is strictly prohibited from accepting a contingent fee for any attest client (audit, review, examination, or compilation where independence is not disclosed). IRS examinations/refund claims for non-attest clients are permitted."
    },
    {
      id: "mcq-aud-14",
      section: "AUD",
      unitId: "aud-ethics-independence",
      blueprint: "Area I — Preconditions & Engagement Letters (AU-C 210)",
      stem:
        "Before accepting an initial audit engagement of a nonissuer, what should the successor auditor do regarding the predecessor auditor?",
      options: [
        "Review the predecessor's audit documentation without notifying the client",
        "Request the prospective client's permission to make inquiries of the predecessor auditor regarding integrity of management and reasons for the change",
        "Accept the engagement first and contact the predecessor during year-end wrap-up",
        "Obtain a copy of the predecessor's engagement letter only"
      ],
      answerIndex: 1,
      citation: "AU-C 210.11",
      explanation:
        "Because of client confidentiality, the successor auditor must obtain the prospective client's permission before inquiring of the predecessor auditor—and must make those inquiries BEFORE accepting the engagement."
    },
    {
      id: "mcq-aud-15",
      section: "AUD",
      unitId: "aud-audit-risk",
      blueprint: "Area II — Audit Risk Model (AU-C 200 / 315)",
      stem:
        "An auditor sets acceptable Audit Risk (AR) at 4%, assesses Inherent Risk (IR) at 80%, and assesses Control Risk (CR) at 50%. What level of Detection Risk (DR) is implied?",
      options: [
        "1.6%",
        "10.0%",
        "40.0%",
        "6.4%"
      ],
      answerIndex: 1,
      citation: "AU-C 200.A40",
      explanation:
        "RMM = IR × CR = 0.80 × 0.50 = 0.40 (40%). Detection Risk = AR / RMM = 0.04 / 0.40 = 0.10 (10.0%)."
    },
    {
      id: "mcq-aud-16",
      section: "AUD",
      unitId: "aud-audit-risk",
      blueprint: "Area II — Materiality & Performance Materiality (AU-C 320)",
      stem:
        "Why does an auditor establish Performance Materiality at an amount lower than overall materiality for the financial statements as a whole?",
      options: [
        "To reduce to an appropriately low level the probability that the aggregate of uncorrected and undetected misstatements exceeds overall materiality",
        "To eliminate detection risk entirely on cash and accounts receivable",
        "To satisfy PCAOB rules requiring materiality to equal 1% of revenue",
        "To avoid having to communicate uncorrected misstatements to those charged with governance"
      ],
      answerIndex: 0,
      citation: "AU-C 320.09",
      explanation:
        "Performance materiality provides a safety buffer so that individual immaterial misstatements across multiple accounts do not aggregate above overall financial statement materiality."
    },
    {
      id: "mcq-aud-17",
      section: "AUD",
      unitId: "aud-audit-risk",
      blueprint: "Area II — Fraud Risk Factors (AU-C 240)",
      stem:
        "Under AU-C 240 (Consideration of Fraud), which of the following risks must the auditor ALWAYS presume to exist on every financial statement audit unless documented reasons explain why it is not applicable?",
      options: [
        "Misappropriation of petty cash by warehouse clerks",
        "Improper revenue recognition",
        "Falsification of payroll timecards",
        "Kickbacks in capital equipment purchasing"
      ],
      answerIndex: 1,
      citation: "AU-C 240.26",
      explanation:
        "AU-C 240 requires the auditor to presume that improper revenue recognition is a fraud risk on every audit (and always evaluate management override of controls as a significant risk)."
    },
    {
      id: "mcq-aud-18",
      section: "AUD",
      unitId: "aud-audit-risk",
      blueprint: "Area II — Inverse Relationship of RMM and Detection Risk",
      stem:
        "If an auditor reduces the assessed level of Control Risk for inventory after performing successful tests of controls, how does that affect the acceptable Detection Risk and planned substantive testing?",
      options: [
        "Acceptable Detection Risk decreases, requiring more persuasive substantive testing at year-end",
        "Acceptable Detection Risk increases, allowing less extensive substantive testing or interim testing",
        "Audit Risk automatically increases above acceptable limits",
        "Inherent Risk must be lowered by an equal percentage"
      ],
      answerIndex: 1,
      citation: "AU-C 330",
      explanation:
        "RMM and acceptable Detection Risk have an inverse relationship. Lowering Control Risk lowers RMM, which allows a higher acceptable Detection Risk (less persuasive/smaller substantive tests)."
    },
    {
      id: "mcq-aud-19",
      section: "AUD",
      unitId: "aud-coso-internal-control",
      blueprint: "Area II — COSO Internal Control Framework",
      stem:
        "During a walkthrough, an auditor learns that the CFO routinely overrides purchase-order approval limits without documenting business reasons or informing the Audit Committee. Which COSO component is most fundamentally compromised?",
      options: [
        "Control Environment",
        "Monitoring Activities",
        "Control Activities",
        "Risk Assessment"
      ],
      answerIndex: 0,
      citation: "COSO Internal Control Framework — Principle 1 & 2",
      explanation:
        "Management override and lack of board oversight indicate a breakdown in tone at the top and ethical values—the Control Environment, which underpins all other COSO components."
    },
    {
      id: "mcq-aud-20",
      section: "AUD",
      unitId: "aud-coso-internal-control",
      blueprint: "Area II — Communicating Control Deficiencies (AU-C 265)",
      stem:
        "During an audit of a nonissuer, the auditor identifies a Significant Deficiency and a Material Weakness in internal control over financial reporting. To whom and in what form must the auditor communicate them?",
      options: [
        "Orally to management only, unless fraud is suspected",
        "In writing to management and those charged with governance",
        "In a separate paragraph inside the unmodified audit opinion on the nonissuer's financial statements",
        "Only if the client asks for a management letter"
      ],
      answerIndex: 1,
      citation: "AU-C 265.11–12",
      explanation:
        "Under AU-C 265, both significant deficiencies and material weaknesses must be communicated IN WRITING to management and those charged with governance (typically within 60 days after report release)."
    },
    {
      id: "mcq-aud-21",
      section: "AUD",
      unitId: "aud-coso-internal-control",
      blueprint: "Area II — Segregation of Duties",
      stem:
        "Which combination of duties assigned to a single accounts receivable clerk represents the most severe segregation-of-duties deficiency?",
      options: [
        "Opening customer mail payments and preparing the daily bank deposit slip",
        "Posting customer cash receipts to the A/R subsidiary ledger AND having authority to approve and write off bad debt accounts",
        "Reviewing monthly aging reports and mailing customer billing statements",
        "Reconciling the A/R subsidiary ledger to the general ledger control account only"
      ],
      answerIndex: 1,
      citation: "AU-C 315 / COSO Control Activities",
      explanation:
        "Pairing record-keeping (posting cash receipts) with authorization (approving write-offs) allows the employee to steal cash payments and conceal the theft by writing off the customer's balance."
    },
    {
      id: "mcq-aud-22",
      section: "AUD",
      unitId: "aud-coso-internal-control",
      blueprint: "Area II — Control Deficiency Severity (AU-C 265)",
      stem:
        "What distinguishes a Material Weakness from a Significant Deficiency under AU-C 265?",
      options: [
        "A material weakness involves a reasonable possibility that a material misstatement will not be prevented or detected and corrected on a timely basis",
        "A material weakness always involves intentional management fraud",
        "A significant deficiency must be reported to the SEC within 4 business days",
        "A material weakness applies only to IT general controls, not manual controls"
      ],
      answerIndex: 0,
      citation: "AU-C 265.07",
      explanation:
        "A material weakness exists when there is a reasonable possibility that a MATERIAL misstatement of the financial statements will not be prevented, or detected and corrected, on a timely basis. A significant deficiency is less severe yet important enough to merit governance attention."
    },
    {
      id: "mcq-aud-23",
      section: "AUD",
      unitId: "aud-integrated-soc",
      blueprint: "Area II/III — Integrated Audits (PCAOB AS 2201)",
      stem:
        "In an integrated audit of an SEC issuer's financial statements and ICFR under PCAOB AS 2201, what opinion must the auditor issue on ICFR if one or more material weaknesses exist at year-end?",
      options: [
        "Qualified opinion ('except for' the material weakness)",
        "Unmodified opinion with an Explanatory Paragraph",
        "Adverse opinion on ICFR",
        "Disclaimer of opinion on the financial statements"
      ],
      answerIndex: 2,
      citation: "PCAOB AS 2201.90",
      explanation:
        "Under AS 2201, an auditor CANNOT issue a qualified opinion on ICFR. The presence of one or more uncorrected material weaknesses at year-end requires an ADVERSE opinion on ICFR."
    },
    {
      id: "mcq-aud-24",
      section: "AUD",
      unitId: "aud-integrated-soc",
      blueprint: "Area II/III — Service Organizations (AU-C 402)",
      stem:
        "Which report provides a user auditor with evidence about both the suitability of design AND the operating effectiveness of a payroll service organization's controls over financial reporting throughout the year?",
      options: [
        "SOC 1 Type 1 Report",
        "SOC 1 Type 2 Report",
        "SOC 2 Type 1 Report",
        "SOC 3 General-Use Report"
      ],
      answerIndex: 1,
      citation: "AU-C 402.16",
      explanation:
        "SOC 1 addresses controls relevant to user entities' ICFR, and Type 2 tests operating effectiveness over a specified period of time (Type 1 tests design/implementation only at a point in time)."
    },
    {
      id: "mcq-aud-25",
      section: "AUD",
      unitId: "aud-integrated-soc",
      blueprint: "Area II/III — Using the Work of Internal Auditors (AU-C 610)",
      stem:
        "When an external auditor uses internal auditors to provide direct assistance on the audit, which task may the external auditor NOT assign to internal auditors?",
      options: [
        "Counting petty cash under the external auditor's supervision",
        "Making significant audit judgments such as assessing risks of material misstatement or evaluating significant accounting estimates",
        "Tracing a sample of shipping documents to sales invoices",
        "Preparing routine bank confirmation tracking schedules"
      ],
      answerIndex: 1,
      citation: "AU-C 610.29",
      explanation:
        "The external auditor has sole responsibility for the audit opinion and may not delegate significant judgments (materiality, risk assessment, evaluating estimates, or deciding audit opinion modifications) to internal auditors."
    },
    {
      id: "mcq-aud-26",
      section: "AUD",
      unitId: "aud-integrated-soc",
      blueprint: "Area II/III — IT General Controls vs. Application Controls",
      stem:
        "Which of the following is an example of an IT Application Control rather than an IT General Control (ITGC)?",
      options: [
        "Requiring peer review and formal migration approval before moving ERP code to production",
        "Automated three-way match edit check blocking vendor invoice payment if PO quantity differs from receiving report quantity",
        "Quarterly user access recertification for database administrators",
        "Nightly off-site encrypted backups of the general ledger server"
      ],
      answerIndex: 1,
      citation: "AU-C 315 / PCAOB AS 2201",
      explanation:
        "Application controls operate at the business-process/transaction level (input/processing/output edit checks like three-way match). Change management, access provisioning, and backups are ITGCs."
    },
    {
      id: "mcq-aud-27",
      section: "AUD",
      unitId: "aud-evidence-assertions",
      blueprint: "Area III — Assertions & Directional Testing (AU-C 500)",
      stem:
        "To test the COMPLETENESS assertion for recorded Accounts Payable at year-end, which audit procedure provides the most relevant evidence?",
      options: [
        "Vouching recorded A/P ledger balances back to vendor invoices",
        "Confirming zero-balance or small-balance vendors with major purchase volume and searching for unrecorded liabilities via subsequent cash disbursements",
        "Checking mathematical accuracy of the A/P trial balance",
        "Inspecting client-prepared purchase order logs only"
      ],
      answerIndex: 1,
      citation: "AU-C 315 / AU-C 500",
      explanation:
        "Completeness (understatement) requires testing from source events/subsequent payments TO the accounting records—such as examining post-year-end cash disbursements and unmatched receiving reports for unrecorded liabilities."
    },
    {
      id: "mcq-aud-28",
      section: "AUD",
      unitId: "aud-evidence-assertions",
      blueprint: "Area III — Reliability Hierarchy of Audit Evidence (AU-C 500)",
      stem:
        "Which of the following forms of audit evidence is generally considered the MOST reliable?",
      options: [
        "Oral inquiry of the client's controller regarding inventory obsolescence",
        "A faxed copy of a vendor invoice provided by the client's accounting clerk",
        "A bank confirmation sent directly by the financial institution to the CPA firm",
        "Pre-numbered internal receiving reports prepared by warehouse staff"
      ],
      answerIndex: 2,
      citation: "AU-C 500.A31",
      explanation:
        "Evidence obtained directly by the auditor from an independent external source (such as a direct bank confirmation) is more reliable than internal documents, copies, or oral management inquiries."
    },
    {
      id: "mcq-aud-29",
      section: "AUD",
      unitId: "aud-evidence-assertions",
      blueprint: "Area III — Substantive Analytical Procedures (AU-C 520)",
      stem:
        "During which phase(s) of a financial statement audit are analytical procedures REQUIRED under AICPA auditing standards?",
      options: [
        "Risk assessment (planning) and overall review near the end of the audit",
        "Substantive testing phase only",
        "Risk assessment phase only",
        "Overall review phase only"
      ],
      answerIndex: 0,
      citation: "AU-C 315.06 & AU-C 520.06",
      explanation:
        "Analytical procedures are mandatory during planning (risk assessment) and near the end of the audit (overall conclusion/review), while substantive analytical procedures during fieldwork are optional."
    },
    {
      id: "mcq-aud-30",
      section: "AUD",
      unitId: "aud-evidence-assertions",
      blueprint: "Area III — Specialist Reliance (AU-C 620)",
      stem:
        "An auditor engages an independent actuary (auditor's specialist) to evaluate a client's pension liability and issues an unmodified audit opinion. How should the auditor's report refer to the specialist?",
      options: [
        "Identify the specialist by name and obtain the specialist's written consent",
        "Do NOT refer to the specialist in an unmodified auditor's report, because doing so might imply divided responsibility",
        "Include an Emphasis-of-Matter paragraph describing the specialist's credentials",
        "Issue a qualified opinion referencing the specialist's scope"
      ],
      answerIndex: 1,
      citation: "AU-C 620.14",
      explanation:
        "An auditor must NOT refer to the work of an auditor's specialist in an unmodified report unless required by law/regulation, as it could be misunderstood as a qualification or division of responsibility."
    },
    {
      id: "mcq-aud-31",
      section: "AUD",
      unitId: "aud-substantive-procedures",
      blueprint: "Area III — External Confirmations (AU-C 505)",
      stem:
        "When may an auditor use negative accounts receivable confirmations as the SOLE substantive procedure to address an assessed risk of material misstatement?",
      options: [
        "Whenever the client requests lower audit fees",
        "Only when RMM is low, there is a large number of small homogeneous balances, a very low exception rate is expected, and recipients are not expected to disregard requests",
        "Whenever accounts receivable has a high risk of fraud",
        "Never—negative confirmations are prohibited under AU-C 505"
      ],
      answerIndex: 1,
      citation: "AU-C 505.15",
      explanation:
        "Negative confirmations provide less persuasive evidence and may be used as the sole substantive procedure ONLY when all four conditions are met: low RMM, many small homogeneous accounts, very low expected exception rate, and no reason to expect recipients will ignore them."
    },
    {
      id: "mcq-aud-32",
      section: "AUD",
      unitId: "aud-substantive-procedures",
      blueprint: "Area III — Subsequent Events (AU-C 560)",
      stem:
        "On Jan 22, Year 2 (after Dec 31, Year 1 year-end, before the Feb 15 report date), a major customer whose Dec 31 A/R balance was $200,000 filed for bankruptcy after suffering months of deteriorating financial condition in Year 1. How should this event be treated in Year 1 statements?",
      options: [
        "Recognize/adjust the Dec 31, Year 1 Allowance for Credit Losses (Type I recognized subsequent event)",
        "Disclose in footnotes only without adjusting Year 1 numbers (Type II event)",
        "Ignore completely until Year 2 financial statements",
        "Restate Year 0 comparative financial statements"
      ],
      answerIndex: 0,
      citation: "AU-C 560 / ASC 855-10-25-1",
      explanation:
        "A customer bankruptcy resulting from deteriorating financial condition that existed at the balance sheet date is a Type I subsequent event requiring financial statement adjustment (contrast with a post-year-end warehouse fire, which is Type II disclosure only)."
    },
    {
      id: "mcq-aud-33",
      section: "AUD",
      unitId: "aud-substantive-procedures",
      blueprint: "Area III — Bank Cut-Off Statement & Kiting Detection",
      stem:
        "An auditor reviewing a client's year-end bank transfer schedule notices a check drawn on Bank A dated Dec 30 and deposited in Bank B on Dec 31, recorded in the cash disbursements journal on Jan 2 and in cash receipts on Dec 31. Which fraud scheme does this pattern indicate?",
      options: [
        "Lapping",
        "Check kiting",
        "Channel stuffing",
        "Skimming"
      ],
      answerIndex: 1,
      citation: "AU-C 500 / Cash Cycle Procedures",
      explanation:
        "Recording the receipt in Bank B on Dec 31 while delaying the disbursement in Bank A until Jan 2 overstates total year-end cash—the hallmark of check kiting."
    },
    {
      id: "mcq-aud-34",
      section: "AUD",
      unitId: "aud-substantive-procedures",
      blueprint: "Area III — Written Representations (AU-C 580)",
      stem:
        "What date should the management representation letter bear, and what happens if the CEO and CFO refuse to sign it?",
      options: [
        "Dated as of the balance sheet date; issue a qualified opinion",
        "Dated as near as practicable to, but not after, the date of the auditor's report; refusal requires a disclaimer of opinion or withdrawal",
        "Dated 30 days after report issuance; issue an Emphasis-of-Matter paragraph",
        "Dated as of engagement letter acceptance; no impact on audit opinion"
      ],
      answerIndex: 1,
      citation: "AU-C 580.20 & 580.26",
      explanation:
        "The representation letter must be dated as near as practicable to (and not after) the auditor's report date. Management's refusal to provide written representations creates a severe scope limitation requiring a disclaimer of opinion or withdrawal."
    },
    {
      id: "mcq-aud-35",
      section: "AUD",
      unitId: "aud-audit-sampling",
      blueprint: "Area III — Attribute Sampling Evaluation (AU-C 530)",
      stem:
        "In a test of controls, an auditor sets a 5% tolerable deviation rate. Sample results yield a 3% sample deviation rate and a 6.5% upper deviation rate (including allowance for sampling risk). What should the auditor conclude?",
      options: [
        "Rely on the control because the 3% sample rate is below 5%",
        "Do not rely on the control as planned; increase assessed control risk and expand substantive testing",
        "Lower the allowance for sampling risk retroactively",
        "Issue an adverse opinion on the financial statements immediately"
      ],
      answerIndex: 1,
      citation: "AU-C 530.14",
      explanation:
        "In attribute sampling, compare the UPPER deviation rate (6.5%)—not the raw sample rate (3%)—to the tolerable deviation rate (5%). Because 6.5% > 5%, the auditor cannot rely on the control as planned."
    },
    {
      id: "mcq-aud-36",
      section: "AUD",
      unitId: "aud-audit-sampling",
      blueprint: "Area III — Monetary Unit Sampling (MUS)",
      stem:
        "Which of the following is a primary advantage of Monetary Unit Sampling (Probability-Proportional-to-Size) in substantive testing of Accounts Receivable?",
      options: [
        "It efficiently detects understated and zero-balance accounts",
        "Each dollar has an equal chance of selection, so larger-dollar balances are automatically stratified and selected with higher probability",
        "It requires no estimate of population book value",
        "It works best when high misstatement rates are expected"
      ],
      answerIndex: 1,
      citation: "AU-C 530 / AICPA Audit Sampling Guide",
      explanation:
        "MUS automatically stratifies by selecting higher-dollar items proportionally, making it ideal for overstatement testing (existence) when few misstatements are expected. Zero/negative balances require separate testing."
    },
    {
      id: "mcq-aud-37",
      section: "AUD",
      unitId: "aud-audit-sampling",
      blueprint: "Area III — Sampling Risk: Beta vs. Alpha Risk",
      stem:
        "Which sampling risk directly threatens audit EFFECTIVENESS (causing the auditor to fail to detect a material misstatement) rather than audit efficiency?",
      options: [
        "Risk of assessing control risk too high",
        "Risk of incorrect rejection",
        "Risk of incorrect acceptance",
        "Nonsampling bias from fatigue"
      ],
      answerIndex: 2,
      citation: "AU-C 530.05",
      explanation:
        "Risk of incorrect acceptance (beta risk in substantive testing) and risk of assessing control risk too low threaten audit EFFECTIVENESS because the auditor wrongly concludes an account is fairly stated or a control is effective."
    },
    {
      id: "mcq-aud-38",
      section: "AUD",
      unitId: "aud-audit-sampling",
      blueprint: "Area III — Sample Size Drivers in Substantive Variables Sampling",
      stem:
        "Holding all other factors constant, how does a DECREASE in Tolerable Misstatement affect the required substantive sample size?",
      options: [
        "Increases required sample size",
        "Decreases required sample size",
        "Has no effect on required sample size",
        "Only changes the sampling interval if attributes are tested"
      ],
      answerIndex: 0,
      citation: "AU-C 530.A13",
      explanation:
        "Tolerable misstatement has an inverse relationship with sample size: demanding tighter precision (lower tolerable misstatement) requires a LARGER sample size."
    },
    {
      id: "mcq-aud-39",
      section: "AUD",
      unitId: "aud-unmodified-reports",
      blueprint: "Area IV — Unmodified Auditor's Report (AU-C 700)",
      stem:
        "In an unmodified auditor's report on the financial statements of a nonissuer under AU-C 700 (SAS 134+), where does the 'Opinion' section appear?",
      options: [
        "At the very end, right above the firm's signature",
        "First section of the report, immediately following the report title and addressee",
        "Immediately after the Auditor's Responsibilities section",
        "Inside the Basis for Opinion section"
      ],
      answerIndex: 1,
      citation: "AU-C 700.22",
      explanation:
        "Under AU-C 700 (SAS 134), the Opinion section MUST appear first, followed by Basis for Opinion, Key Audit Matters (if engaged), Responsibilities of Management, and Auditor's Responsibilities."
    },
    {
      id: "mcq-aud-40",
      section: "AUD",
      unitId: "aud-unmodified-reports",
      blueprint: "Area IV — Critical Audit Matters (PCAOB AS 3101)",
      stem:
        "Under PCAOB AS 3101, what defines a Critical Audit Matter (CAM) that must be communicated in the auditor's report of an SEC issuer?",
      options: [
        "Any routine cash reconciliation item reviewed by a staff accountant",
        "Any matter communicated (or required to be communicated) to the audit committee that relates to accounts/disclosures material to the financial statements and involved especially challenging, subjective, or complex auditor judgment",
        "Only illegal acts committed by senior executives",
        "Only going-concern uncertainties"
      ],
      answerIndex: 1,
      citation: "PCAOB AS 3101.11",
      explanation:
        "A CAM is any matter communicated/required to be communicated to the audit committee that relates to material accounts or disclosures AND involved especially challenging, subjective, or complex auditor judgment."
    },
    {
      id: "mcq-aud-41",
      section: "AUD",
      unitId: "aud-unmodified-reports",
      blueprint: "Area IV — Emphasis-of-Matter vs. Other-Matter Paragraphs (AU-C 706)",
      stem:
        "When an auditor wishes to draw users' attention to a matter that is NOT presented or disclosed in the financial statements (for example, a restriction on use of the report or prior-period statements audited by a predecessor auditor), which paragraph should the auditor include?",
      options: [
        "Emphasis-of-Matter paragraph",
        "Other-Matter paragraph",
        "Basis for Qualified Opinion paragraph",
        "Key Audit Matter paragraph automatically"
      ],
      answerIndex: 1,
      citation: "AU-C 706.07–08",
      explanation:
        "Emphasis-of-Matter (EOM) highlights matters ALREADY appropriately presented/disclosed in the financial statements. Other-Matter (OM) highlights matters NOT in the financial statements that are relevant to users' understanding of the audit or report."
    },
    {
      id: "mcq-aud-42",
      section: "AUD",
      unitId: "aud-unmodified-reports",
      blueprint: "Area IV — Going Concern Reporting (AU-C 570)",
      stem:
        "An auditor concludes substantial doubt exists about a nonissuer's ability to continue as a going concern for a reasonable period of time, and management provides adequate footnote disclosure. What opinion and report section are appropriate?",
      options: [
        "Qualified opinion with Basis for Qualified Opinion",
        "Unmodified opinion with a separate section titled 'Substantial Doubt About the Entity's Ability to Continue as a Going Concern'",
        "Adverse opinion",
        "Disclaimer of opinion"
      ],
      answerIndex: 1,
      citation: "AU-C 570.24",
      explanation:
        "When substantial doubt exists AND management's footnote disclosures are adequate, the auditor issues an UNMODIFIED opinion and includes a separate dedicated section titled 'Substantial Doubt About the Entity's Ability to Continue as a Going Concern'."
    },
    {
      id: "mcq-aud-43",
      section: "AUD",
      unitId: "aud-modified-reports",
      blueprint: "Area IV — Modified Audit Opinions (AU-C 705)",
      stem:
        "Which combination of underlying issue and pervasiveness requires the auditor to issue an ADVERSE opinion?",
      options: [
        "Inability to obtain sufficient appropriate audit evidence that is material but not pervasive",
        "Inability to obtain sufficient appropriate audit evidence that is both material and pervasive",
        "Material misstatement (GAAP departure) that is both material AND pervasive",
        "Material misstatement (GAAP departure) that is material but not pervasive"
      ],
      answerIndex: 2,
      citation: "AU-C 705.08",
      explanation:
        "Material + Pervasive GAAP departure = Adverse opinion. Material + Pervasive scope limitation = Disclaimer of opinion. Material (not pervasive) of either type = Qualified opinion."
    },
    {
      id: "mcq-aud-44",
      section: "AUD",
      unitId: "aud-modified-reports",
      blueprint: "Area IV — Scope Limitation & Disclaimer (AU-C 705)",
      stem:
        "An auditor was unable to observe physical inventory (45% of total assets) or satisfy inventory existence via alternative procedures, and concluded the possible effects are both material and pervasive. Which opinion should be issued?",
      options: [
        "Qualified opinion",
        "Adverse opinion",
        "Disclaimer of opinion",
        "Unmodified opinion with Other-Matter paragraph"
      ],
      answerIndex: 2,
      citation: "AU-C 705.09",
      explanation:
        "An inability to obtain sufficient appropriate audit evidence (scope limitation) whose possible effects are material AND pervasive requires a Disclaimer of Opinion."
    },
    {
      id: "mcq-aud-45",
      section: "AUD",
      unitId: "aud-modified-reports",
      blueprint: "Area IV — Piecemeal Opinions Prohibited (AU-C 705)",
      stem:
        "When an auditor issues a Disclaimer of Opinion on the financial statements as a whole, may the auditor simultaneously include an unmodified opinion on Cash in the same report because Cash was fully audited?",
      options: [
        "Yes, if disclosed in an Other-Matter paragraph",
        "No—expressing an unmodified opinion on individual elements when issuing an adverse or disclaimer on the statements as a whole is prohibited (piecemeal opinions are barred)",
        "Yes, for nonissuers only",
        "Yes, provided management signs a waiver"
      ],
      answerIndex: 1,
      citation: "AU-C 705.16",
      explanation:
        "AU-C 705 prohibits piecemeal opinions—an unmodified opinion on a single element or account cannot accompany an adverse opinion or disclaimer of opinion on the financial statements taken as a whole."
    },
    {
      id: "mcq-aud-46",
      section: "AUD",
      unitId: "aud-modified-reports",
      blueprint: "Area IV — Dual Dating vs. Reissuing Report Date (AU-C 560)",
      stem:
        "After the original Feb 15 report date (before report release), the auditor learns of a Feb 22 legal settlement requiring footnote disclosure only. If the auditor wishes to limit subsequent-events responsibility solely to that settlement, how should the auditor date the report?",
      options: [
        "Keep Feb 15 only without mentioning Feb 22",
        "Dual-date the report: 'February 15, Year 2, except for Note 14, as to which the date is February 22, Year 2'",
        "Extend the entire report date to February 22 without performing other subsequent events procedures",
        "Issue a qualified opinion"
      ],
      answerIndex: 1,
      citation: "AU-C 560.13",
      explanation:
        "Dual dating limits the auditor's subsequent events responsibility for the later date exclusively to the specific event noted (otherwise using the single later date requires extending all subsequent events procedures to Feb 22)."
    },
    {
      id: "mcq-aud-47",
      section: "AUD",
      unitId: "aud-ssars-ssae",
      blueprint: "Area IV — SSARS Compilation vs. Preparation (AR-C 70 / 80)",
      stem:
        "Which statement accurately contrasts a SSARS Preparation engagement (AR-C 70) with a SSARS Compilation engagement (AR-C 80)?",
      options: [
        "Preparation requires a formal written report signed by the CPA; Compilation does not",
        "Preparation is a nonattest engagement requiring no independence and no report (only 'no assurance is provided' on each page); Compilation requires a formal report and disclosure if independence is impaired",
        "Both require the CPA to verify independence and send bank confirmations",
        "Both provide limited (negative) assurance"
      ],
      answerIndex: 1,
      citation: "AR-C 70 & AR-C 80",
      explanation:
        "Preparation (AR-C 70) is a nonattest service: independence is not required, no report is issued, and each page states 'No assurance is provided'. Compilation (AR-C 80) requires a formal report and requires disclosing lack of independence if not independent."
    },
    {
      id: "mcq-aud-48",
      section: "AUD",
      unitId: "aud-ssars-ssae",
      blueprint: "Area IV — SSARS Review Engagements (AR-C 90)",
      stem:
        "In a SSARS Review engagement of a nonissuer's financial statements, which procedure is LEAST likely to be performed by the accountant?",
      options: [
        "Inquiring of management about significant unusual transactions",
        "Performing analytical procedures to identify unexpected relationships",
        "Obtaining a signed management representation letter",
        "Testing the operating effectiveness of internal controls through observation and re-performance"
      ],
      answerIndex: 3,
      citation: "AR-C 90",
      explanation:
        "A SSARS review consists primarily of inquiry and analytical procedures plus a management representation letter. Testing internal control operating effectiveness is NOT required in a review."
    },
    {
      id: "mcq-aud-49",
      section: "AUD",
      unitId: "aud-ssars-ssae",
      blueprint: "Area IV — SSAE Attestation Engagements (AT-C 105 / 205 / 215)",
      stem:
        "Under SSAE (Statements on Standards for Attestation Engagements), which three levels of service exist?",
      options: [
        "Audit, Preparation, and Compilation",
        "Examination (positive assurance), Review (limited assurance), and Agreed-Upon Procedures (findings only, no assurance)",
        "Consultation, Examination, and Projection",
        "Forecast, Compilation, and Agreed-Upon Procedures"
      ],
      answerIndex: 1,
      citation: "AT-C 105 / 205 / 210 / 215",
      explanation:
        "SSAE governs Examination (reasonable/positive assurance), Review (limited/negative assurance), and Agreed-Upon Procedures (factual findings, no opinion or conclusion)."
    },
    {
      id: "mcq-aud-50",
      section: "AUD",
      unitId: "aud-ssars-ssae",
      blueprint: "Area IV — Prospective Financial Information (AT-C 305)",
      stem:
        "Under SSAE standards for prospective financial information, who may properly receive a general-use report on a financial PROJECTION versus a financial FORECAST?",
      options: [
        "Both Forecasts and Projections are unrestricted general-use reports",
        "A Forecast is suitable for general use; a Projection (based on one or more hypothetical assumptions) is restricted to the responsible party and third parties negotiating directly with the responsible party",
        "A Projection is general use; a Forecast is restricted use",
        "Neither may ever be examined by a CPA"
      ],
      answerIndex: 1,
      citation: "AT-C 305",
      explanation:
        "A financial Forecast reflects expected conditions/courses of action (general use permitted). A financial Projection incorporates one or more hypothetical 'what-if' assumptions and is restricted to limited use."
    },

    /* ===================== EXPANDED REG BANK (+40 MCQs = 50 REG) ===================== */
    {
      id: "mcq-reg-11",
      section: "REG",
      unitId: "reg-ethics-circular230",
      blueprint: "Area I — Treasury Circular 230 (§ 10.21 & § 10.27)",
      stem:
        "Under Treasury Department Circular 230 (§ 10.21), what must a CPA do immediately upon discovering an error or omission on a client's previously filed federal tax return?",
      options: [
        "Notify the IRS Criminal Investigation division within 10 business days",
        "Promptly advise the client of the noncompliance, error, or omission and its consequences under the revenue laws",
        "File an amended Form 1040-X or 1120-X unilaterally without waiting for client signature",
        "Withdraw from all accounting and audit engagements immediately"
      ],
      answerIndex: 1,
      citation: "Circular 230 § 10.21",
      explanation:
        "Circular 230 § 10.21 requires the practitioner to promptly advise the client of the error/omission and its consequences. The practitioner cannot unilaterally file an amended return or disclose confidential client information to the IRS without authorization."
    },
    {
      id: "mcq-reg-12",
      section: "REG",
      unitId: "reg-ethics-circular230",
      blueprint: "Area I — Tax Preparer Penalties (IRC § 6694)",
      stem:
        "Under IRC § 6694, to avoid a preparer penalty for an undisclosed tax return position that is NOT a tax shelter or reportable transaction, what minimum standard must the position satisfy?",
      options: [
        "More-likely-than-not (>50% likelihood)",
        "Substantial authority (~40%+ likelihood)",
        "Reasonable basis (~20% likelihood) without disclosure",
        "Frivolous standard"
      ],
      answerIndex: 1,
      citation: "IRC § 6694(a)(2)",
      explanation:
        "Undisclosed positions require Substantial Authority (~40%+). With Form 8275 adequate disclosure, Reasonable Basis (~20%) suffices (whereas tax shelters/reportable transactions require More-Likely-Than-Not >50%)."
    },
    {
      id: "mcq-reg-13",
      section: "REG",
      unitId: "reg-ethics-circular230",
      blueprint: "Area I — CPA-Client Privilege & Workpapers (IRC § 7525)",
      stem:
        "Under IRC § 7525, when does the statutory federally authorized tax practitioner privilege protect communications between a CPA and a client?",
      options: [
        "In both civil IRS tax proceedings and criminal tax fraud prosecutions",
        "Only for noncriminal tax advice before the IRS or in federal court noncriminal tax proceedings (never for corporate tax shelters or criminal cases)",
        "For all financial statement audit workpapers",
        "Only if the CPA is also a licensed attorney"
      ],
      answerIndex: 1,
      citation: "IRC § 7525(a)–(b)",
      explanation:
        "IRC § 7525 extends limited tax-advice confidentiality only to noncriminal tax matters before the IRS or federal courts—and specifically excludes criminal tax cases, state tax matters, audit workpapers, and written communications promoting tax shelters."
    },
    {
      id: "mcq-reg-14",
      section: "REG",
      unitId: "reg-ethics-circular230",
      blueprint: "Area I — Taxpayer Negligence & Fraud Penalties (IRC §§ 6662 / 6663)",
      stem:
        "What are the statutory IRS civil penalty rates for (1) accuracy-related negligence/substantial understatement under § 6662 and (2) civil tax fraud under § 6663?",
      options: [
        "10% for accuracy-related; 50% for civil fraud",
        "20% for accuracy-related; 75% for civil fraud",
        "25% for accuracy-related; 100% for civil fraud",
        "15% for accuracy-related; 60% for civil fraud"
      ],
      answerIndex: 1,
      citation: "IRC § 6662(a) & § 6663(a)",
      explanation:
        "The § 6662 accuracy-related penalty is 20% of the underpayment; the § 6663 civil fraud penalty is 75% of the underpayment attributable to fraud (with no statute of limitations on fraudulent returns)."
    },
    {
      id: "mcq-reg-15",
      section: "REG",
      unitId: "reg-contracts-agency",
      blueprint: "Area II — UCC Article 2 Firm Offers & Statute of Frauds",
      stem:
        "Under UCC Article 2 (Sales), a written contract for the sale of goods is generally required under the Statute of Frauds when the price of the goods is at least:",
      options: [
        "$100",
        "$500",
        "$1,000",
        "$5,000"
      ],
      answerIndex: 1,
      citation: "UCC § 2-201(1)",
      explanation:
        "Under UCC § 2-201, a contract for the sale of goods for a price of $500 or more is unenforceable unless evidenced by a writing signed by the party against whom enforcement is sought (with exceptions for specially manufactured goods, admission, or part performance)."
    },
    {
      id: "mcq-reg-16",
      section: "REG",
      unitId: "reg-contracts-agency",
      blueprint: "Area II — Common Law vs. UCC Mirror Image Rule",
      stem:
        "Apex Mfg. (a merchant) mails a signed purchase order to SteelCo (a merchant) to buy 100 steel beams at $400 each. SteelCo replies with a signed acceptance adding a standard arbitration clause (not materially altering the contract), and Apex does not object. Under UCC Article 2, what is the legal status?",
      options: [
        "No contract exists because the acceptance violated the common law mirror image rule",
        "A valid contract exists, and the additional non-material term becomes part of the contract between merchants unless Apex objects within a reasonable time",
        "A valid contract exists, but the additional term is automatically void between merchants",
        "SteelCo's reply is a counteroffer requiring a brand-new signature from Apex"
      ],
      answerIndex: 1,
      citation: "UCC § 2-207",
      explanation:
        "Unlike common law (mirror image rule), UCC § 2-207 forms a contract upon definite seasonable acceptance even with different/additional terms. Between merchants, non-material additional terms automatically become part of the contract unless the offer expressly limits acceptance or the offeror timely objects."
    },
    {
      id: "mcq-reg-17",
      section: "REG",
      unitId: "reg-contracts-agency",
      blueprint: "Area II — Agency Authority & Principal Liability",
      stem:
        "An employer fires a purchasing agent who routinely ordered supplies from Vendor X, but fails to notify Vendor X of the termination. The next week, the former agent places a routine supply order on the company's credit account and absconds with the goods. Is the employer liable to Vendor X?",
      options: [
        "No, because actual authority ended upon termination",
        "Yes, under lingering apparent authority because the principal failed to give direct actual notice to third parties who previously dealt with the agent",
        "No, because the agent committed an unauthorized criminal act",
        "Only if the employer ratifies the invoice"
      ],
      answerIndex: 1,
      citation: "Restatement (Third) of Agency § 3.11",
      explanation:
        "Termination ends actual authority, but apparent authority lingers for third parties who previously dealt with the agent on credit until the principal gives actual notice of termination (constructive public notice suffices only for strangers)."
    },
    {
      id: "mcq-reg-18",
      section: "REG",
      unitId: "reg-contracts-agency",
      blueprint: "Area II — Common Law Statute of Frauds (MYLEGS)",
      stem:
        "Which of the following agreements is enforceable even if made orally (NOT subject to the Statute of Frauds)?",
      options: [
        "A promise to purchase a residential building lot for $40,000",
        "An employment contract to manage a store for 9 months starting tomorrow",
        "A surety agreement promising to pay a friend's bank debt if the friend defaults",
        "A 2-year executive consulting contract"
      ],
      answerIndex: 1,
      citation: "Common Law Statute of Frauds",
      explanation:
        "Contracts impossible to perform within 1 year, real estate transfers, and suretyship agreements (answering for the debt of another) require a signed writing. A 9-month employment contract can be performed within 1 year and is enforceable orally."
    },
    {
      id: "mcq-reg-19",
      section: "REG",
      unitId: "reg-secured-bankruptcy",
      blueprint: "Area II — UCC Article 9 Attachment & Perfection",
      stem:
        "Under UCC Article 9, when a retail furniture store sells a sofa on credit to a consumer for personal household use (taking a Purchase-Money Security Interest in the consumer good), how is the PMSI perfected?",
      options: [
        "Only by filing a UCC-1 financing statement with the Secretary of State",
        "Automatically upon attachment—no filing or possession is required",
        "Only by taking physical possession of the sofa",
        "By recording a mortgage in the county land records"
      ],
      answerIndex: 1,
      citation: "UCC § 9-309(1)",
      explanation:
        "A Purchase-Money Security Interest (PMSI) in consumer goods perfects AUTOMATICALLY upon attachment without filing a UCC-1 (note: a PMSI in equipment requires filing within 20 days of debtor possession for superpriority)."
    },
    {
      id: "mcq-reg-20",
      section: "REG",
      unitId: "reg-secured-bankruptcy",
      blueprint: "Area II — Bankruptcy Chapter 7 Priority Claims",
      stem:
        "In a Chapter 7 bankruptcy liquidation of an individual debtor, after secured creditors are paid from their collateral, which unsecured claim holds the FIRST (highest) priority under the Bankruptcy Code?",
      options: [
        "Administrative expenses of the bankruptcy trustee",
        "Domestic support obligations (alimony and child support)",
        "Employee unpaid wages earned within 180 days",
        "Federal income taxes due within the past 3 years"
      ],
      answerIndex: 1,
      citation: "11 U.S.C. § 507(a)(1)",
      explanation:
        "Domestic support obligations (alimony/child support) rank #1 in unsecured priority claims (ahead of #2 administrative expenses, #4 wages up to statutory cap, and #8 certain recent taxes)."
    },
    {
      id: "mcq-reg-21",
      section: "REG",
      unitId: "reg-secured-bankruptcy",
      blueprint: "Area II — Bankruptcy Nondischargeable Debts & Preferential Transfers",
      stem:
        "Which of the following individual debts is NEVER discharged in a Chapter 7 bankruptcy?",
      options: [
        "Unsecured credit card balances incurred 2 years prior for groceries",
        "Unpaid medical hospital bills",
        "Educational student loans (absent undue hardship) and willful/malicious injury judgments",
        "Past-due utility bills"
      ],
      answerIndex: 2,
      citation: "11 U.S.C. § 523(a)",
      explanation:
        "Nondischargeable debts (WAFTED) include Willful/malicious injury, Alimony/child support, Fraud, recent Taxes, Educational loans (absent undue hardship), and DUI injuries."
    },
    {
      id: "mcq-reg-22",
      section: "REG",
      unitId: "reg-secured-bankruptcy",
      blueprint: "Area II — Suretyship Rights (Exoneration, Subrogation, Contribution)",
      stem:
        "Two co-sureties, Alice and Ben, guarantee a $120,000 business loan for Debtor Corp. Alice's maximum surety limit is $80,000 and Ben's is $40,000. Debtor defaults on a $60,000 balance and Alice pays the full $60,000 to the lender. Under the right of contribution, how much can Alice recover from Ben?",
      options: [
        "$0",
        "$20,000",
        "$30,000",
        "$40,000"
      ],
      answerIndex: 1,
      citation: "Restatement (Third) of Suretyship § 57",
      explanation:
        "Co-sureties share liability in proportion to their maximum agreed commitments: Alice $80k / $120k (2/3) and Ben $40k / $120k (1/3). Ben's proportionate share of $60,000 is 1/3 × $60,000 = $20,000."
    },
    {
      id: "mcq-reg-23",
      section: "REG",
      unitId: "reg-securities-law",
      blueprint: "Area II — Securities Act of 1933 (§ 11 Civil Liability)",
      stem:
        "An investor buys shares in an IPO relying on a registration statement containing an audited balance sheet that materially overstated inventory. To win a lawsuit against the CPA firm under Section 11 of the Securities Act of 1933, what must the investor prove?",
      options: [
        "The CPA firm acted with scienter (intent to deceive or extreme recklessness)",
        "The investor actually read the CPA's audit report and directly relied on it",
        "The investor acquired the security, suffered a loss, and the registration statement contained a material misstatement or omission (no scienter or reliance needed; CPA must prove due diligence)",
        "Privity of contract between the investor and the CPA firm"
      ],
      answerIndex: 2,
      citation: "15 U.S.C. § 77k (Section 11)",
      explanation:
        "Under Section 11 of the 1933 Act, the plaintiff need NOT prove scienter, negligence, privity, or reliance (unless statements were bought after 12-month earnings released). The burden shifts to the CPA to prove the due diligence defense."
    },
    {
      id: "mcq-reg-24",
      section: "REG",
      unitId: "reg-securities-law",
      blueprint: "Area II — Securities Exchange Act of 1934 (Rule 10b-5)",
      stem:
        "In a private civil action against an auditor under Section 10(b) and SEC Rule 10b-5 of the Securities Exchange Act of 1934, which element MUST the plaintiff prove?",
      options: [
        "Only ordinary negligence by the auditor",
        "Scienter (intent to deceive, manipulate, or defraud—or extreme recklessness) AND reliance",
        "That the securities were purchased in a newly registered IPO only",
        "No financial loss is required"
      ],
      answerIndex: 1,
      citation: "17 C.F.R. § 240.10b-5",
      explanation:
        "Rule 10b-5 anti-fraud claims require the plaintiff to prove a material misstatement/omission, SCIENTER (intent to deceive or reckless disregard), reliance, purchase/sale of a security, and loss causation (ordinary negligence is insufficient)."
    },
    {
      id: "mcq-reg-25",
      section: "REG",
      unitId: "reg-securities-law",
      blueprint: "Area II — Regulation D Private Placement Exemptions (1933 Act)",
      stem:
        "Under Regulation D Rule 506(b) of the Securities Act of 1933, an issuer conducting a private placement may sell an unlimited dollar amount of securities to:",
      options: [
        "Only institutional banks using general public advertising",
        "An unlimited number of accredited investors and up to 35 sophisticated (non-accredited) investors, with NO general solicitation",
        "Up to 100 non-accredited investors using Facebook/newspaper advertisements",
        "Any investor as long as the offering is under $10 million"
      ],
      answerIndex: 1,
      citation: "17 C.F.R. § 230.506(b)",
      explanation:
        "Rule 506(b) allows unlimited capital raised from unlimited accredited investors plus up to 35 non-accredited sophisticated investors, provided NO general solicitation or advertising is used (Rule 506(c) allows general solicitation ONLY if all purchasers are verified accredited investors)."
    },
    {
      id: "mcq-reg-26",
      section: "REG",
      unitId: "reg-securities-law",
      blueprint: "Area II — Accountant Common Law Liability (Ultramares vs. Restatement)",
      stem:
        "Under the majority Restatement (Second) of Torts approach for accountant common law liability for ordinary negligence, to whom is a CPA liable?",
      options: [
        "Only parties in strict contractual privity with the CPA",
        "Any reasonably foreseeable user worldwide who happens to read the statements",
        "The client AND a known/intended class of third parties (e.g., banks or investors) whom the CPA knew would rely on the financial statements for a specific transaction",
        "No one unless fraud is proven"
      ],
      answerIndex: 2,
      citation: "Restatement (Second) of Torts § 552",
      explanation:
        "Ultramares limits ordinary negligence liability to privity/near-privity; Restatement extends it to foreseen/known classes of relying third parties; Foreseeability extends it to all reasonably foreseeable users."
    },
    {
      id: "mcq-reg-27",
      section: "REG",
      unitId: "reg-individual-agi",
      blueprint: "Area IV — Individual Gross Income Exclusions (IRC §§ 101–139)",
      stem:
        "Which of the following receipts must an individual taxpayer INCLUDE in taxable Gross Income on Form 1040?",
      options: [
        "$25,000 compensatory damages received for physical personal injury in an auto accident",
        "$12,000 punitive damages awarded in a defamation lawsuit",
        "$4,500 interest received on City of Austin municipal bonds",
        "$15,000 scholarship used strictly for university tuition and required lab fees"
      ],
      answerIndex: 1,
      citation: "IRC § 104(a)(2) & § 103",
      explanation:
        "Punitive damages are ALWAYS taxable (even if related to physical injury—and defamation is nonphysical anyway). Compensatory physical injury damages, municipal bond interest, and degree-candidate tuition scholarships are excluded."
    },
    {
      id: "mcq-reg-28",
      section: "REG",
      unitId: "reg-individual-agi",
      blueprint: "Area IV — For-AGI vs. From-AGI Deductions",
      stem:
        "Which of the following items is deductible FOR Adjusted Gross Income ('above the line') on Schedule 1 of Form 1040 rather than as an itemized deduction on Schedule A?",
      options: [
        "Unreimbursed medical expenses exceeding 7.5% of AGI",
        "One-half of self-employment tax paid and qualifying HSA contributions",
        "State and local income and property taxes up to $10,000",
        "Charitable cash contributions to a public university"
      ],
      answerIndex: 1,
      citation: "IRC § 62(a) & § 164(f)",
      explanation:
        "50% of self-employment tax, HSA contributions, self-employed health insurance, and qualifying student loan interest (up to $2,500) are For-AGI adjustments. Medical, SALT, and charitable gifts are Schedule A itemized deductions."
    },
    {
      id: "mcq-reg-29",
      section: "REG",
      unitId: "reg-individual-agi",
      blueprint: "Area IV — Wash Sale Loss Disallowance (IRC § 1091)",
      stem:
        "On Nov 10, Year 1, Jordan sold 100 shares of TechCo for $7,000 (original basis $10,000), realizing a $3,000 loss. On Nov 28, Year 1 (18 days later), Jordan purchased 100 shares of TechCo for $7,400. What loss is deductible in Year 1, and what is the basis of the new shares?",
      options: [
        "$3,000 loss deductible; $7,400 new basis",
        "$0 loss deductible; $10,400 new basis",
        "$0 loss deductible; $7,400 new basis",
        "$1,500 loss deductible; $8,900 new basis"
      ],
      answerIndex: 1,
      citation: "IRC § 1091(a) & (d)",
      explanation:
        "Buying substantially identical stock within 30 days before or after a loss sale triggers a Wash Sale. The $3,000 loss is disallowed and added to the basis of the replacement shares: $7,400 + $3,000 = $10,400."
    },
    {
      id: "mcq-reg-30",
      section: "REG",
      unitId: "reg-individual-agi",
      blueprint: "Area IV — Section 121 Principal Residence Exclusion",
      stem:
        "Married taxpayers filing jointly (both owned and lived in their home for 4 of the past 5 years) sell their principal residence for $920,000 (selling expenses $40,000; original cost basis $300,000). What taxable gain must they recognize?",
      options: [
        "$0",
        "$80,000",
        "$330,000",
        "$580,000"
      ],
      answerIndex: 1,
      citation: "IRC § 121(b)(2)",
      explanation:
        "Amount realized = $920,000 - $40,000 = $880,000. Realized gain = $880,000 - $300,000 = $580,000. Under § 121, MFJ taxpayers exclude up to $500,000 ($250,000 single), leaving $80,000 taxable long-term capital gain."
    },
    {
      id: "mcq-reg-31",
      section: "REG",
      unitId: "reg-qbi-deduction",
      blueprint: "Area IV — QBI Deduction Taxable Income Cap (IRC § 199A)",
      stem:
        "A single sole proprietor operates a non-SSTB landscaping business generating $200,000 of QBI ($0 W-2 wages, $0 UBIA). After the standard deduction and other losses, the taxpayer's taxable income before the QBI deduction is $150,000 (all ordinary income, below the threshold). What is the taxpayer's § 199A QBI deduction?",
      options: [
        "$0",
        "$30,000",
        "$40,000",
        "$50,000"
      ],
      answerIndex: 1,
      citation: "IRC § 199A(a)–(b)",
      explanation:
        "Below the taxable income threshold, W-2/UBIA limits do not apply, so tentative QBI = 20% × $200,000 = $40,000. However, the overall deduction is capped at 20% of modified taxable income (20% × $150,000 = $30,000)."
    },
    {
      id: "mcq-reg-32",
      section: "REG",
      unitId: "reg-qbi-deduction",
      blueprint: "Area IV — QBI W-2 Wage & UBIA Limitation (IRC § 199A)",
      stem:
        "A married-filing-jointly shareholder of a non-SSTB S corporation has taxable income well ABOVE the upper § 199A phase-in ceiling. Their K-1 reports $300,000 QBI, $80,000 W-2 wages paid by the S corp, and $100,000 UBIA of qualified property. What is the maximum QBI deduction?",
      options: [
        "$27,500",
        "$40,000",
        "$60,000",
        "$0"
      ],
      answerIndex: 1,
      citation: "IRC § 199A(b)(2)(B)",
      explanation:
        "Above the upper threshold for a non-SSTB, QBI is limited to the lesser of 20% QBI ($60,000) or the GREATER of (a) 50% of W-2 wages (50% × $80,000 = $40,000) OR (b) 25% W-2 wages ($20,000) + 2.5% UBIA ($2,500) = $22,500. Thus, the limit is $40,000."
    },
    {
      id: "mcq-reg-33",
      section: "REG",
      unitId: "reg-qbi-deduction",
      blueprint: "Area IV — Specified Service Trade or Business (SSTB)",
      stem:
        "Under IRC § 199A, which of the following businesses is NOT classified as a Specified Service Trade or Business (SSTB), and therefore remains eligible for the QBI deduction (subject to W-2/UBIA limits) even at very high income levels?",
      options: [
        "Certified Public Accounting (CPA) firm",
        "Medical and dental practice",
        "Architecture and engineering firm",
        "Financial investment advisory firm"
      ],
      answerIndex: 2,
      citation: "IRC § 199A(d)(2)(A)",
      explanation:
        "Congress explicitly carved out architecture and engineering services from the definition of SSTB—whereas health, law, accounting, actuarial science, performing arts, consulting, athletics, and financial services are SSTBs."
    },
    {
      id: "mcq-reg-34",
      section: "REG",
      unitId: "reg-qbi-deduction",
      blueprint: "Area IV — Items Excluded from QBI",
      stem:
        "When computing Qualified Business Income (QBI) for an S corporation shareholder-employee, which item is EXCLUDED from QBI?",
      options: [
        "Ordinary business income on Schedule K-1 Box 1",
        "Reasonable W-2 compensation paid to the shareholder-employee and investment capital gains",
        "Section 1231 gains treated as ordinary income",
        "Guaranteed business net profit on Schedule C"
      ],
      answerIndex: 1,
      citation: "IRC § 199A(c)(3)–(4)",
      explanation:
        "QBI excludes W-2 wages paid to an S corp shareholder-employee, guaranteed payments to a partner, portfolio interest/dividends, and capital gains/losses."
    },
    {
      id: "mcq-reg-35",
      section: "REG",
      unitId: "reg-cost-recovery-property",
      blueprint: "Area III — MACRS Conventions (Half-Year vs. Mid-Quarter)",
      stem:
        "A calendar-year business placed only two depreciable assets in service during the year: $100,000 of 5-year machinery on Feb 10, and $80,000 of 7-year office furniture on Nov 12 (no § 179 or bonus elected). Which MACRS convention applies to both assets?",
      options: [
        "Half-year convention, because Nov 12 was under 50%",
        "Mid-quarter convention, because more than 40% ($80k / $180k = 44.4%) of depreciable personalty was placed in service in the 4th quarter",
        "Mid-month convention for both equipment and furniture",
        "Full-year convention"
      ],
      answerIndex: 1,
      citation: "IRC § 168(d)(3)",
      explanation:
        "If >40% of the aggregate bases of personal property placed in service during the tax year is placed in service during the final quarter (Oct–Dec), ALL personal property placed in service that year must use the Mid-Quarter convention."
    },
    {
      id: "mcq-reg-36",
      section: "REG",
      unitId: "reg-cost-recovery-property",
      blueprint: "Area III — Section 179 Business Income Limit",
      stem:
        "In the current year, a sole proprietor purchases $60,000 of qualifying 5-year equipment (well below the § 179 dollar phaseout), and her business generates taxable income (before § 179) of $35,000. What is her maximum § 179 deduction this year, and what happens to the excess?",
      options: [
        "$60,000 deductible creating a $25,000 NOL",
        "$35,000 deductible this year; $25,000 carried forward indefinitely",
        "$35,000 deductible this year; $25,000 permanently lost",
        "$0 deductible because income is under $60,000"
      ],
      answerIndex: 1,
      citation: "IRC § 179(b)(3)",
      explanation:
        "The § 179 deduction cannot exceed aggregate active trade/business taxable income for the year ($35,000); any disallowed excess ($25,000) carries forward indefinitely."
    },
    {
      id: "mcq-reg-37",
      section: "REG",
      unitId: "reg-cost-recovery-property",
      blueprint: "Area III — Depreciation Recapture (§ 1245 vs. § 1250)",
      stem:
        "A business purchased 5-year machinery for $100,000, claimed $64,000 of MACRS depreciation (adjusted basis $36,000), and sold it for $115,000. What is the character of the $79,000 recognized gain?",
      options: [
        "$79,000 Section 1231 capital gain",
        "$64,000 ordinary income (§ 1245 recapture) and $15,000 Section 1231 gain",
        "$79,000 ordinary income",
        "$15,000 ordinary income and $64,000 capital gain"
      ],
      answerIndex: 1,
      citation: "IRC § 1245(a)",
      explanation:
        "Under § 1245, gain on depreciable personal property is recaptured as ordinary income to the extent of ALL prior depreciation claimed ($64,000); only gain exceeding original cost ($115,000 - $100,000 = $15,000) is § 1231 gain."
    },
    {
      id: "mcq-reg-38",
      section: "REG",
      unitId: "reg-cost-recovery-property",
      blueprint: "Area III — Section 1031 Real Property Requirement",
      stem:
        "Which exchange qualifies for tax-deferred like-kind exchange treatment under IRC § 1031?",
      options: [
        "Trading heavy construction bulldozers for newer excavators used in a business",
        "Exchanging a U.S. commercial warehouse held for business use for an unimproved U.S. investment land parcel",
        "Exchanging U.S. rental real estate for an apartment building in Madrid, Spain",
        "Exchanging shares of Apple Inc. common stock for Microsoft common stock"
      ],
      answerIndex: 1,
      citation: "IRC § 1031(a) & (h)",
      explanation:
        "Post-TCJA, § 1031 applies strictly to real property held for productive business or investment use. U.S. real estate and foreign real estate are NOT like-kind (§ 1031(h)), and equipment/stock do not qualify."
    },
    {
      id: "mcq-reg-39",
      section: "REG",
      unitId: "reg-ccorp-351",
      blueprint: "Area V — Corporate Dividends-Received Deduction (DRD)",
      stem:
        "Beta C Corp. (owning 15% of Payor Corp.) has $100,000 of operating income, $80,000 of operating expenses, and $40,000 of dividends from Payor Corp. (Taxable Income before DRD = $60,000). What is Beta's Dividends-Received Deduction (50% tier)?",
      options: [
        "$20,000",
        "$30,000",
        "$26,000",
        "$40,000"
      ],
      answerIndex: 0,
      citation: "IRC § 243(a) & § 246(b)",
      explanation:
        "Tentative DRD (<20% owned) = 50% × $40,000 = $20,000. Taxable income cap = 50% × $60,000 = $30,000. Because $20,000 does not exceed $30,000 (and creates no NOL), full $20,000 DRD is allowed."
    },
    {
      id: "mcq-reg-40",
      section: "REG",
      unitId: "reg-ccorp-351",
      blueprint: "Area V — C Corporation Charitable Contribution Limit",
      stem:
        "In Year 1, Pine C Corp. has taxable income BEFORE charitable contributions and the DRD of $200,000, a $10,000 DRD, and made $28,000 in cash charitable contributions to qualifying charities. What is Pine's Year 1 charitable deduction?",
      options: [
        "$19,000",
        "$20,000",
        "$28,000",
        "$12,000"
      ],
      answerIndex: 1,
      citation: "IRC § 170(b)(2)",
      explanation:
        "A C corporation's charitable deduction is limited to 10% of taxable income computed BEFORE charitable contributions and the DRD (10% × $200,000 = $20,000). The excess $8,000 carries forward 5 years."
    },
    {
      id: "mcq-reg-41",
      section: "REG",
      unitId: "reg-ccorp-351",
      blueprint: "Area V — Section 351 Property + Services Control Test",
      stem:
        "During formation of NewCorp, Maria contributes land (Basis $50,000, FMV $160,000) for 80% of NewCorp's single class of stock, while Devon provides legal services worth $40,000 for the remaining 20%. What gain does each recognize?",
      options: [
        "Maria recognizes $110,000 gain; Devon recognizes $40,000 ordinary income",
        "Maria recognizes $0 gain (§ 351 control met); Devon recognizes $40,000 ordinary income",
        "Both recognize $0 gain",
        "Maria recognizes $0 gain; Devon recognizes $0 until stock is sold"
      ],
      answerIndex: 1,
      citation: "IRC § 351(a) & § 351(d)(1)",
      explanation:
        "Services are NOT property under § 351, so Devon has $40,000 ordinary compensation income. Because Maria alone transferred property and holds 80% (>= 80% control), Maria satisfies § 351 and recognizes $0 gain."
    },
    {
      id: "mcq-reg-42",
      section: "REG",
      unitId: "reg-ccorp-351",
      blueprint: "Area V — Corporate Capital Losses (IRC § 1211 / § 1212)",
      stem:
        "In Year 2, Titan C Corp. has $300,000 of ordinary business income, $10,000 of short-term capital gains, and $25,000 of long-term capital losses. How much of the net capital loss can Titan deduct in Year 2, and how is the remainder handled?",
      options: [
        "Deduct $3,000 against ordinary income; carry remaining $12,000 forward indefinitely",
        "Deduct $0 net capital loss against ordinary income; carry $15,000 back 3 years and forward 5 years as short-term capital loss",
        "Deduct full $15,000 against ordinary income",
        "Deduct $0 and lose the $15,000 permanently"
      ],
      answerIndex: 1,
      citation: "IRC § 1211(a) & § 1212(a)",
      explanation:
        "C corporations CANNOT deduct net capital losses against ordinary income (no $3,000 allowance!). Corporate capital losses offset capital gains only, with excess carried back 3 years and forward 5 years as short-term capital losses."
    },
    {
      id: "mcq-reg-43",
      section: "REG",
      unitId: "reg-scorp-basis",
      blueprint: "Area V — S Corporation Eligibility Rules (IRC § 1361)",
      stem:
        "Which event will immediately TERMINATE an existing corporation's S election?",
      options: [
        "Issuing nonvoting common stock that has identical per-share dividend and liquidation rights to voting common stock",
        "Admitting a domestic partnership or nonresident alien as a shareholder",
        "Having 85 unrelated individual U.S. citizen shareholders",
        "Reporting a net operating loss for three consecutive years"
      ],
      answerIndex: 1,
      citation: "IRC § 1361(b)(1)",
      explanation:
        "Eligible S corp shareholders are U.S. citizens/residents, estates, and certain trusts/exempt orgs—NEVER partnerships, C corporations, or nonresident aliens. Differences solely in voting rights do NOT create a second class of stock."
    },
    {
      id: "mcq-reg-44",
      section: "REG",
      unitId: "reg-scorp-basis",
      blueprint: "Area V — S Corporation Debt Basis (Direct Shareholder Loan)",
      stem:
        "At the start of Year 1, Leo owns 50% of Oak S Corp. with a stock basis of $20,000. Oak S Corp. also owes Leo $15,000 on a direct personal promissory note and owes Bank of America $100,000 personally guaranteed by Leo. If Oak reports an $80,000 ordinary loss in Year 1, how much loss can Leo deduct (ignoring at-risk/passive limits)?",
      options: [
        "$20,000",
        "$35,000",
        "$40,000",
        "$70,000"
      ],
      answerIndex: 1,
      citation: "IRC § 1366(d)(1)",
      explanation:
        "Leo's share of loss = 50% × $80,000 = $40,000. Unlike partnerships, S corp shareholders get debt basis ONLY from direct loans made by the shareholder ($15,000)—NOT from guaranteeing corporate bank debt! Deductible loss = $20,000 stock + $15,000 direct loan = $35,000 ($5,000 suspended)."
    },
    {
      id: "mcq-reg-45",
      section: "REG",
      unitId: "reg-scorp-basis",
      blueprint: "Area V — S Corporation Basis Ordering Rules",
      stem:
        "When adjusting an S corporation shareholder's stock basis at year-end, in what exact statutory order are items applied?",
      options: [
        "Losses first, then distributions, then income",
        "Income items first, then distributions, then nondeductible expenses, then loss/deduction items",
        "Distributions first, then income, then losses",
        "Losses and income net together before distributions"
      ],
      answerIndex: 1,
      citation: "IRC § 1367(a) & Treas. Reg. § 1.1367-1(f)",
      explanation:
        "S corp basis ordering: (1) Increase for income (including tax-exempt), (2) Decrease for non-dividend distributions, (3) Decrease for nondeductible expenses, (4) Decrease for pass-through losses/deductions."
    },
    {
      id: "mcq-reg-46",
      section: "REG",
      unitId: "reg-scorp-basis",
      blueprint: "Area V — S Corp Built-In Gains Tax (IRC § 1374)",
      stem:
        "A former C corporation converts to an S corporation on Jan 1, Year 1, holding appreciated land (Basis $100,000, FMV $250,000). If the S corporation sells the land in Year 3 for $280,000, what portion of the gain is subject to the corporate-level Built-In Gains (BIG) tax?",
      options: [
        "$0",
        "$150,000 (appreciation existing at the S conversion date)",
        "$180,000 (entire gain)",
        "$30,000 (post-conversion appreciation)"
      ],
      answerIndex: 1,
      citation: "IRC § 1374(d)",
      explanation:
        "The Built-In Gains tax (21% corporate rate) applies for a 5-year recognition period on net unrealized built-in gain that existed on the conversion date ($250,000 - $100,000 = $150,000)."
    },
    {
      id: "mcq-reg-47",
      section: "REG",
      unitId: "reg-partnership-basis",
      blueprint: "Area V — Partnership Formation & Built-In Gain (IRC §§ 721 / 704(c))",
      stem:
        "Tara contributes land (Adjusted Basis $40,000, FMV $100,000) to Equal GP for a 50% partnership interest. Six months later, the partnership sells the land for $110,000. How is the $70,000 total tax gain allocated to Tara?",
      options: [
        "$35,000 to Tara and $35,000 to the other partner",
        "$60,000 pre-contribution gain plus $5,000 (50% post-contribution gain) = $65,000 to Tara",
        "$70,000 entirely to Tara",
        "$55,000 to Tara"
      ],
      answerIndex: 1,
      citation: "IRC § 704(c)(1)(A)",
      explanation:
        "Under § 704(c), built-in pre-contribution gain ($100,000 - $40,000 = $60,000) MUST be allocated back to the contributing partner (Tara). Post-contribution appreciation ($10,000) is split 50/50 (+$5,000), totaling $65,000 to Tara."
    },
    {
      id: "mcq-reg-48",
      section: "REG",
      unitId: "reg-partnership-basis",
      blueprint: "Area V — Partnership Guaranteed Payments (IRC § 707(c))",
      stem:
        "A 40% partner receives a $30,000 guaranteed payment for managing the partnership's operations. Before deducting the guaranteed payment, the partnership has $130,000 of ordinary business income. What is the partner's total ordinary income from the partnership?",
      options: [
        "$52,000",
        "$70,000",
        "$82,000",
        "$30,000"
      ],
      answerIndex: 1,
      citation: "IRC § 707(c)",
      explanation:
        "The $30,000 guaranteed payment is deductible by the partnership, reducing remaining ordinary income to $100,000 ($130k - $30k). Partner reports $30,000 guaranteed payment + 40% × $100,000 ($40,000) = $70,000."
    },
    {
      id: "mcq-reg-49",
      section: "REG",
      unitId: "reg-partnership-basis",
      blueprint: "Area V — Nonliquidating Partnership Distribution Gain Recognition",
      stem:
        "Owen's outside basis in Oak LP is $25,000. In a current (nonliquidating) distribution, Oak LP distributes $32,000 cash and equipment (inside basis $10,000, FMV $15,000) to Owen. What gain does Owen recognize and what is his basis in the equipment?",
      options: [
        "Gain $0; Equipment basis $10,000",
        "Gain $7,000; Equipment basis $0",
        "Gain $22,000; Equipment basis $15,000",
        "Gain $7,000; Equipment basis $10,000"
      ],
      answerIndex: 1,
      citation: "IRC § 731(a)(1) & § 732(a)",
      explanation:
        "Cash ($32,000) exceeds outside basis ($25,000), triggering $7,000 capital gain under § 731(a)(1) and reducing outside basis to $0. Under § 732(a)(2), distributed property takes carryover basis limited to remaining outside basis ($0)."
    },
    {
      id: "mcq-reg-50",
      section: "REG",
      unitId: "reg-partnership-basis",
      blueprint: "Area V — Partnership Hot Assets (§ 751)",
      stem:
        "When a partner sells a partnership interest, why do IRC § 751 'hot assets' (unrealized receivables and inventory) require special recharacterization?",
      options: [
        "They convert capital loss into a 5-year carryforward",
        "They prevent converting ordinary income into capital gain—requiring the partner's share of unrealized receivables and inventory appreciation to be taxed as ordinary income",
        "They qualify the entire sale for § 1031 deferral",
        "They double the partner's outside basis"
      ],
      answerIndex: 1,
      citation: "IRC § 751(a)",
      explanation:
        "While selling a partnership interest generally yields capital gain/loss (§ 741), § 751 overrides to treat the portion attributable to unrealized receivables (including § 1245 depreciation recapture) and inventory items as ordinary income."
    },

    /* ===================== EXPANDED BAR BANK (+40 MCQs = 50 BAR) ===================== */
    {
      id: "mcq-bar-11",
      section: "BAR",
      unitId: "bar-financial-ratios",
      blueprint: "Area I — DuPont Return on Equity (ROE) Decomposition",
      stem:
        "A manufacturer reports Net Profit Margin of 8%, Total Asset Turnover of 1.5x, and an Equity Multiplier (Assets / Equity) of 2.0x. Using the three-step DuPont identity, what is the firm's Return on Equity (ROE)?",
      options: [
        "12.0%",
        "16.0%",
        "24.0%",
        "32.0%"
      ],
      answerIndex: 2,
      citation: "AICPA BAR Blueprint — Financial Analysis",
      explanation:
        "DuPont ROE = Net Profit Margin (8%) × Asset Turnover (1.5) × Financial Leverage / Equity Multiplier (2.0) = 24.0%."
    },
    {
      id: "mcq-bar-12",
      section: "BAR",
      unitId: "bar-financial-ratios",
      blueprint: "Area I — Cash Conversion Cycle (CCC)",
      stem:
        "Beacon Retail has Days Sales Outstanding (DSO) of 42 days, Days Inventory Outstanding (DIO) of 58 days, and Days Payables Outstanding (DPO) of 35 days. What is Beacon's Cash Conversion Cycle?",
      options: [
        "19 days",
        "65 days",
        "100 days",
        "135 days"
      ],
      answerIndex: 1,
      citation: "AICPA BAR Blueprint — Working Capital Metrics",
      explanation:
        "Cash Conversion Cycle = DIO (58) + DSO (42) - DPO (35) = 65 days (operating cycle of 100 days minus 35 days supplier credit)."
    },
    {
      id: "mcq-bar-13",
      section: "BAR",
      unitId: "bar-financial-ratios",
      blueprint: "Area I — Quick Ratio vs. Current Ratio",
      stem:
        "A firm has Cash $50,000, Marketable Securities $30,000, Net A/R $120,000, Inventory $180,000, Prepaid Rent $20,000, and Current Liabilities $160,000. What is the Quick (Acid-Test) Ratio?",
      options: [
        "1.25",
        "2.38",
        "2.50",
        "0.50"
      ],
      answerIndex: 0,
      citation: "AICPA BAR Blueprint — Liquidity Ratios",
      explanation:
        "Quick Assets exclude Inventory and Prepaids: ($50,000 + $30,000 + $120,000) = $200,000. Quick Ratio = $200,000 / $160,000 = 1.25."
    },
    {
      id: "mcq-bar-14",
      section: "BAR",
      unitId: "bar-financial-ratios",
      blueprint: "Area I — Times Interest Earned (TIE) & Solvency",
      stem:
        "A firm reports Net Income of $210,000, Income Tax Expense of $70,000, and Interest Expense of $40,000. What is its Times Interest Earned (Interest Coverage) ratio?",
      options: [
        "5.25x",
        "7.00x",
        "8.00x",
        "6.00x"
      ],
      answerIndex: 2,
      citation: "AICPA BAR Blueprint — Solvency Metrics",
      explanation:
        "EBIT = Net Income ($210k) + Taxes ($70k) + Interest ($40k) = $320,000. Times Interest Earned = EBIT / Interest = $320,000 / $40,000 = 8.00x."
    },
    {
      id: "mcq-bar-15",
      section: "BAR",
      unitId: "bar-cvp-breakeven",
      blueprint: "Area I — Multi-Product Weighted Contribution Margin Breakeven",
      stem:
        "Summit Co. sells Product A (Contribution Margin $20/unit) and Product B (Contribution Margin $50/unit) in a fixed sales mix of 3 units of A to 1 unit of B. Total fixed costs are $220,000. How many TOTAL combined units must Summit sell to break even?",
      options: [
        "2,000 units",
        "4,000 units",
        "6,000 units",
        "8,000 units"
      ],
      answerIndex: 3,
      citation: "AICPA BAR Blueprint — Multi-Product CVP",
      explanation:
        "One composite bundle (3 A + 1 B = 4 units) yields CM = (3 × $20) + (1 × $50) = $110. Breakeven bundles = $220,000 / $110 = 2,000 bundles × 4 units/bundle = 8,000 total units."
    },
    {
      id: "mcq-bar-16",
      section: "BAR",
      unitId: "bar-cvp-breakeven",
      blueprint: "Area I — After-Tax Target Profit CVP",
      stem:
        "A product sells for $100 with variable cost $60/unit, fixed costs $120,000, and corporate tax rate 25%. How many units must be sold to earn an AFTER-TAX net income of $90,000?",
      options: [
        "3,000 units",
        "5,250 units",
        "6,000 units",
        "4,800 units"
      ],
      answerIndex: 2,
      citation: "AICPA BAR Blueprint — CVP Planning",
      explanation:
        "Pre-tax target profit = $90,000 / (1 - 0.25) = $120,000. Required units = ($120,000 Fixed + $120,000 Pre-Tax Profit) / $40 CM = 6,000 units."
    },
    {
      id: "mcq-bar-17",
      section: "BAR",
      unitId: "bar-cvp-breakeven",
      blueprint: "Area I — Operating Leverage & Margin of Safety",
      stem:
        "At current sales of $500,000, a firm has Contribution Margin of $200,000, Operating Income (EBIT) of $50,000, and breakeven sales of $375,000. What is its Degree of Operating Leverage (DOL) and Margin of Safety Ratio?",
      options: [
        "DOL 4.0x; Margin of Safety 25%",
        "DOL 2.5x; Margin of Safety 75%",
        "DOL 4.0x; Margin of Safety 75%",
        "DOL 1.33x; Margin of Safety 25%"
      ],
      answerIndex: 0,
      citation: "AICPA BAR Blueprint — Cost Behavior",
      explanation:
        "DOL = CM ($200,000) / Operating Income ($50,000) = 4.0x. Margin of Safety Ratio = ($500,000 - $375,000) / $500,000 = 25%."
    },
    {
      id: "mcq-bar-18",
      section: "BAR",
      unitId: "bar-cvp-breakeven",
      blueprint: "Area I — Relevant Costing & Special Order Decisions",
      stem:
        "A factory with idle capacity receives a one-time special order for 1,000 units at $28/unit. Normal selling price is $40, direct materials are $12/unit, direct labor is $8/unit, variable overhead is $3/unit, and allocated fixed overhead is $10/unit (unchanged by the order). Should the firm accept the order?",
      options: [
        "Reject, because $28 price is below $33 total absorption cost",
        "Accept, because it increases operating income by $5,000",
        "Reject, because fixed overhead per unit is unavoidable",
        "Accept, increasing operating income by $28,000"
      ],
      answerIndex: 1,
      citation: "AICPA BAR Blueprint — Marginal Analysis",
      explanation:
        "Relevant incremental cost = $12 + $8 + $3 = $23/unit (existing fixed overhead is irrelevant when idle capacity exists). Incremental profit = ($28 - $23) × 1,000 = +$5,000."
    },
    {
      id: "mcq-bar-19",
      section: "BAR",
      unitId: "bar-variance-analysis",
      blueprint: "Area I — Direct Materials Price Variance (At Purchase)",
      stem:
        "Standard direct material cost is $5.00/lb. During May, the plant purchased 12,000 lbs for $57,600 ($4.80/lb) and used 10,500 lbs (standard allowed for actual output = 10,000 lbs). If price variance is isolated at PURCHASE, what are the DM Price and Usage variances?",
      options: [
        "Price $2,400 Favorable; Usage $2,500 Unfavorable",
        "Price $2,100 Favorable; Usage $2,400 Unfavorable",
        "Price $2,400 Unfavorable; Usage $2,500 Favorable",
        "Price $2,000 Favorable; Usage $2,500 Unfavorable"
      ],
      answerIndex: 0,
      citation: "AICPA BAR Blueprint — Standard Costing",
      explanation:
        "DM Price Variance (at purchase) = 12,000 lbs purchased × ($4.80 - $5.00) = $2,400 Favorable. DM Usage/Quantity Variance = (10,500 used - 10,000 std) × $5.00 std = $2,500 Unfavorable."
    },
    {
      id: "mcq-bar-20",
      section: "BAR",
      unitId: "bar-variance-analysis",
      blueprint: "Area I — Direct Labor Efficiency Variance",
      stem:
        "Standard labor is 2 hours/unit at $18/hr. To produce 1,500 units, workers actually logged 3,200 hours at a total actual payroll of $56,000. What is the Direct Labor Efficiency Variance?",
      options: [
        "$3,600 Unfavorable",
        "$3,600 Favorable",
        "$1,600 Favorable",
        "$2,000 Unfavorable"
      ],
      answerIndex: 0,
      citation: "AICPA BAR Blueprint — Standard Costing",
      explanation:
        "Standard hours allowed = 1,500 × 2 = 3,000 hrs. DL Efficiency Variance = (3,200 actual hrs - 3,000 std hrs) × $18 std rate = $3,600 Unfavorable (rate variance is $1,600 F)."
    },
    {
      id: "mcq-bar-21",
      section: "BAR",
      unitId: "bar-variance-analysis",
      blueprint: "Area I — Fixed Overhead Volume Variance",
      stem:
        "Budgeted fixed overhead is $120,000 based on 10,000 denominator standard hours ($12/hr). Standard hours allowed for actual output totaled 10,800 hours, and actual fixed overhead incurred was $125,000. What is the Fixed Overhead Volume Variance?",
      options: [
        "$5,000 Unfavorable",
        "$9,600 Favorable",
        "$9,600 Unfavorable",
        "$4,600 Favorable"
      ],
      answerIndex: 1,
      citation: "AICPA BAR Blueprint — Overhead Variances",
      explanation:
        "Fixed OH Volume Variance = Budgeted Fixed OH ($120,000) - Applied Fixed OH (10,800 std hrs × $12 = $129,600) = $9,600 Favorable (producing above denominator volume over-applied fixed overhead)."
    },
    {
      id: "mcq-bar-22",
      section: "BAR",
      unitId: "bar-variance-analysis",
      blueprint: "Area I — Sales Price vs. Sales Volume Variance",
      stem:
        "Static budget expected 5,000 units sold at $40 ($200,000 revenue; CM $15/unit). Actual sales were 5,400 units at $38 ($205,200). What is the Sales Price Variance?",
      options: [
        "$10,800 Unfavorable",
        "$5,200 Favorable",
        "$16,000 Favorable",
        "$10,000 Unfavorable"
      ],
      answerIndex: 0,
      citation: "AICPA BAR Blueprint — Sales Variances",
      explanation:
        "Sales Price Variance = Actual Units (5,400) × (Actual Price $38 - Budgeted Price $40) = $10,800 Unfavorable."
    },
    {
      id: "mcq-bar-23",
      section: "BAR",
      unitId: "bar-wacc-capm",
      blueprint: "Area I — Capital Asset Pricing Model (CAPM)",
      stem:
        "If the risk-free Treasury rate is 4.0%, the expected market return is 10.0%, and a firm's equity beta is 1.25, what is its CAPM cost of common equity?",
      options: [
        "11.5%",
        "12.5%",
        "16.5%",
        "9.0%"
      ],
      answerIndex: 0,
      citation: "AICPA BAR Blueprint — Cost of Capital",
      explanation:
        "CAPM: Ke = Rf + Beta × (Rm - Rf) = 4.0% + 1.25 × (10.0% - 4.0%) = 4.0% + 7.5% = 11.5%."
    },
    {
      id: "mcq-bar-24",
      section: "BAR",
      unitId: "bar-wacc-capm",
      blueprint: "Area I — Weighted Average Cost of Capital (WACC)",
      stem:
        "Kincaid Corp.'s target capital structure is 40% debt (pre-tax cost 8%), 10% preferred stock (cost 10%), and 50% common equity (cost 14%). With a 25% corporate tax rate, what is Kincaid's after-tax WACC?",
      options: [
        "10.20%",
        "10.80%",
        "11.00%",
        "12.00%"
      ],
      answerIndex: 0,
      citation: "AICPA BAR Blueprint — Capital Structure",
      explanation:
        "After-tax debt = 8% × (1 - 0.25) = 6.0%. WACC = (40% × 6.0%) + (10% × 10.0%) + (50% × 14.0%) = 2.4% + 1.0% + 7.0% = 10.20%."
    },
    {
      id: "mcq-bar-25",
      section: "BAR",
      unitId: "bar-wacc-capm",
      blueprint: "Area I — Gordon Dividend Growth Model",
      stem:
        "A stock currently trades at $50.00/share, just paid an annual dividend of $2.00 (D0), and dividends are expected to grow perpetually at 5% per year. Using the constant-growth model, what is the firm's cost of retained earnings?",
      options: [
        "9.0%",
        "9.2%",
        "4.2%",
        "10.0%"
      ],
      answerIndex: 1,
      citation: "AICPA BAR Blueprint — Cost of Equity",
      explanation:
        "D1 = D0 × (1 + g) = $2.00 × 1.05 = $2.10. Ke = (D1 / P0) + g = ($2.10 / $50.00) + 5.0% = 4.2% + 5.0% = 9.2%."
    },
    {
      id: "mcq-bar-26",
      section: "BAR",
      unitId: "bar-wacc-capm",
      blueprint: "Area I — Cost of Preferred Stock",
      stem:
        "Vanguard Inc. issues 6% cumulative $100-par preferred stock at $96 per share net of flotation costs. Assuming a 21% corporate tax rate, what is the firm's cost of preferred stock?",
      options: [
        "4.94%",
        "6.00%",
        "6.25%",
        "4.74%"
      ],
      answerIndex: 2,
      citation: "AICPA BAR Blueprint — Cost of Capital",
      explanation:
        "Preferred dividends are NOT tax-deductible, so no (1 - t) adjustment applies: Kp = $6.00 / $96.00 = 6.25%."
    },
    {
      id: "mcq-bar-27",
      section: "BAR",
      unitId: "bar-capital-budgeting",
      blueprint: "Area I — Depreciation Tax Shield in Capital Budgeting",
      stem:
        "A new $400,000 machine will be depreciated straight-line to $0 over 4 years for tax purposes. Assuming a 25% corporate tax rate, what is the annual cash inflow from the depreciation tax shield?",
      options: [
        "$25,000",
        "$75,000",
        "$100,000",
        "$0 (depreciation is noncash)"
      ],
      answerIndex: 0,
      citation: "AICPA BAR Blueprint — Capital Budgeting",
      explanation:
        "Annual tax depreciation = $400,000 / 4 = $100,000. Depreciation tax shield = $100,000 × 25% tax rate = $25,000 cash tax savings each year."
    },
    {
      id: "mcq-bar-28",
      section: "BAR",
      unitId: "bar-capital-budgeting",
      blueprint: "Area I — Working Capital Recovery & Salvage Tax Effect",
      stem:
        "At the end of a 5-year project, an old machine with a tax book value of $10,000 is sold for $30,000 salvage cash, and $40,000 of initial working capital is released. With a 20% tax rate, what is the net terminal non-operating cash inflow?",
      options: [
        "$66,000",
        "$70,000",
        "$64,000",
        "$58,000"
      ],
      answerIndex: 0,
      citation: "AICPA BAR Blueprint — Capital Budgeting",
      explanation:
        "Taxable gain on salvage = $30,000 - $10,000 = $20,000 -> tax = $4,000. After-tax salvage = $30,000 - $4,000 = $26,000. Add $40,000 tax-free working capital recovery = $66,000."
    },
    {
      id: "mcq-bar-29",
      section: "BAR",
      unitId: "bar-capital-budgeting",
      blueprint: "Area I — NPV vs. IRR for Mutually Exclusive Projects",
      stem:
        "When evaluating two mutually exclusive projects of different scales (Project A: NPV $95k, IRR 16%; Project B: NPV $60k, IRR 24%, both above 10% WACC), which project should management choose under shareholder wealth maximization?",
      options: [
        "Project B because its IRR (24%) is higher",
        "Project A because it generates the higher positive Net Present Value ($95k)",
        "Neither unless payback is under 2 years",
        "Whichever has the lower initial outlay"
      ],
      answerIndex: 1,
      citation: "AICPA BAR Blueprint — Capital Allocation",
      explanation:
        "When NPV and IRR conflict on mutually exclusive projects (due to scale or cash-flow timing differences), NPV is superior because it measures absolute dollar wealth added assuming reinvestment at the WACC."
    },
    {
      id: "mcq-bar-30",
      section: "BAR",
      unitId: "bar-capital-budgeting",
      blueprint: "Area I — Profitability Index (Capital Rationing)",
      stem:
        "Project Alpha requires a $250,000 initial investment and produces future cash inflows with a Present Value of $325,000 (NPV = $75,000). What is Project Alpha's Profitability Index (PI)?",
      options: [
        "0.30",
        "1.30",
        "0.77",
        "1.75"
      ],
      answerIndex: 1,
      citation: "AICPA BAR Blueprint — Capital Rationing",
      explanation:
        "Profitability Index = PV of Future Cash Flows / Initial Investment = $325,000 / $250,000 = 1.30 (equivalently, 1 + NPV/I0)."
    },
    {
      id: "mcq-bar-31",
      section: "BAR",
      unitId: "bar-business-combinations",
      blueprint: "Area II — ASC 805 Acquisition Accounting & NCI (Full Goodwill)",
      stem:
        "Parent Co. paid $720,000 for 80% of Sub Co.'s voting stock. On the acquisition date, the fair value of the 20% Noncontrolling Interest (NCI) was $180,000, and Sub's identifiable net assets had a fair value of $760,000. Under US GAAP (ASC 805), what total Goodwill is recognized on the consolidated balance sheet?",
      options: [
        "$112,000",
        "$140,000",
        "$180,000",
        "$152,000"
      ],
      answerIndex: 1,
      citation: "ASC 805-30-30-1",
      explanation:
        "US GAAP uses the full-goodwill method: Implied total consideration + FV of NCI ($720,000 + $180,000 = $900,000) minus FV of identifiable net assets ($760,000) = $140,000 total goodwill."
    },
    {
      id: "mcq-bar-32",
      section: "BAR",
      unitId: "bar-business-combinations",
      blueprint: "Area II — Bargain Purchase Gain (ASC 805)",
      stem:
        "Apex Corp. acquired 100% of distressed Target Inc.'s net assets for $420,000 cash. After reassessing all valuations, Target's identifiable net assets had an acquisition-date fair value of $500,000. How does Apex account for the $80,000 difference?",
      options: [
        "Record negative goodwill as a deferred credit amortized over 10 years",
        "Recognize an $80,000 ordinary gain immediately in earnings on the acquisition date",
        "Credit Additional Paid-In Capital for $80,000",
        "Reduce identifiable fixed assets proportionally by $80,000"
      ],
      answerIndex: 1,
      citation: "ASC 805-30-25-2",
      explanation:
        "Under ASC 805, after verifying asset/liability measurements, any excess of net identifiable fair value over consideration paid (bargain purchase) is recognized immediately as a gain in Net Income."
    },
    {
      id: "mcq-bar-33",
      section: "BAR",
      unitId: "bar-business-combinations",
      blueprint: "Area II — Acquisition Transaction vs. Stock Issuance Costs (ASC 805)",
      stem:
        "To acquire Sub Inc., Parent Co. issued common stock worth $1,000,000 and paid $45,000 in investment banker/legal merger fees PLUS $18,000 in SEC stock registration and printing costs. How are the $45,000 and $18,000 costs treated?",
      options: [
        "Both ($63,000) are added to Goodwill",
        "$45,000 merger fees are expensed immediately; $18,000 stock issuance costs reduce APIC",
        "Both ($63,000) are expensed immediately",
        "$45,000 reduces APIC; $18,000 is expensed"
      ],
      answerIndex: 1,
      citation: "ASC 805-10-25-23",
      explanation:
        "Direct acquisition costs (legal, advisory, accounting fees) are expensed as incurred, whereas costs of registering and issuing equity securities reduce Additional Paid-In Capital."
    },
    {
      id: "mcq-bar-34",
      section: "BAR",
      unitId: "bar-business-combinations",
      blueprint: "Area II — Contingent Consideration & Measurement Period (ASC 805)",
      stem:
        "Under ASC 805, what is the maximum length of the measurement period during which an acquirer may retrospectively adjust provisional acquisition-date amounts for new information about facts existing on the acquisition date?",
      options: [
        "90 days from the acquisition date",
        "End of the acquirer's fiscal year",
        "One year from the acquisition date",
        "Three years from the acquisition date"
      ],
      answerIndex: 2,
      citation: "ASC 805-10-25-14",
      explanation:
        "The measurement period cannot exceed one year from the acquisition date; adjustments outside that window (or from post-acquisition events) generally flow through current earnings."
    },
    {
      id: "mcq-bar-35",
      section: "BAR",
      unitId: "bar-consolidations-interco",
      blueprint: "Area II — Intercompany Inventory Profit Elimination (ASC 810)",
      stem:
        "During Year 1, Parent sold inventory costing $60,000 to its 100%-owned Sub for $90,000. By Dec 31, Year 1, Sub had resold two-thirds of the goods to outside customers and still held one-third ($30,000 transfer price) in ending inventory. What intercompany unrealized profit must be eliminated in Year 1 consolidation?",
      options: [
        "$10,000",
        "$20,000",
        "$30,000",
        "$90,000"
      ],
      answerIndex: 0,
      citation: "ASC 810-10-45-8",
      explanation:
        "Total markup = $90,000 - $60,000 = $30,000 (33.33% gross margin). One-third remains unsold in Sub's ending inventory, so unrealized profit = 1/3 × $30,000 = $10,000 (Dr. COGS $10k / Cr. Inventory $10k; also eliminate $90k Sales/COGS)."
    },
    {
      id: "mcq-bar-36",
      section: "BAR",
      unitId: "bar-consolidations-interco",
      blueprint: "Area II — Upstream Intercompany Sales & NCI Adjustment",
      stem:
        "An 80%-owned Subsidiary sells merchandise to Parent at a $40,000 profit (upstream sale), and 25% remains in Parent's ending inventory at year-end. How is the $10,000 unrealized profit deferral shared between Controlling Interest and Noncontrolling Interest (NCI)?",
      options: [
        "100% reduces Controlling Interest Net Income",
        "$8,000 reduces Controlling Interest Net Income and $2,000 reduces NCI Net Income",
        "$10,000 reduces NCI Net Income",
        "Upstream profits are never eliminated when NCI exists"
      ],
      answerIndex: 1,
      citation: "ASC 810-10-45-6",
      explanation:
        "In an UPSTREAM sale (Sub -> Parent), the unrealized profit originated in the Sub's books, so the $10,000 deferral reduces consolidated Net Income proportionally: 80% ($8,000) from Controlling Interest and 20% ($2,000) from NCI."
    },
    {
      id: "mcq-bar-37",
      section: "BAR",
      unitId: "bar-consolidations-interco",
      blueprint: "Area II — Intercompany Depreciable Asset Gain Elimination",
      stem:
        "On Jan 1, Year 1, Parent sells equipment (Carrying Value $80,000, 5-year remaining life) to its wholly-owned Sub for $100,000. On the Year 1 consolidated financial statements, by what net amount is Year 1 consolidated Depreciation Expense reduced?",
      options: [
        "$0",
        "$4,000",
        "$16,000",
        "$20,000"
      ],
      answerIndex: 1,
      citation: "ASC 810-10-45-1",
      explanation:
        "Sub depreciates $100k / 5 = $20,000/yr instead of historical $80k / 5 = $16,000/yr. Consolidating eliminates the $20,000 intercompany gain and reverses the $4,000 excess annual depreciation ($20,000 / 5 yrs)."
    },
    {
      id: "mcq-bar-38",
      section: "BAR",
      unitId: "bar-consolidations-interco",
      blueprint: "Area II — Variable Interest Entities (VIEs)",
      stem:
        "Under ASC 810, which enterprise is the Primary Beneficiary required to consolidate a Variable Interest Entity (VIE)?",
      options: [
        "Any enterprise owning more than 50% of the VIE's common shares regardless of voting power",
        "The enterprise with BOTH (1) the power to direct the activities that most significantly impact the VIE's economic performance AND (2) the obligation to absorb losses or right to receive benefits that could potentially be significant to the VIE",
        "The bank holding the senior mortgage on the VIE's real estate",
        "No enterprise ever consolidates a VIE"
      ],
      answerIndex: 1,
      citation: "ASC 810-10-25-38A",
      explanation:
        "VIE consolidation follows the power-plus-economics model rather than majority voting equity."
    },
    {
      id: "mcq-bar-39",
      section: "BAR",
      unitId: "bar-derivatives-fx",
      blueprint: "Area II — Fair Value Hedge vs. Cash Flow Hedge (ASC 815)",
      stem:
        "Delta Co. enters into a derivative contract properly designated as a Cash Flow Hedge of a forecasted inventory purchase. At Dec 31, the derivative has an effective fair value gain of $15,000. How is the $15,000 gain reported in Year 1?",
      options: [
        "In Net Income immediately",
        "In Other Comprehensive Income (OCI) until the hedged forecasted transaction affects earnings",
        "As a deferred liability",
        "Ignored until settlement"
      ],
      answerIndex: 1,
      citation: "ASC 815-30-35-3",
      explanation:
        "Cash flow hedge derivative gains/losses are reported in OCI and reclassified into earnings in the period the hedged forecasted transaction impacts earnings (whereas Fair Value hedge gains/losses hit Net Income immediately alongside the hedged item)."
    },
    {
      id: "mcq-bar-40",
      section: "BAR",
      unitId: "bar-derivatives-fx",
      blueprint: "Area II — Foreign Currency Translation vs. Remeasurement (ASC 830)",
      stem:
        "A U.S. parent translates the financial statements of a self-contained European subsidiary whose functional currency is the Euro (EUR) into U.S. Dollars (USD) using the Current Rate Method. At what exchange rates are Assets/Liabilities translated, and where does the translation adjustment go?",
      options: [
        "Historical rates for nonmonetary items; Remeasurement gain/loss in Net Income",
        "Current year-end spot rate for all assets and liabilities; Translation adjustment in Other Comprehensive Income (OCI)",
        "Weighted-average rate for assets and liabilities; Translation adjustment in Net Income",
        "Current rate for monetary items only"
      ],
      answerIndex: 1,
      citation: "ASC 830-30-45",
      explanation:
        "Current Rate Method (functional currency = local currency -> reporting currency): Assets/Liabilities at year-end current rate, Income Statement at weighted-average rate, and translation adjustment to OCI (Temporal/Remeasurement hits Net Income)."
    },
    {
      id: "mcq-bar-41",
      section: "BAR",
      unitId: "bar-derivatives-fx",
      blueprint: "Area II — Foreign Currency Transaction Gains/Losses (ASC 830)",
      stem:
        "On Dec 1, Year 1, a U.S. importer buys inventory on credit for 100,000 EUR when the spot rate is $1.10/EUR. At Dec 31, Year 1, the spot rate is $1.14/EUR (invoice paid Jan 15, Year 2). What FX transaction gain or loss is recognized in Year 1 Net Income?",
      options: [
        "$4,000 FX loss in Year 1 Net Income",
        "$4,000 FX gain in Year 1 OCI",
        "$0 until cash is paid on Jan 15, Year 2",
        "$4,000 added to Inventory cost"
      ],
      answerIndex: 0,
      citation: "ASC 830-20-35-1",
      explanation:
        "Foreign-currency denominated payables are remeasured at each balance sheet date. Because the Euro strengthened ($110,000 payable -> $114,000 payable), the importer owes $4,000 more -> $4,000 FX transaction loss in Year 1 Net Income."
    },
    {
      id: "mcq-bar-42",
      section: "BAR",
      unitId: "bar-derivatives-fx",
      blueprint: "Area II — Fair Value Hedge of Fixed-Rate Debt",
      stem:
        "A firm uses an interest rate swap (receive-fixed, pay-variable) to hedge the fair value of its fixed-rate bonds payable. If interest rates fall and the swap increases in value by $22,000 while the hedged bond liability increases in value by $21,500, what is the net impact on current earnings?",
      options: [
        "$500 net gain in Net Income",
        "$22,000 gain in OCI",
        "$0",
        "$43,500 loss in Net Income"
      ],
      answerIndex: 0,
      citation: "ASC 815-25-35-1",
      explanation:
        "In a Fair Value Hedge, BOTH the derivative gain (+$22,000) and the change in fair value of the hedged liability (-$21,500) are recognized directly in current earnings -> +$500 net gain."
    },
    {
      id: "mcq-bar-43",
      section: "BAR",
      unitId: "bar-stock-comp-leases",
      blueprint: "Area II — Share-Based Compensation (ASC 718)",
      stem:
        "On Jan 1, Year 1, TechCorp grants 10,000 employee stock options (fair value $12/option on grant date) that cliff-vest after 3 years of service (0% expected forfeitures). By Dec 31, Year 1, stock price rises so the option fair value is $18. What compensation expense does TechCorp record in Year 1?",
      options: [
        "$40,000",
        "$60,000",
        "$120,000",
        "$180,000"
      ],
      answerIndex: 0,
      citation: "ASC 718-10-30-2",
      explanation:
        "Equity-classified awards are measured at GRANT-DATE fair value ($12 × 10,000 = $120,000)—NOT remeasured at year-end—and expensed evenly over the 3-year requisite service period ($120,000 / 3 = $40,000/yr)."
    },
    {
      id: "mcq-bar-44",
      section: "BAR",
      unitId: "bar-stock-comp-leases",
      blueprint: "Area II — Lessor Sales-Type vs. Direct Financing Lease (ASC 842)",
      stem:
        "When a manufacturer-lessor transfers control of equipment (Cost $300,000, Fair Value $380,000) under a 5-year noncancelable lease where PV of lease payments equals $380,000, how is the lease classified and when is the $80,000 dealer profit recognized?",
      options: [
        "Direct Financing Lease; $80,000 deferred over 5 years",
        "Sales-Type Lease; $80,000 selling profit recognized immediately at commencement",
        "Operating Lease; $380,000 recognized over 5 years",
        "Short-Term Lease"
      ],
      answerIndex: 1,
      citation: "ASC 842-30-25-1",
      explanation:
        "When a lease meets OWNES criteria (control transfers), it is a Sales-Type Lease for the lessor, and any difference between Fair Value ($380k) and Carrying Cost ($300k) is recognized as selling profit immediately at commencement."
    },
    {
      id: "mcq-bar-45",
      section: "BAR",
      unitId: "bar-stock-comp-leases",
      blueprint: "Area II — Software Costs: Commercial Sale vs. Internal Use",
      stem:
        "Under US GAAP, when are software development costs CAPITALIZED for (1) software developed to be SOLD/LEASED externally (ASC 985-20) versus (2) internal-use / cloud software (ASC 350-40)?",
      options: [
        "External sale: after technological feasibility is established; Internal use: during the application development stage",
        "Both are expensed 100% until commercial release",
        "External sale: during preliminary planning; Internal use: only after training",
        "Both are capitalized from Day 1 of research"
      ],
      answerIndex: 0,
      citation: "ASC 985-20 & ASC 350-40",
      explanation:
        "For external sale (ASC 985-20), R&D is expensed until technological feasibility is reached (capitalized until general release). For internal-use software (ASC 350-40), preliminary project costs are expensed, application development costs are capitalized, and post-implementation/training costs are expensed."
    },
    {
      id: "mcq-bar-46",
      section: "BAR",
      unitId: "bar-stock-comp-leases",
      blueprint: "Area II — Cloud Computing Hosting Arrangements (ASU 2018-15)",
      stem:
        "Under ASC 350-40 (ASU 2018-15), when a customer enters into a cloud computing hosting arrangement that is a service contract (no software license), how are implementation costs incurred during the application development stage accounted for?",
      options: [
        "Expensed immediately as R&D",
        "Capitalized as a prepaid/other asset and amortized over the term of the hosting arrangement (including reasonably certain renewals)",
        "Recorded as Goodwill",
        "Charged directly to Retained Earnings"
      ],
      answerIndex: 1,
      citation: "ASC 350-40-25-18",
      explanation:
        "Implementation costs in a cloud service contract follow the same internal-use capitalization stages (capitalize application development costs) and are amortized as an operating expense (not D&A) over the hosting term."
    },
    {
      id: "mcq-bar-47",
      section: "BAR",
      unitId: "bar-gasb-gov",
      blueprint: "Area III — GASB 34 Major Fund 10% and 5% Criteria",
      stem:
        "Under GASB 34, aside from the General Fund (always major), when MUST a governmental or enterprise fund be reported as a Major Fund?",
      options: [
        "Only if its total fund balance exceeds $10 million",
        "When the fund is at least 10% of the total for its category (governmental or enterprise) AND at least 5% of the combined total of all governmental and enterprise funds for the same element (assets+deferred outflows, liabilities+deferred inflows, revenues, or expenditures/expenses)",
        "When it has at least 5% of General Fund revenues",
        "Only when funded by federal grants"
      ],
      answerIndex: 1,
      citation: "GASB Statement No. 34, para. 76",
      explanation:
        "Both the 10% category test AND the 5% combined governmental+enterprise test must be met for at least one of the four elements (Assets+Deferred Outflows, Liabilities+Deferred Inflows, Revenues, or Expenditures/Expenses)."
    },
    {
      id: "mcq-bar-48",
      section: "BAR",
      unitId: "bar-gasb-gov",
      blueprint: "Area III — Governmental Fund to Government-Wide Reconciliation",
      stem:
        "When reconciling Governmental Funds (modified accrual) to Government-Wide Statement of Activities (full accrual) under GASB 34, how are $500,000 of general capital outlays and $200,000 of general bond principal repayments adjusted?",
      options: [
        "Both are subtracted from the Change in Fund Balances",
        "Both are ADDED back to the Change in Fund Balances (while current depreciation expense is subtracted)",
        "$500k is added and $200k is subtracted",
        "Neither requires reconciliation"
      ],
      answerIndex: 1,
      citation: "GASB Statement No. 34",
      explanation:
        "Governmental funds expensed $500k capital outlays and $200k bond principal repayments as expenditures; on government-wide full accrual, capital outlays become assets (+$500k) and principal repayments reduce debt (+$200k), while annual depreciation is subtracted."
    },
    {
      id: "mcq-bar-49",
      section: "BAR",
      unitId: "bar-gasb-gov",
      blueprint: "Area III — Encumbrances & Fund Balance Classifications (GASB 54)",
      stem:
        "Under GASB 54, which of the following fund balance classifications represents resources constrained by external parties (such as bond covenants, grantors, or enabling legislation) versus constraints imposed by the government's own highest decision-making authority (e.g., City Council ordinance)?",
      options: [
        "Restricted (external) vs. Committed (highest internal authority)",
        "Assigned (external) vs. Unassigned (internal)",
        "Nonspendable (external) vs. Restricted (internal)",
        "Committed (external) vs. Assigned (internal)"
      ],
      answerIndex: 0,
      citation: "GASB Statement No. 54",
      explanation:
        "GASB 54 hierarchy: Nonspendable -> Restricted (external/constitutional/enabling legislation) -> Committed (formal action of highest decision-making body) -> Assigned (intended use by body/official) -> Unassigned (General Fund residual)."
    },
    {
      id: "mcq-bar-50",
      section: "BAR",
      unitId: "bar-gasb-gov",
      blueprint: "Area III — Fiduciary Funds (GASB 84)",
      stem:
        "Under GASB 84 (Fiduciary Activities), which four fiduciary fund types exist in state and local government financial reporting?",
      options: [
        "General, Special Revenue, Capital Projects, and Debt Service",
        "Pension (and Other Employee Benefit) Trust, Investment Trust, Private-Purpose Trust, and Custodial Funds",
        "Enterprise, Internal Service, Permanent, and Custodial Funds",
        "Agency, Special Assessment, Trust, and Enterprise Funds"
      ],
      answerIndex: 1,
      citation: "GASB Statement No. 84",
      explanation:
        "GASB 84 replaced 'Agency Funds' with 'Custodial Funds'. The four fiduciary funds are Pension/OPEB Trust, Investment Trust, Private-Purpose Trust, and Custodial Funds—all reported on full accrual and excluded from Government-Wide statements."
    },

    /* ===================== EXPANDED ISC BANK (+40 MCQs = 50 ISC) ===================== */
    {
      id: "mcq-isc-11",
      section: "ISC",
      unitId: "isc-blueprint-architecture",
      blueprint: "Area I — IT Governance & COBIT",
      stem:
        "Under the COBIT governance framework, which distinction separates Enterprise IT Governance from IT Management?",
      options: [
        "Governance sets encryption key lengths; Management signs audit reports",
        "Governance (Board/Executive) evaluates, directs, and monitors alignment with stakeholder needs; Management plans, builds, runs, and monitors activities to achieve governance direction",
        "Governance handles daily helpdesk tickets; Management owns all equity shares",
        "There is no distinction—both terms refer exclusively to firewall rule changes"
      ],
      answerIndex: 1,
      citation: "COBIT 2019 / AICPA ISC Blueprint Area I",
      explanation:
        "COBIT separates Governance (Evaluate, Direct, Monitor — EDM, overseen by the Board) from Management (Align/Plan/Organize, Build/Acquire/Implement, Deliver/Service/Support, Monitor/Evaluate/Assess — PBRM)."
    },
    {
      id: "mcq-isc-12",
      section: "ISC",
      unitId: "isc-blueprint-architecture",
      blueprint: "Area I — OLTP vs. OLAP & ERP Architecture",
      stem:
        "Which database architecture is specifically optimized for real-time day-to-day sales order entry and inventory updates (ACID transactions) rather than multi-dimensional historical executive analytics?",
      options: [
        "OLAP (Online Analytical Processing) data warehouse",
        "OLTP (Online Transaction Processing) relational database",
        "Cold tape archival storage",
        "Data lakehouse star-schema rollup"
      ],
      answerIndex: 1,
      citation: "AICPA ISC Blueprint Area I — Enterprise Architecture",
      explanation:
        "OLTP systems use normalized tables to process high volumes of short, real-time operational transactions with ACID integrity, whereas OLAP systems use denormalized star/snowflake schemas for complex historical queries."
    },
    {
      id: "mcq-isc-13",
      section: "ISC",
      unitId: "isc-blueprint-architecture",
      blueprint: "Area I — Change Management & Separation of Environments",
      stem:
        "In a well-controlled ERP System Development Life Cycle (SDLC), why must developers be strictly prohibited from having direct write access to the production environment?",
      options: [
        "To improve CPU clock speed in production",
        "To prevent unauthorized, untested, or malicious code changes from bypassing peer review, QA testing, and change approval",
        "To eliminate the need for database backups",
        "Because developers cannot use SQL"
      ],
      answerIndex: 1,
      citation: "AICPA ISC Blueprint Area I — Change Management Controls",
      explanation:
        "Segregating Development, QA/Test, and Production environments (and restricting production migration to independent release operations after formal approval) prevents unapproved or fraudulent code deployments."
    },
    {
      id: "mcq-isc-14",
      section: "ISC",
      unitId: "isc-blueprint-architecture",
      blueprint: "Area I — Cloud Service Models (IaaS / PaaS / SaaS)",
      stem:
        "When an accounting firm migrates its general ledger platform to a Software-as-a-Service (SaaS) cloud provider, which security responsibility ALWAYS remains with the customer (shared responsibility model)?",
      options: [
        "Physical biometric security of the cloud provider's data center racks",
        "Patching the cloud hypervisor and host operating system",
        "Managing user access provisioning, role-based permissions, MFA enforcement, and data classification",
        "Replacing failed hard drives inside the cloud provider's storage array"
      ],
      answerIndex: 2,
      citation: "AICPA ISC Blueprint Area I — Cloud Shared Responsibility",
      explanation:
        "Even under SaaS, the customer remains accountable for identity/access governance (provisioning, RBAC, termination, MFA), configuration of tenant security settings, and data ownership."
    },
    {
      id: "mcq-isc-15",
      section: "ISC",
      unitId: "isc-cia-triad",
      blueprint: "Area II — CIA Triad Pillars",
      stem:
        "An attacker executes a Distributed Denial-of-Service (DDoS) flood that takes a hospital's patient scheduling portal offline for 6 hours without stealing or altering any records. Which pillar of the CIA Triad is primarily compromised?",
      options: [
        "Confidentiality",
        "Integrity",
        "Availability",
        "Non-repudiation"
      ],
      answerIndex: 2,
      citation: "AICPA ISC Blueprint Area II — CIA Triad",
      explanation:
        "DDoS attacks exhaust bandwidth or compute capacity so authorized users cannot access systems when needed—a direct breach of Availability."
    },
    {
      id: "mcq-isc-16",
      section: "ISC",
      unitId: "isc-cia-triad",
      blueprint: "Area II — Multi-Factor Authentication (MFA)",
      stem:
        "Which login combination qualifies as true Multi-Factor Authentication (MFA)?",
      options: [
        "Username + password + a security question ('mother's maiden name')",
        "Password (something you know) + hardware FIDO2 token or authenticator app OTP (something you have)",
        "Two different passwords entered on consecutive screens",
        "Fingerprint scan + iris scan only (both biometrics)"
      ],
      answerIndex: 1,
      citation: "NIST SP 800-63B / ISC Blueprint Area II",
      explanation:
        "True MFA requires credentials from at least TWO distinct authentication categories: Knowledge (password/PIN), Possession (smartcard/OTP token), or Inherence (biometric)."
    },
    {
      id: "mcq-isc-17",
      section: "ISC",
      unitId: "isc-cia-triad",
      blueprint: "Area II — Access Control Models (RBAC vs. MAC vs. ABAC)",
      stem:
        "An ERP system restricts invoice-approval buttons to users assigned the 'AP_Manager' job profile rather than granting permissions individually by username. Which access control model is this?",
      options: [
        "Discretionary Access Control (DAC)",
        "Role-Based Access Control (RBAC)",
        "Mandatory Access Control (MAC) via Top-Secret clearance labels",
        "Zero-trust network segmentation only"
      ],
      answerIndex: 1,
      citation: "AICPA ISC Blueprint Area II — Logical Access",
      explanation:
        "RBAC maps permissions to organizational job roles (supporting least privilege and clean segregation of duties) rather than individual identities or owner discretion."
    },
    {
      id: "mcq-isc-18",
      section: "ISC",
      unitId: "isc-cia-triad",
      blueprint: "Area II — Principle of Least Privilege & User Recertification",
      stem:
        "When an employee transfers from Accounts Payable to Sales, why does periodic user access review/recertification fail if 'privilege creep' is not caught?",
      options: [
        "The user accumulates legacy AP payment permissions alongside new Sales rights, violating least privilege and segregation of duties",
        "The employee's password automatically expires",
        "Database normalization degrades to 1NF",
        "Encryption keys switch from AES-256 to RSA"
      ],
      answerIndex: 0,
      citation: "AICPA ISC Blueprint Area II — Identity Governance",
      explanation:
        "Privilege creep occurs when employees retain old access rights after transfers or promotions, creating toxic SoD combinations unless periodic recertification and automated HR-driven deprovisioning revoke old roles."
    },
    {
      id: "mcq-isc-19",
      section: "ISC",
      unitId: "isc-nist-identify-tiers",
      blueprint: "Area II — NIST CSF 2.0 Core Functions",
      stem:
        "Under the updated NIST Cybersecurity Framework (CSF 2.0), which core function was newly elevated to sit alongside Identify, Protect, Detect, Respond, and Recover to oversee cybersecurity strategy, risk appetite, roles, and policy?",
      options: [
        "Audit",
        "Govern",
        "Encrypt",
        "Contain"
      ],
      answerIndex: 1,
      citation: "NIST Cybersecurity Framework (CSF) 2.0",
      explanation:
        "NIST CSF 2.0 added 'Govern' (GV) as the overarching 6th core function overseeing organizational context, risk management strategy, roles/responsibilities, policy, and supply chain risk."
    },
    {
      id: "mcq-isc-20",
      section: "ISC",
      unitId: "isc-nist-identify-tiers",
      blueprint: "Area II — NIST CSF Identify vs. Protect Functions",
      stem:
        "Maintaining an authoritative hardware/software asset inventory and conducting an enterprise cyber risk assessment map primarily to which NIST CSF function?",
      options: [
        "Identify",
        "Protect",
        "Detect",
        "Recover"
      ],
      answerIndex: 0,
      citation: "NIST CSF — Identify Function",
      explanation:
        "The Identify function establishes asset management (hardware, software, data flows) and risk assessment so the organization understands what it must protect."
    },
    {
      id: "mcq-isc-21",
      section: "ISC",
      unitId: "isc-nist-identify-tiers",
      blueprint: "Area II — NIST CSF Implementation Tiers (1 to 4)",
      stem:
        "In the NIST CSF, what distinguishes Implementation Tier 4 (Adaptive) from Tier 1 (Partial)?",
      options: [
        "Tier 4 organizations achieve 100% immunity from all cyberattacks",
        "Tier 4 organizations continuously adapt cybersecurity practices based on predictive threat intelligence, lessons learned, and real-time risk indicators, whereas Tier 1 is ad hoc and reactive",
        "Tier 1 organizations must pass a SOC 2 Type 2 audit annually",
        "Tiers measure only firewall hardware throughput"
      ],
      answerIndex: 1,
      citation: "NIST CSF Implementation Tiers",
      explanation:
        "NIST Implementation Tiers (1 Partial -> 2 Risk Informed -> 3 Repeatable -> 4 Adaptive) measure the rigor and maturity of risk management practices—NOT compliance checklists."
    },
    {
      id: "mcq-isc-22",
      section: "ISC",
      unitId: "isc-nist-identify-tiers",
      blueprint: "Area II — NIST CSF Current vs. Target Profiles",
      stem:
        "How does an organization use a NIST CSF 'Current Profile' and 'Target Profile' together?",
      options: [
        "To compare current cybersecurity outcomes against desired target outcomes so management can prioritize gap remediation",
        "To replace the general ledger trial balance",
        "To classify SQL foreign keys",
        "To compute RTO and RPO in minutes"
      ],
      answerIndex: 0,
      citation: "NIST CSF Profiles",
      explanation:
        "Gap analysis between the Current Profile (as-is state) and Target Profile (desired risk-aligned state) produces a prioritized cybersecurity roadmap."
    },
    {
      id: "mcq-isc-23",
      section: "ISC",
      unitId: "isc-nist-respond-recover",
      blueprint: "Area II — NIST SP 800-61 Incident Response Lifecycle",
      stem:
        "Immediately after a Security Operations Center (SOC) confirms that an employee workstation is actively exfiltrating sensitive payroll files to a rogue IP address, which NIST SP 800-61 phase is executed NEXT to stop further damage?",
      options: [
        "Preparation",
        "Containment (isolating the affected host/network segment while preserving forensic evidence)",
        "Post-Incident Lessons Learned",
        "Annual risk assessment"
      ],
      answerIndex: 1,
      citation: "NIST SP 800-61r2 — Incident Response",
      explanation:
        "The incident response sequence is: (1) Preparation -> (2) Detection & Analysis -> (3) Containment, Eradication & Recovery -> (4) Post-Incident Activity (Lessons Learned)."
    },
    {
      id: "mcq-isc-24",
      section: "ISC",
      unitId: "isc-nist-respond-recover",
      blueprint: "Area II — Eradication vs. Recovery",
      stem:
        "During an incident response, the team deletes the attacker's backdoor web shell, patches the exploited Apache vulnerability, and forces password resets across compromised service accounts. Which phase do these actions represent?",
      options: [
        "Eradication (removing root cause and malware artifacts prior to full production restoration)",
        "Detection",
        "Initial Preparation",
        "Preventive access provisioning"
      ],
      answerIndex: 0,
      citation: "NIST SP 800-61r2",
      explanation:
        "Eradication eliminates components of the incident (malware, rogue accounts, unpatched vulnerabilities) so the attacker cannot immediately re-enter during Recovery."
    },
    {
      id: "mcq-isc-25",
      section: "ISC",
      unitId: "isc-nist-respond-recover",
      blueprint: "Area II — Forensic Chain of Custody",
      stem:
        "Why must incident responders document a strict Chain of Custody and generate SHA-256 cryptographic hashes when imaging a compromised server for potential litigation or law enforcement?",
      options: [
        "To reduce storage space on the backup server",
        "To prove the forensic image is an exact, unaltered copy and establish admissibility of digital evidence",
        "To speed up network routing",
        "To satisfy database 3NF normalization"
      ],
      answerIndex: 1,
      citation: "AICPA ISC Blueprint Area II — Digital Forensics",
      explanation:
        "Chain of custody logs who handled evidence when, and cryptographic hashing (SHA-256) mathematically proves integrity (no tampering after acquisition)."
    },
    {
      id: "mcq-isc-26",
      section: "ISC",
      unitId: "isc-nist-respond-recover",
      blueprint: "Area II — SIEM & Continuous Monitoring (Detect Function)",
      stem:
        "What is the primary role of a Security Information and Event Management (SIEM) platform within the NIST Detect function?",
      options: [
        "Aggregating and correlating logs from firewalls, endpoints, and IAM directories in real time to alert on anomalous behavior",
        "Encrypting hard drives at rest",
        "Signing commercial contracts",
        "Performing payroll tax withholding"
      ],
      answerIndex: 0,
      citation: "AICPA ISC Blueprint Area II — Security Monitoring",
      explanation:
        "A SIEM centralizes logs across disparate infrastructure and applies correlation rules/analytics to detect anomalies and trigger incident alerts."
    },
    {
      id: "mcq-isc-27",
      section: "ISC",
      unitId: "isc-cis-controls",
      blueprint: "Area II — CIS Controls Implementation Groups (IG1, IG2, IG3)",
      stem:
        "Under the CIS Critical Security Controls v8, which Implementation Group defines 'Essential Cyber Hygiene'—a minimum baseline of foundational safeguards achievable by small-to-medium enterprises with limited IT staff?",
      options: [
        "Implementation Group 1 (IG1)",
        "Implementation Group 2 (IG2)",
        "Implementation Group 3 (IG3)",
        "Implementation Group 4 (IG4)"
      ],
      answerIndex: 0,
      citation: "CIS Controls v8",
      explanation:
        "IG1 represents Essential Cyber Hygiene (baseline controls for small/general enterprises). IG2 adds controls for organizations managing complex IT infrastructure, and IG3 covers mature enterprises facing sophisticated targeted threats."
    },
    {
      id: "mcq-isc-28",
      section: "ISC",
      unitId: "isc-cis-controls",
      blueprint: "Area II — CIS Control 4: Secure Configuration & Hardening",
      stem:
        "Disabling unnecessary network ports/services, removing default vendor passwords, and enforcing baseline OS security templates across laptops directly satisfies which CIS Control?",
      options: [
        "CIS Control 4 — Secure Configuration of Enterprise Assets and Software",
        "CIS Control 15 — Service Provider Management",
        "CIS Control 18 — Penetration Testing",
        "CIS Control 11 — Data Recovery"
      ],
      answerIndex: 0,
      citation: "CIS Controls v8 — Control 4",
      explanation:
        "System hardening (removing default credentials, closing unused ports, standardizing secure configurations) is the core of CIS Control 4 (mapping to NIST Protect)."
    },
    {
      id: "mcq-isc-29",
      section: "ISC",
      unitId: "isc-cis-controls",
      blueprint: "Area II — Vulnerability Scanning vs. Penetration Testing",
      stem:
        "How does automated Vulnerability Scanning differ from Penetration Testing?",
      options: [
        "Vulnerability scanning only runs on physical doors; penetration testing checks invoices",
        "Vulnerability scanning passively identifies and lists known CVEs/misconfigurations across assets, whereas penetration testing actively simulates an adversary attempting to exploit weaknesses and pivot",
        "Penetration testing is run daily by antivirus; vulnerability scanning requires board approval",
        "They are identical terms"
      ],
      answerIndex: 1,
      citation: "CIS Controls v8 — Controls 7 & 18",
      explanation:
        "Vulnerability scanning inventories known flaws/missing patches (automated, broad), while penetration testing tests actual exploitability and chained attack paths."
    },
    {
      id: "mcq-isc-30",
      section: "ISC",
      unitId: "isc-cis-controls",
      blueprint: "Area II — Patch Management & Remediation SLAs",
      stem:
        "When an organization discovers a critical zero-day vulnerability in its public-facing web portal before an official vendor patch is released, what is the best immediate risk-mitigation action?",
      options: [
        "Wait 90 days for the next quarterly maintenance window",
        "Implement compensating controls immediately (e.g., WAF virtual patching, disabling the vulnerable module, or restricting network exposure) until tested patching is available",
        "Delete all firewall logs",
        "Disable MFA to speed up incident response"
      ],
      answerIndex: 1,
      citation: "CIS Controls v8 — Control 7",
      explanation:
        "When an emergency patch is unavailable or cannot yet be deployed without breaking production, compensating controls (WAF rules, network isolation, feature disablement) reduce exploitability."
    },
    {
      id: "mcq-isc-31",
      section: "ISC",
      unitId: "isc-threats-mitigation",
      blueprint: "Area II — Preventive, Detective & Corrective Controls",
      stem:
        "Classify the following three security controls in exact order: (1) TLS encryption + firewall blocking port 23, (2) Intrusion Detection System (IDS) alerting on suspicious traffic, and (3) restoring clean backups after ransomware:",
      options: [
        "Detective, Corrective, Preventive",
        "Preventive, Detective, Corrective",
        "Corrective, Preventive, Detective",
        "Preventive, Corrective, Detective"
      ],
      answerIndex: 1,
      citation: "AICPA ISC Blueprint Area II — Control Classifications",
      explanation:
        "Preventive controls stop bad events before occurrence (encryption/firewalls); Detective controls alert during/after occurrence (IDS/SIEM logs); Corrective controls restore systems/data after an incident (backups)."
    },
    {
      id: "mcq-isc-32",
      section: "ISC",
      unitId: "isc-threats-mitigation",
      blueprint: "Area II — SQL Injection (SQLi) & Parameterized Queries",
      stem:
        "Which secure coding practice is the most effective defense against SQL Injection attacks in a web-based customer billing portal?",
      options: [
        "Using parameterized queries (prepared statements) that strictly separate SQL code from user-supplied data",
        "Increasing server RAM",
        "Hiding the database server IP address in HTML comments",
        "Switching from HTTPS to HTTP"
      ],
      answerIndex: 0,
      citation: "OWASP Top 10 / AICPA ISC Blueprint Area II",
      explanation:
        "Parameterized queries / prepared statements bind user inputs as literal values rather than executable SQL syntax, neutralizing SQL injection."
    },
    {
      id: "mcq-isc-33",
      section: "ISC",
      unitId: "isc-threats-mitigation",
      blueprint: "Area II — Social Engineering: Phishing vs. Spear Phishing vs. BEC",
      stem:
        "An attacker compromises or spoofs a company CEO's email style and sends an urgent, personalized email to the Controller requesting an immediate $185,000 wire transfer to a 'confidential acquisition vendor.' What specific threat is this?",
      options: [
        "Buffer overflow",
        "Business Email Compromise (BEC) / Whaling spear-phishing",
        "Cross-Site Scripting (XSS)",
        "ARP cache poisoning"
      ],
      answerIndex: 1,
      citation: "AICPA ISC Blueprint Area II — Threat Vectors",
      explanation:
        "BEC/Whaling targets senior executives or finance personnel with tailored social engineering to authorize fraudulent wire transfers—mitigated by out-of-band callback verification and dual wire approval."
    },
    {
      id: "mcq-isc-34",
      section: "ISC",
      unitId: "isc-threats-mitigation",
      blueprint: "Area II — Quantitative Risk Analysis (SLE / ALE)",
      stem:
        "A server asset valued at $500,000 faces a threat with an Exposure Factor (EF) of 40% and an Annualized Rate of Occurrence (ARO) of 0.25 (once every 4 years). What is the Annualized Loss Expectancy (ALE)?",
      options: [
        "$50,000",
        "$125,000",
        "$200,000",
        "$20,000"
      ],
      answerIndex: 0,
      citation: "AICPA ISC Blueprint Area II — Risk Quantification",
      explanation:
        "SLE = Asset Value ($500,000) × EF (40%) = $200,000. ALE = SLE ($200,000) × ARO (0.25) = $50,000 per year."
    },
    {
      id: "mcq-isc-35",
      section: "ISC",
      unitId: "isc-data-normalization",
      blueprint: "Area I — Relational Keys (Primary vs. Foreign Key)",
      stem:
        "In a relational accounting database, how is referential integrity enforced between an INVOICES table and a CUSTOMERS table?",
      options: [
        "Every non-null Customer_ID foreign key value in INVOICES must match an existing Customer_ID primary key value in CUSTOMERS",
        "Both tables must store identical customer addresses in every invoice row",
        "Primary keys may contain NULL values for cash sales",
        "Foreign keys must always be globally unique across invoices"
      ],
      answerIndex: 0,
      citation: "AICPA ISC Blueprint Area I — Relational Database Design",
      explanation:
        "Referential integrity ensures foreign keys point only to valid existing primary keys in the referenced parent table—preventing orphan invoice records."
    },
    {
      id: "mcq-isc-36",
      section: "ISC",
      unitId: "isc-data-normalization",
      blueprint: "Area I — Normal Forms (1NF, 2NF, 3NF)",
      stem:
        "A relational table has a single-column primary key (Vendor_ID) and stores (Vendor_ID, Vendor_Name, Zip_Code, City, State). Because City and State depend on Zip_Code rather than directly on Vendor_ID, which normal form is violated?",
      options: [
        "First Normal Form (1NF) — repeating groups",
        "Second Normal Form (2NF) — partial dependency",
        "Third Normal Form (3NF) — transitive dependency",
        "None; the table is fully normalized"
      ],
      answerIndex: 2,
      citation: "AICPA ISC Blueprint Area I — Normalization",
      explanation:
        "A non-key attribute (City/State) depending on another non-key attribute (Zip_Code) rather than solely on the primary key is a transitive dependency, violating 3NF."
    },
    {
      id: "mcq-isc-37",
      section: "ISC",
      unitId: "isc-data-normalization",
      blueprint: "Area I — SQL JOIN Types & Aggregation",
      stem:
        "An auditor runs a SQL query combining CUSTOMERS (left table) and ORDERS (right table) to find customers who placed ZERO orders during the year. Which join preserves every customer even when no matching row exists in ORDERS?",
      options: [
        "INNER JOIN",
        "LEFT OUTER JOIN (filtering WHERE ORDERS.Order_ID IS NULL)",
        "CROSS JOIN",
        "RIGHT JOIN excluding unmatched left rows"
      ],
      answerIndex: 1,
      citation: "AICPA ISC Blueprint Area I — SQL Data Extraction",
      explanation:
        "LEFT OUTER JOIN returns all rows from the left table (CUSTOMERS) with NULLs for unmatched right-table columns, allowing the auditor to isolate customers with zero orders."
    },
    {
      id: "mcq-isc-38",
      section: "ISC",
      unitId: "isc-data-normalization",
      blueprint: "Area I — ETL vs. ELT Data Pipelines",
      stem:
        "When ingesting raw transaction logs into a modern cloud data warehouse, what differentiates ELT (Extract, Load, Transform) from traditional ETL (Extract, Transform, Load)?",
      options: [
        "ELT loads raw data directly into the target cloud warehouse first and transforms it inside the warehouse using scalable cloud compute",
        "ELT eliminates the Extract step entirely",
        "ETL never cleanses or validates data",
        "ELT can only process CSV files under 1 MB"
      ],
      answerIndex: 0,
      citation: "AICPA ISC Blueprint Area I — Data Pipelines",
      explanation:
        "In ETL, transformations happen on an intermediate staging server before loading; in ELT, raw data lands immediately in the cloud warehouse and is transformed in-place via SQL/compute."
    },
    {
      id: "mcq-isc-39",
      section: "ISC",
      unitId: "isc-data-protection",
      blueprint: "Area II — Symmetric vs. Asymmetric Encryption",
      stem:
        "Why do HTTPS/TLS web sessions use BOTH asymmetric (RSA/ECC) and symmetric (AES-256) cryptography together?",
      options: [
        "Asymmetric encryption safely exchanges/establishes a shared session key without pre-shared secrets, and symmetric AES then encrypts bulk payload data rapidly",
        "Symmetric encryption cannot encrypt text",
        "Asymmetric encryption is 1,000x faster than AES for gigabytes of data",
        "AES provides digital signatures without keys"
      ],
      answerIndex: 0,
      citation: "AICPA ISC Blueprint Area II — Cryptography",
      explanation:
        "Asymmetric (public/private key) solves key distribution and authentication, while symmetric (AES) provides high-speed bulk confidentiality for the active session."
    },
    {
      id: "mcq-isc-40",
      section: "ISC",
      unitId: "isc-data-protection",
      blueprint: "Area II — Digital Signatures (Integrity & Non-Repudiation)",
      stem:
        "How does a sender create a cryptographic Digital Signature on an electronic tax filing so any recipient can verify authenticity and non-repudiation?",
      options: [
        "Encrypt the entire file with the sender's PUBLIC key",
        "Hash the message (e.g., SHA-256) and encrypt the hash digest using the SENDER'S PRIVATE key",
        "Encrypt the hash digest using the recipient's private key",
        "Transmit the file in plaintext Base64"
      ],
      answerIndex: 1,
      citation: "AICPA ISC Blueprint Area II — PKI & Digital Signatures",
      explanation:
        "Signing hashes the document and encrypts the digest with the sender's PRIVATE key; anyone with the sender's PUBLIC key can verify it came from the sender and was not altered."
    },
    {
      id: "mcq-isc-41",
      section: "ISC",
      unitId: "isc-data-protection",
      blueprint: "Area II — Data Loss Prevention (DLP) & Tokenization",
      stem:
        "An e-commerce merchant replaces customer 16-digit credit card numbers in its billing database with random non-sensitive reference strings while storing the actual card numbers inside a hardened PCI-DSS vault. What technique is this?",
      options: [
        "Hashing without salt",
        "Tokenization",
        "Steganography",
        "Data deduplication"
      ],
      answerIndex: 1,
      citation: "AICPA ISC Blueprint Area II — Data Protection",
      explanation:
        "Tokenization substitutes sensitive data (PANs/SSNs) with non-mathematically-reversible surrogate tokens, drastically shrinking PCI-DSS audit scope."
    },
    {
      id: "mcq-isc-42",
      section: "ISC",
      unitId: "isc-data-protection",
      blueprint: "Area II — Privacy Regulations (GDPR, CCPA, HIPAA, GLBA)",
      stem:
        "Which U.S. federal statute specifically governs financial institutions' obligations to safeguard nonpublic personal customer financial information and provide privacy opt-out notices?",
      options: [
        "HIPAA (Health Insurance Portability and Accountability Act)",
        "GLBA (Gramm-Leach-Bliley Act Safeguards Rule)",
        "FERPA",
        "COPPA"
      ],
      answerIndex: 1,
      citation: "GLBA / AICPA ISC Blueprint Area II",
      explanation:
        "GLBA (Gramm-Leach-Bliley Act) applies to financial institutions (including tax/financial advisors); HIPAA covers protected health information; GDPR covers EU residents' personal data."
    },
    {
      id: "mcq-isc-43",
      section: "ISC",
      unitId: "isc-bcdr-resilience",
      blueprint: "Area I/II — Recovery Time Objective (RTO) vs. Recovery Point Objective (RPO)",
      stem:
        "A bank sets a maximum acceptable outage duration of 2 hours to restore wire-transfer processing after a disaster, and requires continuous replication so no more than 5 minutes of transaction data can ever be lost. What are these two targets?",
      options: [
        "RTO = 5 minutes; RPO = 2 hours",
        "RTO = 2 hours; RPO = 5 minutes",
        "MTD = 5 minutes; SLA = 2 hours",
        "ARO = 2 hours; SLE = 5 minutes"
      ],
      answerIndex: 1,
      citation: "AICPA ISC Blueprint — BCDR Metrics",
      explanation:
        "RTO (Recovery Time Objective) = maximum acceptable downtime to restore operations (2 hours). RPO (Recovery Point Objective) = maximum acceptable data loss window measured backward in time (5 minutes)."
    },
    {
      id: "mcq-isc-44",
      section: "ISC",
      unitId: "isc-bcdr-resilience",
      blueprint: "Area I/II — Backup Recovery Sites (Hot vs. Warm vs. Cold)",
      stem:
        "Which disaster recovery facility maintains fully configured, powered servers and near-real-time replicated data capable of taking over production workloads within minutes to a few hours (highest cost, shortest RTO)?",
      options: [
        "Cold site",
        "Warm site",
        "Hot site",
        "Off-site tape vault"
      ],
      answerIndex: 2,
      citation: "AICPA ISC Blueprint — Business Continuity",
      explanation:
        "Hot sites are fully equipped with live hardware, power, network, and synchronized data for near-immediate failover; Warm sites have hardware/power but require data restoration; Cold sites have only physical space/utilities."
    },
    {
      id: "mcq-isc-45",
      section: "ISC",
      unitId: "isc-bcdr-resilience",
      blueprint: "Area I/II — Backup Types (Full, Incremental, Differential)",
      stem:
        "If an organization runs a Full backup on Sunday night and Differential backups Monday through Thursday, how many backup sets must be restored if the server fails Friday morning?",
      options: [
        "Five sets (Sunday Full + Mon, Tue, Wed, Thu)",
        "Two sets (Sunday Full + Thursday's latest Differential backup)",
        "One set (Thursday only)",
        "Three sets"
      ],
      answerIndex: 1,
      citation: "AICPA ISC Blueprint — Data Backup & Recovery",
      explanation:
        "A Differential backup captures ALL changes since the last Full backup—so restoration needs only the last Full backup plus the most recent Differential (faster restore than Incremental, which requires Full + every daily Incremental)."
    },
    {
      id: "mcq-isc-46",
      section: "ISC",
      unitId: "isc-bcdr-resilience",
      blueprint: "Area I/II — DR Testing Methods (Tabletop vs. Parallel vs. Full Interruption)",
      stem:
        "Which disaster recovery testing exercise actually shifts live production workloads to the failover site while keeping the primary site running to verify business continuity without halting real customer operations?",
      options: [
        "Checklist / Desk review",
        "Tabletop walkthrough",
        "Parallel test",
        "Full-interruption cutover test"
      ],
      answerIndex: 2,
      citation: "AICPA ISC Blueprint — BCDR Testing",
      explanation:
        "A Parallel test runs critical systems at the recovery site simultaneously with primary production operations; Full-interruption shuts down the primary site completely (highest risk)."
    },
    {
      id: "mcq-isc-47",
      section: "ISC",
      unitId: "isc-soc-engagements",
      blueprint: "Area III — SOC 1 vs. SOC 2 vs. SOC 3 Reports",
      stem:
        "A cloud SaaS HR vendor wants to publish a Trust Services Criteria attestation badge and summary report publicly on its marketing website for prospective customers without revealing confidential system architecture details. Which report fits best?",
      options: [
        "SOC 1 Type 2 Report",
        "SOC 2 Type 2 Report",
        "SOC 3 General-Use Report",
        "Agreed-Upon Procedures Report"
      ],
      answerIndex: 2,
      citation: "AICPA SOC Framework (SSAE 18 / AT-C 205)",
      explanation:
        "SOC 3 covers the Trust Services Criteria (Security, Availability, Processing Integrity, Confidentiality, Privacy) in a general-use format suitable for public websites; SOC 1 and SOC 2 are restricted-use reports."
    },
    {
      id: "mcq-isc-48",
      section: "ISC",
      unitId: "isc-soc-engagements",
      blueprint: "Area III — SOC 2 Trust Services Criteria (Mandatory Category)",
      stem:
        "When a service organization engages a CPA to perform a SOC 2 examination, which Trust Services Criteria category is ALWAYS mandatory in every SOC 2 engagement?",
      options: [
        "Privacy",
        "Processing Integrity",
        "Security (Common Criteria)",
        "Confidentiality"
      ],
      answerIndex: 2,
      citation: "AICPA Trust Services Criteria (TSP § 100)",
      explanation:
        "Security (the Common Criteria, CC1–CC9) is required in every SOC 2 engagement; Availability, Processing Integrity, Confidentiality, and Privacy are optional add-on categories."
    },
    {
      id: "mcq-isc-49",
      section: "ISC",
      unitId: "isc-soc-engagements",
      blueprint: "Area III — Subservice Organizations: Carve-Out vs. Inclusive Method",
      stem:
        "A SaaS accounting provider hosts its servers on AWS (a subservice organization) and elects the CARVE-OUT method in its SOC 2 report. How are AWS's physical and environmental controls treated in the SaaS provider's SOC 2 report?",
      options: [
        "AWS's controls are tested directly by the SaaS auditor and included in the opinion",
        "AWS's controls are excluded from the scope of the SaaS provider's system description and auditor testing, while Complementary Subservice Organization Controls (CSOCs) expected of AWS are disclosed",
        "The SaaS auditor must issue an adverse opinion",
        "AWS is treated as a user entity"
      ],
      answerIndex: 1,
      citation: "AICPA SOC Guide / AT-C 205",
      explanation:
        "Under the Carve-Out method, the subservice organization's controls are excluded from the auditor's scope (unlike the Inclusive method, which brings them into scope and requires a subservice management assertion)."
    },
    {
      id: "mcq-isc-50",
      section: "ISC",
      unitId: "isc-soc-engagements",
      blueprint: "Area III — Complementary User Entity Controls (CUECs)",
      stem:
        "In a SOC 1 or SOC 2 report, what are Complementary User Entity Controls (CUECs)?",
      options: [
        "Controls that the user organization's external auditor performs",
        "Controls that the service organization's system design assumes the customer (user entity) has implemented on its own side (such as enforcing MFA or reviewing payroll registers) for control objectives to be achieved",
        "Controls performed solely by the cloud hardware manufacturer",
        "Control deficiencies discovered during fieldwork"
      ],
      answerIndex: 1,
      citation: "AU-C 402 / AICPA SOC Guide",
      explanation:
        "CUECs are user-side controls necessary in combination with the service organization's controls to achieve the stated control objectives or Trust Services Criteria."
    },

    /* ===================== EXPANDED TCP BANK (+40 MCQs = 50 TCP) ===================== */
    {
      id: "mcq-tcp-11",
      section: "TCP",
      unitId: "tcp-blueprint-strategy",
      blueprint: "Area I — Net Investment Income Tax (IRC § 1411)",
      stem:
        "A single taxpayer has Modified AGI of $230,000 ($30,000 above the $200,000 single threshold) and Net Investment Income (taxable interest, dividends, and passive rental income) of $45,000. What is the taxpayer's 3.8% Net Investment Income Tax (NIIT)?",
      options: [
        "$1,140",
        "$1,710",
        "$8,740",
        "$0"
      ],
      answerIndex: 0,
      citation: "IRC § 1411(a)(1)",
      explanation:
        "NIIT = 3.8% × LESSER of (a) Net Investment Income ($45,000) or (b) Excess MAGI over threshold ($230,000 - $200,000 = $30,000). 3.8% × $30,000 = $1,140."
    },
    {
      id: "mcq-tcp-12",
      section: "TCP",
      unitId: "tcp-blueprint-strategy",
      blueprint: "Area I — Kiddie Tax (Unearned Income of Minor Children)",
      stem:
        "When does the 'Kiddie Tax' (taxing a child's net unearned income above the statutory threshold at the parents' marginal tax rate) apply?",
      options: [
        "Only to W-2 wages earned by a teenager at a summer job",
        "To unearned investment income (dividends, interest, capital gains) of dependent children under age 19, or full-time students under age 24 whose earned income does not exceed half of their support",
        "To all taxpayers under age 30 regardless of income source",
        "Only to municipal bond interest"
      ],
      answerIndex: 1,
      citation: "IRC § 1(g)",
      explanation:
        "The Kiddie Tax prevents parents from shifting high-bracket investment income to children—applying to unearned income above the inflation-adjusted threshold for children <19 (or full-time students <24 not providing >50% of own support via earned income)."
    },
    {
      id: "mcq-tcp-13",
      section: "TCP",
      unitId: "tcp-blueprint-strategy",
      blueprint: "Area I — Tax-Loss Harvesting & Bunching Itemized Deductions",
      stem:
        "Which year-end tax planning strategy legitimately allows a cash-basis individual near the Standard Deduction threshold to maximize total deductions across a two-year window?",
      options: [
        "Deferring W-2 wage checks received on Dec 28 by leaving them uncashed until Jan 2",
        "'Bunching' two years of charitable gifts (or using a Donor-Advised Fund) into Year 1 to exceed the Standard Deduction, then taking the Standard Deduction in Year 2",
        "Deducting unrealized losses on stock still held on Dec 31",
        "Selling stock at a loss on Dec 28 and buying identical shares on Jan 5"
      ],
      answerIndex: 1,
      citation: "IRC § 170 / Constructive Receipt & Wash Sale Rules",
      explanation:
        "Bunching itemized charitable contributions (e.g., via a Donor-Advised Fund) in Year 1 while taking the Standard Deduction in Year 2 increases cumulative deductions. Holding uncashed checks violates constructive receipt, and repurchasing within 30 days triggers a wash sale."
    },
    {
      id: "mcq-tcp-14",
      section: "TCP",
      unitId: "tcp-blueprint-strategy",
      blueprint: "Area I — Estimated Tax Safe Harbor (IRC § 6654)",
      stem:
        "For an individual whose prior-year AGI exceeded $150,000, what minimum percentage of current-year or prior-year tax must be paid via withholding/estimated payments to avoid the § 6654 underpayment penalty?",
      options: [
        "80% of current-year tax or 100% of prior-year tax",
        "90% of current-year tax OR 110% of prior-year tax",
        "100% of current-year tax only",
        "75% of current-year tax or 90% of prior-year tax"
      ],
      answerIndex: 1,
      citation: "IRC § 6654(d)(1)",
      explanation:
        "The individual estimated tax safe harbor is the lesser of 90% of current-year tax OR 100% of prior-year tax (110% of prior-year tax if prior-year AGI > $150,000, or $75k MFS)."
    },
    {
      id: "mcq-tcp-15",
      section: "TCP",
      unitId: "tcp-compensation-iso",
      blueprint: "Area I — Qualifying ISO Holding Period & Disposition (IRC § 422)",
      stem:
        "In Year 1 (June 1), Elena is granted 1,000 ISOs at an exercise price of $20/share (FMV $20). In Year 3 (July 1), she exercises all 1,000 ISOs when FMV is $35/share. In Year 5 (September 1), she sells all shares for $50/share. For REGULAR tax purposes, what gain does Elena recognize in Year 5?",
      options: [
        "$15,000 ordinary income and $15,000 capital gain",
        "$30,000 long-term capital gain (and $0 ordinary income)",
        "$15,000 long-term capital gain only",
        "$30,000 ordinary compensation income"
      ],
      answerIndex: 1,
      citation: "IRC § 421(a) & § 422(a)",
      explanation:
        "Because Elena held the shares >2 years from grant (Year 1 -> Year 5) AND >1 year from exercise (Year 3 -> Year 5), it is a qualifying disposition: regular tax recognizes $0 at exercise and $30,000 ($50 - $20 × 1,000) long-term capital gain upon sale."
    },
    {
      id: "mcq-tcp-16",
      section: "TCP",
      unitId: "tcp-compensation-iso",
      blueprint: "Area I — Nonqualified Stock Options (NSOs) Tax Treatment",
      stem:
        "An executive receives Nonqualified Stock Options (NSOs, no readily ascertainable FMV at grant) to buy 500 shares at $10/share. Two years later she exercises when FMV is $28/share, and 14 months later sells at $34/share. What is her income at exercise and at sale?",
      options: [
        "Exercise: $0; Sale: $12,000 LTCG",
        "Exercise: $9,000 ordinary compensation income; Sale: $3,000 LTCG",
        "Exercise: $9,000 LTCG; Sale: $3,000 ordinary income",
        "Exercise: $14,000 ordinary income; Sale: $0"
      ],
      answerIndex: 1,
      citation: "IRC § 83(a)",
      explanation:
        "For NSOs without readily ascertainable grant-date FMV, the bargain spread at exercise ($28 - $10 × 500 = $9,000) is taxed as ordinary W-2 compensation income, giving a stock basis of $28/share. Selling 14 months later at $34 produces $3,000 LTCG ($34 - $28 × 500)."
    },
    {
      id: "mcq-tcp-17",
      section: "TCP",
      unitId: "tcp-compensation-iso",
      blueprint: "Area I — Restricted Stock & Section 83(b) Election",
      stem:
        "On Jan 1, Year 1, a startup founder receives 10,000 shares of restricted stock (fair market value $2/share, 4-year vesting) and timely files an IRC § 83(b) election within 30 days. In Year 4 when the shares vest, FMV is $25/share. What ordinary income does the founder recognize in Year 1 and Year 4?",
      options: [
        "Year 1: $0; Year 4: $250,000 ordinary income",
        "Year 1: $20,000 ordinary income; Year 4: $0 at vesting (future gain taxed as capital gain upon sale)",
        "Year 1: $20,000 ordinary income; Year 4: $230,000 ordinary income",
        "Year 1: $0; Year 4: $20,000 ordinary income"
      ],
      answerIndex: 1,
      citation: "IRC § 83(b)",
      explanation:
        "A § 83(b) election (due within 30 days of transfer) accelerates ordinary income recognition to grant date ($2 × 10,000 = $20,000), starts the capital gains holding period immediately, and eliminates ordinary income at vesting."
    },
    {
      id: "mcq-tcp-18",
      section: "TCP",
      unitId: "tcp-compensation-iso",
      blueprint: "Area I — S Corporation vs. C Corporation Shareholder-Employee Fringe Benefits",
      stem:
        "How are employer-paid health insurance premiums treated for a >2% S corporation shareholder-employee versus a C corporation shareholder-employee?",
      options: [
        "Both receive the premiums 100% tax-free without W-2 inclusion",
        "For a >2% S corp shareholder, premiums are included in W-2 Box 1 (exempt from FICA) and potentially deductible For-AGI as self-employed health insurance; for a C corp shareholder-employee, premiums are tax-free under § 106",
        "C corp shareholder-employees must include premiums in W-2 Box 1",
        "Neither can deduct health insurance"
      ],
      answerIndex: 1,
      citation: "IRC § 1372 & Notice 2008-1",
      explanation:
        ">2% S corp shareholders are treated like partners for fringe benefits: health premiums are deductible by the S corp, added to W-2 Box 1 (not subject to Social Security/Medicare if under a company plan), and claimed as an above-the-line self-employed health deduction on Form 1040."
    },
    {
      id: "mcq-tcp-19",
      section: "TCP",
      unitId: "tcp-retirement-planning",
      blueprint: "Area I — Roth IRA Early Distribution Ordering Rules",
      stem:
        "Maya (age 38) contributed $18,000 to her Roth IRA over the past 3 years, and the account has grown to $24,000 ($6,000 earnings). She withdraws $15,000 for a non-qualifying vacation. How much of the $15,000 withdrawal is subject to income tax and the 10% early withdrawal penalty?",
      options: [
        "$15,000 taxed and penalized",
        "$0 taxed and $0 penalized (Roth IRA ordering treats regular after-tax contributions as withdrawn FIRST)",
        "$3,750 pro-rata earnings taxed and penalized",
        "$6,000 taxed and penalized"
      ],
      answerIndex: 1,
      citation: "IRC § 408A(d)(4)",
      explanation:
        "Under Roth IRA distribution ordering rules, regular contributions come out FIRST—tax-free and penalty-free at any age—followed by conversion amounts, and finally earnings."
    },
    {
      id: "mcq-tcp-20",
      section: "TCP",
      unitId: "tcp-retirement-planning",
      blueprint: "Area I — SECURE 2.0 Required Minimum Distributions (RMDs)",
      stem:
        "Under SECURE 2.0, what is the penalty excise tax for failing to take a Required Minimum Distribution (RMD) from a Traditional IRA (and what reduced rate applies if corrected timely)?",
      options: [
        "50% standard penalty (no reduction)",
        "25% excise tax on the shortfall, reduced to 10% if corrected within the two-year correction window",
        "10% flat penalty regardless of timing",
        "100% forfeiture of the entire IRA"
      ],
      answerIndex: 1,
      citation: "IRC § 4974(a) & (e) (SECURE 2.0)",
      explanation:
        "SECURE 2.0 reduced the RMD shortfall excise tax from 50% down to 25%—and further down to 10% if the taxpayer withdraws the missed RMD and files an amended/correction form within the statutory window."
    },
    {
      id: "mcq-tcp-21",
      section: "TCP",
      unitId: "tcp-retirement-planning",
      blueprint: "Area I — Traditional IRA Deductibility & Active Plan Participation",
      stem:
        "When is a taxpayer's Traditional IRA contribution ALWAYS fully deductible regardless of how high their Modified AGI is?",
      options: [
        "Only if they are over age 50",
        "When NEITHER the taxpayer NOR their spouse (if married) is an active participant in an employer-sponsored retirement plan",
        "Only if they also contribute $23,000 to a 401(k)",
        "Never—Traditional IRA deductions always phase out at $150,000 AGI"
      ],
      answerIndex: 1,
      citation: "IRC § 219(g)",
      explanation:
        "MAGI phaseouts for Traditional IRA deductions apply ONLY if the taxpayer (or spouse) is covered by a workplace retirement plan (401(k), pension, SEP/SIMPLE)."
    },
    {
      id: "mcq-tcp-22",
      section: "TCP",
      unitId: "tcp-retirement-planning",
      blueprint: "Area I — Solo 401(k) vs. SEP-IRA Employee + Employer Deferral",
      stem:
        "Why can a self-employed consultant with $60,000 of net Schedule C income often shelter MORE retirement dollars in a Solo 401(k) than in a SEP-IRA?",
      options: [
        "Solo 401(k) allows an employee elective deferral (up to 100% of net SE income capped at the annual § 402(g) limit) PLUS a ~20% employer profit-sharing contribution, whereas a SEP-IRA allows only the ~20% employer contribution",
        "SEP-IRAs prohibit contributions over $7,000",
        "Solo 401(k) contributions are tax-free upon withdrawal even without Roth election",
        "SEP-IRAs require at least 10 full-time employees"
      ],
      answerIndex: 0,
      citation: "IRC § 402(g) & § 404(a)(8)",
      explanation:
        "A Solo 401(k) lets the owner contribute in two hats: as employee (100% up to the $23,000+ deferral limit) + as employer (20% of net SE income after 1/2 SE tax), subject to the overall § 415(c) cap."
    },
    {
      id: "mcq-tcp-23",
      section: "TCP",
      unitId: "tcp-amt-planning",
      blueprint: "Area I — Individual AMT Adjustments (Standard Deduction & SALT)",
      stem:
        "When computing Alternative Minimum Taxable Income (AMTI) on Form 6251 starting from Regular Taxable Income, how are (1) the Standard Deduction, (2) State & Local Taxes (SALT) itemized deduction, and (3) Charitable Cash Contributions treated?",
      options: [
        "All three are added back to Regular Taxable Income",
        "Standard Deduction and SALT itemized deductions are added back; Charitable contributions are ALLOWED for AMT (no addback)",
        "Only SALT is added back",
        "Charitable contributions are added back; SALT is allowed"
      ],
      answerIndex: 1,
      citation: "IRC § 56(b)(1)",
      explanation:
        "For AMT, the Standard Deduction and any SALT taxes (income/property) deducted on Schedule A are added back, while qualifying charitable contributions and mortgage acquisition interest remain deductible."
    },
    {
      id: "mcq-tcp-24",
      section: "TCP",
      unitId: "tcp-amt-planning",
      blueprint: "Area I — AMT Exemption Phaseout Calculation",
      stem:
        "Assume the Single AMT Exemption is $85,700 and begins phasing out at 25 cents per dollar of AMTI above $609,350. If a Single taxpayer has AMTI of $709,350 ($100,000 over the phaseout threshold), what is their allowable AMT Exemption?",
      options: [
        "$85,700",
        "$60,700",
        "$35,700",
        "$0"
      ],
      answerIndex: 1,
      citation: "IRC § 55(d)(2)",
      explanation:
        "AMT exemption phaseout = 25% × ($709,350 - $609,350) = 25% × $100,000 = $25,000 reduction. Allowable AMT Exemption = $85,700 - $25,000 = $60,700."
    },
    {
      id: "mcq-tcp-25",
      section: "TCP",
      unitId: "tcp-amt-planning",
      blueprint: "Area I — Minimum Tax Credit (MTC) from Deferral vs. Exclusion Items",
      stem:
        "Which AMT adjustment generates a Minimum Tax Credit (MTC / Form 8801) that carries forward to reduce future regular tax when the timing difference reverses?",
      options: [
        "State and local income tax (SALT) addback",
        "Private activity municipal bond interest",
        "Incentive Stock Option (ISO) bargain spread at exercise (a deferral item)",
        "Standard deduction addback"
      ],
      answerIndex: 2,
      citation: "IRC § 53(d)",
      explanation:
        "Only AMT 'deferral items' (such as ISO exercise spread and depreciation timing differences) create a Minimum Tax Credit—exclusion items (SALT, standard deduction, private activity muni interest, percentage depletion) never create an MTC."
    },
    {
      id: "mcq-tcp-26",
      section: "TCP",
      unitId: "tcp-amt-planning",
      blueprint: "Area I — Corporate AMT (CAMT) Applicability Threshold",
      stem:
        "Under the Inflation Reduction Act Corporate Alternative Minimum Tax (CAMT), which corporations are subject to the 15% minimum tax on Adjusted Financial Statement Income (AFSI)?",
      options: [
        "All C corporations with over $1 million in gross receipts",
        "Large C corporations (applicable corporations) with 3-year average annual Adjusted Financial Statement Income (AFSI) exceeding $1 billion",
        "All S corporations and partnerships",
        "Any business claiming QBI"
      ],
      answerIndex: 1,
      citation: "IRC § 59(k)",
      explanation:
        "The 15% Corporate AMT applies strictly to 'applicable corporations' averaging >$1 billion in annual book AFSI over the prior 3-year period (>$100M U.S. test for foreign-parented groups)."
    },
    {
      id: "mcq-tcp-27",
      section: "TCP",
      unitId: "tcp-passive-loss",
      blueprint: "Area I — Statutory Loss Limitation Ordering (Four Hurdles)",
      stem:
        "When an individual partner or S corporation shareholder is allocated a business loss on Schedule K-1, in what exact statutory order must the four loss-limitation hurdles be applied?",
      options: [
        "Passive Activity (§ 469) -> At-Risk (§ 465) -> Tax Basis -> Excess Business Loss (§ 461(l))",
        "Tax Basis (§ 704(d)/§ 1366(d)) -> At-Risk (§ 465) -> Passive Activity (§ 469) -> Excess Business Loss (§ 461(l))",
        "Excess Business Loss -> Tax Basis -> Passive Activity -> At-Risk",
        "At-Risk -> Tax Basis -> Excess Business Loss -> Passive Activity"
      ],
      answerIndex: 1,
      citation: "IRC §§ 704(d), 1366(d), 465, 469, 461(l)",
      explanation:
        "Losses clear four sequential gates: (1) Basis -> (2) At-Risk (excludes qualified/non-qualified nonrecourse debt except qualified real estate) -> (3) Passive Activity -> (4) Excess Business Loss § 461(l)."
    },
    {
      id: "mcq-tcp-28",
      section: "TCP",
      unitId: "tcp-passive-loss",
      blueprint: "Area I — Active Participation Rental Real Estate Phaseout (§ 469(i))",
      stem:
        "Liam (Single, MAGI $120,000) actively participates in a rental property generating a $25,000 net loss and has no passive income. Applying the § 469(i) phaseout ($0.50 reduction per $1 of MAGI over $100,000), how much rental loss can Liam deduct against his wages?",
      options: [
        "$25,000",
        "$15,000",
        "$10,000",
        "$0"
      ],
      answerIndex: 1,
      citation: "IRC § 469(i)(3)",
      explanation:
        "Maximum $25,000 allowance phases out by 50% × ($120,000 - $100,000) = $10,000 reduction -> $25,000 - $10,000 = $15,000 deductible against active income ($10,000 suspended passive loss carried forward)."
    },
    {
      id: "mcq-tcp-29",
      section: "TCP",
      unitId: "tcp-passive-loss",
      blueprint: "Area I — Disposition of Entire Passive Activity",
      stem:
        "Clara sells her entire interest in a passive limited partnership to an unrelated buyer in a fully taxable transaction, recognizing a $12,000 capital gain. She had $45,000 of suspended passive losses from prior years and $18,000 of other passive income this year. How are the $45,000 suspended losses treated?",
      options: [
        "They remain suspended forever",
        "Fully unlocked upon complete taxable disposition—offsetting the $12k gain, the $18k passive income, and the remaining $15k against ordinary W-2/active income",
        "Only $3,000 per year may be deducted",
        "They increase the buyer's basis"
      ],
      answerIndex: 1,
      citation: "IRC § 469(g)(1)",
      explanation:
        "Upon a complete taxable disposition of an entire passive activity to an unrelated party, ALL suspended passive losses are triggered and deductible against passive income, gain on sale, and non-passive active/ordinary income."
    },
    {
      id: "mcq-tcp-30",
      section: "TCP",
      unitId: "tcp-passive-loss",
      blueprint: "Area I — At-Risk Limitation & Nonrecourse Debt (IRC § 465)",
      stem:
        "A partner contributes $30,000 cash for a 50% partnership interest, and the partnership borrows $100,000 on a general equipment nonrecourse note (not real estate). If the partnership reports a $110,000 ordinary loss ($55,000 partner share), how much clears BOTH Basis and At-Risk?",
      options: [
        "$55,000",
        "$30,000 (general nonrecourse debt gives $80k outside basis, but is NOT at-risk under § 465)",
        "$80,000",
        "$0"
      ],
      answerIndex: 1,
      citation: "IRC § 465(b)(6)",
      explanation:
        "While nonrecourse debt increases outside tax basis ($30k + $50k = $80k), nonrecourse debt is NOT at-risk unless it is 'qualified nonrecourse financing' secured by real property. Thus only $30,000 clears § 465."
    },
    {
      id: "mcq-tcp-31",
      section: "TCP",
      unitId: "tcp-gift-estate-trusts",
      blueprint: "Area I — Gift Splitting & Annual Exclusion (IRC § 2513)",
      stem:
        "Assuming an $18,000 annual gift tax exclusion, married couple Sam and Pat elect gift splitting on Form 709 and give $100,000 cash jointly to their niece (Sam's separate bank account funded the entire $100,000). What is each spouse's Taxable Gift?",
      options: [
        "Sam: $82,000; Pat: $0",
        "Sam: $32,000; Pat: $32,000 ($50,000 deemed gift each minus $18,000 exclusion each)",
        "Sam: $64,000; Pat: $0",
        "Sam: $50,000; Pat: $50,000"
      ],
      answerIndex: 1,
      citation: "IRC § 2513(a)",
      explanation:
        "Gift splitting treats a gift by one spouse to a third party as made one-half by each spouse ($50,000 each), allowing two $18,000 annual exclusions ($36,000 total excluded) -> $32,000 taxable gift for Sam and $32,000 for Pat."
    },
    {
      id: "mcq-tcp-32",
      section: "TCP",
      unitId: "tcp-gift-estate-trusts",
      blueprint: "Area I — Inherited Property Basis Step-Up & Alternate Valuation Date",
      stem:
        "A decedent bought stock for $40,000 (FMV at date of death = $190,000; FMV 6 months later = $170,000). The estate executor validly elects the Alternate Valuation Date (§ 2032) and distributes the stock to the heir 4 months after death when FMV is $180,000. What is the heir's income tax basis?",
      options: [
        "$40,000",
        "$170,000",
        "$180,000 (date-of-distribution FMV applies when distributed before the 6-month mark under § 2032)",
        "$190,000"
      ],
      answerIndex: 2,
      citation: "IRC § 1014 & § 2032(a)(1)",
      explanation:
        "When the Alternate Valuation Date is elected (permitted only if it reduces BOTH gross estate and estate tax), assets distributed or sold within 6 months after death are valued on the date of distribution/sale ($180,000), not the 6-month date."
    },
    {
      id: "mcq-tcp-33",
      section: "TCP",
      unitId: "tcp-gift-estate-trusts",
      blueprint: "Area I — Fiduciary Income Tax (Form 1041) & DNI",
      stem:
        "A Simple Trust earns $30,000 of corporate dividends, $10,000 of tax-exempt municipal interest, and $15,000 of long-term capital gains (allocated to corpus under state law), with $0 trustee fees. What is the trust's Distributable Net Income (DNI) and maximum Income Distribution Deduction?",
      options: [
        "DNI = $55,000; Deduction = $55,000",
        "DNI = $40,000; Deduction = $30,000 (excludes tax-exempt income from deduction and excludes corpus capital gains from DNI)",
        "DNI = $30,000; Deduction = $30,000",
        "DNI = $45,000; Deduction = $30,000"
      ],
      answerIndex: 1,
      citation: "IRC §§ 643(a), 651",
      explanation:
        "Capital gains allocated to corpus are excluded from DNI (taxed to the trust). Tax-exempt muni interest ($10k) IS included in DNI ($30k + $10k = $40k), but the trust's Distribution Deduction excludes tax-exempt items ($30,000 max deduction)."
    },
    {
      id: "mcq-tcp-34",
      section: "TCP",
      unitId: "tcp-gift-estate-trusts",
      blueprint: "Area I — Gift Basis Dual-Basis Rule (FMV < Donor Basis)",
      stem:
        "Uncle Bob gives niece Gina stock with an adjusted basis of $50,000 and date-of-gift FMV of $35,000 (no gift tax paid). Six months later, Gina sells the stock for $42,000. What is Gina's recognized gain or loss?",
      options: [
        "$8,000 loss",
        "$7,000 gain",
        "$0 recognized gain or loss (sold between $35,000 FMV and $50,000 donor basis)",
        "$15,000 loss"
      ],
      answerIndex: 2,
      citation: "IRC § 1015(a)",
      explanation:
        "When gift-date FMV ($35,000) < Donor Basis ($50,000), gain basis is $50,000 and loss basis is $35,000. A sale price between the two ($42,000) falls in the dead zone and produces $0 gain and $0 loss."
    },
    {
      id: "mcq-tcp-35",
      section: "TCP",
      unitId: "tcp-1031-property",
      blueprint: "Area IV — Involuntary Conversions (IRC § 1033)",
      stem:
        "A business warehouse (Adjusted Basis $180,000) is destroyed by a hurricane, and the insurer pays $300,000 cash. Within the replacement period, the business spends $270,000 to acquire a qualifying replacement warehouse. What gain must be recognized under § 1033, and what is the replacement warehouse's basis?",
      options: [
        "Recognized Gain $120,000; Basis $270,000",
        "Recognized Gain $30,000 (unreinvested proceeds); Basis $180,000",
        "Recognized Gain $0; Basis $150,000",
        "Recognized Gain $30,000; Basis $270,000"
      ],
      answerIndex: 1,
      citation: "IRC § 1033(a)(2) & (b)(2)",
      explanation:
        "Realized gain = $300k - $180k = $120,000. Gain is recognized to the extent insurance proceeds are NOT reinvested: $300k - $270k = $30,000. Deferred gain = $90,000 -> Replacement Basis = Cost ($270k) - Deferred Gain ($90k) = $180,000."
    },
    {
      id: "mcq-tcp-36",
      section: "TCP",
      unitId: "tcp-1031-property",
      blueprint: "Area IV — Section 1231 Five-Year Nonrecaptured Loss Lookback",
      stem:
        "In Year 4, a business realizes a $50,000 net Section 1231 gain on selling business land. During the prior 5 years (Years 1–3), the business had $22,000 of net Section 1231 losses deducted as ordinary losses (none previously recaptured). How is the Year 4 $50,000 gain taxed?",
      options: [
        "$50,000 long-term capital gain",
        "$22,000 ordinary income (5-year lookback recapture) and $28,000 long-term capital gain",
        "$50,000 ordinary income",
        "$28,000 ordinary income and $22,000 LTCG"
      ],
      answerIndex: 1,
      citation: "IRC § 1231(c)",
      explanation:
        "Under the § 1231(c) 5-year lookback rule, current-year net § 1231 gains must first be recharacterized as ordinary income to the extent of nonrecaptured net § 1231 losses from the preceding 5 tax years ($22,000), leaving $28,000 LTCG."
    },
    {
      id: "mcq-tcp-37",
      section: "TCP",
      unitId: "tcp-1031-property",
      blueprint: "Area IV — Section 1031 Exchange with Debt Relief & Assumption",
      stem:
        "In a § 1031 like-kind exchange, Investor trades Building A (Basis $200k, FMV $500k, Mortgage $150k assumed by buyer) for Building B (FMV $450k, Mortgage $100k assumed by Investor). No cash changes hands. What is Investor's recognized gain?",
      options: [
        "$0",
        "$50,000 (net debt relief of $150k given up - $100k assumed)",
        "$150,000",
        "$300,000"
      ],
      answerIndex: 1,
      citation: "IRC § 1031(d) / Treas. Reg. § 1.1031(d)-2",
      explanation:
        "Liability relief ($150,000) is offset by liability assumed ($100,000), leaving net boot received of $50,000. Since realized gain is $300,000 ($500k - $200k), recognized gain = $50,000."
    },
    {
      id: "mcq-tcp-38",
      section: "TCP",
      unitId: "tcp-1031-property",
      blueprint: "Area IV — Related-Party Loss Disallowance (IRC § 267)",
      stem:
        "Under IRC § 267(b), which pair of parties is NOT considered 'related' for loss disallowance?",
      options: [
        "An individual and their sibling (brother/sister)",
        "An individual and a C corporation in which the individual owns 60% of the stock",
        "An individual and their first cousin or brother-in-law",
        "A grantor and fiduciary of the same trust"
      ],
      answerIndex: 2,
      citation: "IRC § 267(b) & (c)(4)",
      explanation:
        "Under § 267(c)(4), family members include siblings, spouses, ancestors, and lineal descendants—NOT in-laws, aunts/uncles, nieces/nephews, or cousins."
    },
    {
      id: "mcq-tcp-39",
      section: "TCP",
      unitId: "tcp-351-reorgs",
      blueprint: "Area II/III — Section 351 Boot Received & Corporate Property Basis",
      stem:
        "In a valid § 351 exchange, Jordan transfers equipment (Adjusted Basis $60,000, FMV $110,000) to NewCorp in exchange for 100% of NewCorp stock (FMV $90,000) plus $20,000 cash boot. What is (1) Jordan's recognized gain, (2) Jordan's stock basis, and (3) NewCorp's basis in the equipment?",
      options: [
        "Gain $0; Stock Basis $60,000; Equipment Basis $60,000",
        "Gain $20,000; Stock Basis $60,000; Equipment Basis $80,000",
        "Gain $50,000; Stock Basis $90,000; Equipment Basis $110,000",
        "Gain $20,000; Stock Basis $40,000; Equipment Basis $60,000"
      ],
      answerIndex: 1,
      citation: "IRC §§ 351(b), 358(a), 362(a)",
      explanation:
        "Realized gain = $110k - $60k = $50k; recognized gain = lesser of $50k or $20k cash boot = $20,000. Jordan's Stock Basis = $60k - $20k boot + $20k gain = $60,000. NewCorp's Equipment Basis = $60k + $20k gain recognized by transferor = $80,000."
    },
    {
      id: "mcq-tcp-40",
      section: "TCP",
      unitId: "tcp-351-reorgs",
      blueprint: "Area II/III — Tax-Free Corporate Reorganizations (IRC § 368)",
      stem:
        "Under IRC § 368(a)(1), what defines a Type 'B' tax-free corporate reorganization?",
      options: [
        "A statutory merger or consolidation under state law",
        "Acquisition of at least 80% control of a target corporation's stock solely in exchange for the acquiring corporation's VOTING stock (zero cash/boot permitted)",
        "Acquisition of substantially all target assets for voting stock",
        "A mere change in identity, form, or state of incorporation (Type F)"
      ],
      answerIndex: 1,
      citation: "IRC § 368(a)(1)(B)",
      explanation:
        "A Type 'B' reorganization (stock-for-stock) is strictly 'solely for voting stock'—even $1 of cash boot disqualifies a Type B reorganization (Type A = statutory merger; Type C = substantially all assets; Type F = mere change in form)."
    },
    {
      id: "mcq-tcp-41",
      section: "TCP",
      unitId: "tcp-351-reorgs",
      blueprint: "Area II/III — Section 357(b) Tax-Avoidance Liability Rule",
      stem:
        "In a § 351 incorporation, if a shareholder borrows a personal vacation loan secured by business land two weeks before incorporation and has the corporation assume the loan primarily for tax-avoidance / non-business purposes (§ 357(b)), how is the ENTIRE assumed debt treated?",
      options: [
        "Excluded completely unless debt exceeds basis",
        "100% of ALL liabilities assumed from that shareholder (not just the tainted portion) are treated as taxable boot",
        "Only the excess over basis is taxed",
        "Added to NewCorp's depreciation basis without gain"
      ],
      answerIndex: 1,
      citation: "IRC § 357(b)(1)",
      explanation:
        "Unlike § 357(c) (which taxes only liabilities exceeding basis), § 357(b) treats the ENTIRE amount of all liabilities assumed from that transferor as cash boot if ANY liability was transferred for tax avoidance or lacked a bona fide business purpose."
    },
    {
      id: "mcq-tcp-42",
      section: "TCP",
      unitId: "tcp-351-reorgs",
      blueprint: "Area II/III — Built-In Loss Limitation on § 351 Contributions (§ 362(e)(2))",
      stem:
        "A shareholder contributes a single parcel of land with Adjusted Basis $140,000 and FMV $100,000 (a $40,000 net built-in loss) to a C corporation in a § 351 exchange. Absent a shareholder election to reduce stock basis, what is the corporation's basis in the land?",
      options: [
        "$140,000 carryover basis",
        "$100,000 fair market value (preventing loss duplication inside the corporation)",
        "$120,000",
        "$0"
      ],
      answerIndex: 1,
      citation: "IRC § 362(e)(2)",
      explanation:
        "To prevent duplicating built-in losses at both corporate and shareholder levels, § 362(e)(2) steps the corporation's aggregate asset basis down to aggregate FMV ($100,000) unless both elect to step down the shareholder's stock basis instead."
    },
    {
      id: "mcq-tcp-43",
      section: "TCP",
      unitId: "tcp-redemptions-entity",
      blueprint: "Area III — Substantially Disproportionate Redemption (§ 302(b)(2))",
      stem:
        "To qualify a stock redemption as a 'substantially disproportionate' capital exchange under § 302(b)(2), which THREE bright-line tests must all be met immediately after the redemption?",
      options: [
        "<50% voting power AND post-redemption voting % <80% of pre-redemption voting % AND post-redemption common % <80% of pre-redemption common %",
        "Only <50% voting power",
        "100% termination of all shares only",
        "Post-redemption voting % <50% of pre-redemption voting %"
      ],
      answerIndex: 0,
      citation: "IRC § 302(b)(2)",
      explanation:
        "§ 302(b)(2) requires: (1) <50% total voting power after, (2) voting % after < 80% of voting % before, AND (3) common stock % after < 80% of common stock % before—counting § 318 constructive ownership."
    },
    {
      id: "mcq-tcp-44",
      section: "TCP",
      unitId: "tcp-redemptions-entity",
      blueprint: "Area III — Corporate Complete Liquidation (§ 331 vs. § 332)",
      stem:
        "Parent C Corp. owns 85% of Subsidiary C Corp. and adopts a plan of complete liquidation distributing Subsidiary's appreciated property (Basis $100k, FMV $250k) to Parent (85%) and an individual 15% minority shareholder. What gain does Subsidiary recognize under §§ 336/337?",
      options: [
        "Recognizes $150,000 gain on 100% of the property",
        "Recognizes $0 gain on the 85% distributed to 80%+ Parent (§ 337), and recognizes gain ONLY on the 15% distributed to the minority shareholder (§ 336)",
        "Recognizes $0 gain on all distributions",
        "Recognizes loss only"
      ],
      answerIndex: 1,
      citation: "IRC §§ 332, 336, 337",
      explanation:
        "In an 80%-controlled subsidiary liquidation (§ 332/§ 337), the subsidiary recognizes NO gain or loss on distributions to the 80%+ corporate parent (carryover basis), while distributions to minority shareholders are taxable under § 336 (gains recognized, losses disallowed on minority distributions per § 336(d)(3))."
    },
    {
      id: "mcq-tcp-45",
      section: "TCP",
      unitId: "tcp-redemptions-entity",
      blueprint: "Area III — Section 1202 Qualified Small Business Stock (QSBS)",
      stem:
        "An individual acquires original-issue C corporation stock in a qualifying active technology corporation (gross assets <= $50M) and holds it for more than 5 years before selling for a $3,000,000 gain. Under IRC § 1202 (for stock acquired after Sept 27, 2010), how much of the gain is excluded from federal income tax?",
      options: [
        "50%",
        "100% (up to the greater of $10 million or 10x aggregate basis)",
        "0%",
        "20%"
      ],
      answerIndex: 1,
      citation: "IRC § 1202(a)(4)",
      explanation:
        "Under IRC § 1202, noncorporate taxpayers holding qualifying QSBS issued by a C corporation for >5 years exclude 100% of the gain (capped at the greater of $10M or 10x basis)—exempt from regular tax, NIIT, and AMT."
    },
    {
      id: "mcq-tcp-46",
      section: "TCP",
      unitId: "tcp-redemptions-entity",
      blueprint: "Area III — Entity Selection: C Corp Double Tax vs. Pass-Through",
      stem:
        "A profitable business earns $200,000 pre-tax income and distributes 100% of after-tax profits every year to its sole individual owner (in the 20% qualified dividend bracket and 3.8% NIIT, vs. 37% top individual ordinary rate with 20% QBI deduction). Which tax structural distinction explains the C corporation's higher effective tax rate on full annual distributions?",
      options: [
        "C corporations pay 21% entity-level tax AND shareholders pay up to 23.8% tax again on distributed dividends (effective ~39.8% combined), whereas pass-throughs avoid entity-level tax (and with 20% QBI, top marginal rate drops to ~29.6%)",
        "C corporations cannot deduct employee salaries",
        "S corporations pay 21% entity tax",
        "Partnerships pay double tax on capital gains"
      ],
      answerIndex: 0,
      citation: "IRC §§ 11, 1(h)(11), 199A",
      explanation:
        "When 100% of profits are distributed annually, C corps face double taxation (21% + 23.8% of remaining 79% = 39.8% combined), whereas QBI-eligible pass-throughs face a single ~29.6% rate (80% × 37%)."
    },
    {
      id: "mcq-tcp-47",
      section: "TCP",
      unitId: "tcp-international-gilti",
      blueprint: "Area II — Controlled Foreign Corporation (CFC) Ownership Test (IRC § 957)",
      stem:
        "ForeignCo has 100 voting shares: three unrelated U.S. individuals own 20 shares, 20 shares, and 15 shares respectively, a domestic C corporation owns 8 shares, and a foreign resident owns 37 shares. Is ForeignCo a Controlled Foreign Corporation (CFC)?",
      options: [
        "No—only 8% is owned by a corporate shareholder",
        "Yes—the three U.S. individuals each own >=10% ('U.S. Shareholders' totaling 55% > 50%), while the 8%-owner does not count toward the >50% CFC threshold",
        "No—because total U.S. ownership must exceed 80%",
        "Yes—because all 4 U.S. persons total 63%"
      ],
      answerIndex: 1,
      citation: "IRC § 957(a) & § 951(b)",
      explanation:
        "A 'U.S. Shareholder' is a U.S. person owning >=10% (vote OR value). Here the three individuals (20%+20%+15% = 55% > 50%) make ForeignCo a CFC; the 8% U.S. owner is NOT a 'U.S. Shareholder' for CFC status."
    },
    {
      id: "mcq-tcp-48",
      section: "TCP",
      unitId: "tcp-international-gilti",
      blueprint: "Area II — Foreign Tax Credit (FTC) Limitation Formula (IRC § 904)",
      stem:
        "USCorp has $800,000 U.S.-source taxable income and $200,000 foreign-source general-basket taxable income ($1,000,000 worldwide taxable income; U.S. tax before credit at 21% = $210,000). USCorp paid $55,000 in foreign income taxes on that foreign income. What is USCorp's maximum allowable Foreign Tax Credit this year?",
      options: [
        "$55,000",
        "$42,000",
        "$210,000",
        "$168,000"
      ],
      answerIndex: 1,
      citation: "IRC § 904(a)",
      explanation:
        "FTC Limit = Pre-Credit U.S. Tax ($210,000) × (Foreign Taxable Income $200,000 / Worldwide Taxable Income $1,000,000) = $42,000 (equivalently 21% × $200k). Excess $13,000 carries back 1 year / forward 10 years."
    },
    {
      id: "mcq-tcp-49",
      section: "TCP",
      unitId: "tcp-international-gilti",
      blueprint: "Area II — FDII (Foreign-Derived Intangible Income) § 250 Deduction",
      stem:
        "Why did Congress enact the Section 250 Foreign-Derived Intangible Income (FDII) deduction alongside GILTI?",
      options: [
        "To penalize U.S. exports of software and goods",
        "To incentivize domestic C corporations to keep intellectual property in the U.S. and export goods/services abroad by offering a 37.5% deduction (effective ~13.125% tax rate on FDII)",
        "To exempt all passive dividend income from U.S. tax",
        "To eliminate transfer pricing rules under § 482"
      ],
      answerIndex: 1,
      citation: "IRC § 250(a)(1)(A)",
      explanation:
        "FDII pairs with GILTI as a 'carrot'—providing U.S. C corporations a 37.5% deduction on qualifying export income above a 10% QBAI return (~13.125% effective rate)."
    },
    {
      id: "mcq-tcp-50",
      section: "TCP",
      unitId: "tcp-international-gilti",
      blueprint: "Area II — Subpart F Income (IRC § 952 / § 954)",
      stem:
        "Which type of income earned by a Controlled Foreign Corporation (CFC) is generally classified as Subpart F Income (taxable immediately to 10%+ U.S. shareholders regardless of distributions)?",
      options: [
        "Active manufacturing profits produced and sold locally inside the foreign country",
        "Foreign Personal Holding Company Income (passive dividends, interest, rents, royalties) and certain base-company sales/services with related parties",
        "Domestic U.S. municipal bond interest earned by an individual",
        "Qualified U.S. Section 1031 land exchanges"
      ],
      answerIndex: 1,
      citation: "IRC §§ 952 & 954",
      explanation:
        "Subpart F targets easily shifted passive income (FPHCI: dividends, interest, royalties, rents) and related-party Foreign Base Company Sales/Services Income."
    }
  ],

  /* ===================== 12 INTERACTIVE TASK-BASED SIMULATIONS (2 PER SECTION) ===================== */
  tbs: [
    /* --- FAR TBS 1: Journal Entry (ASC 842 Lease Commencement) --- */
    {
      id: "tbs-far-01",
      section: "FAR",
      title: "TBS-FAR-01: ASC 842 Finance Lease Initial Recognition",
      blueprint: "Area III — Leases (ASC 842)",
      kind: "journal",
      exhibits: [
        "On Jan 1, Year 1, Harbor Logistics signed a noncancelable 6-year equipment lease with title transferring to Harbor at lease end.",
        "Present Value of the 6 annual lease payments at the 7% implicit rate equals $381,320.",
        "Harbor paid $8,500 in Initial Direct Costs (IDC) incremental to lease execution and received a $3,500 cash reimbursement (lease incentive) from the lessor on Jan 1.",
        "Prepare the single net Jan 1, Year 1 journal entry on Harbor's books (Net Cash outflow = $8,500 IDC - $3,500 incentive = $5,000 Cash Credit)."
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
        { label: "Line 1 — Asset Recognition (Debit)", expectedAccount: "Right-of-Use Asset — Finance Lease", expectedDebit: 386320, expectedCredit: 0 },
        { label: "Line 2 — Obligation Recorded (Credit)", expectedAccount: "Lease Liability", expectedDebit: 0, expectedCredit: 381320 },
        { label: "Line 3 — Net Closing Cash Outflow (Credit)", expectedAccount: "Cash", expectedDebit: 0, expectedCredit: 5000 }
      ],
      explanation:
        "Under ASC 842-20-30-5: Lease Liability = PV of lease payments ($381,320). ROU Asset = Lease Liability ($381,320) + IDC ($8,500) - Lease Incentive ($3,500) = $386,320. Net Cash paid at commencement = $8,500 - $3,500 = $5,000 Credit."
    },
    /* --- FAR TBS 2: Schedule (ASC 740 Deferred Tax Computation) --- */
    {
      id: "tbs-far-02",
      section: "FAR",
      title: "TBS-FAR-02: ASC 740 Income Tax Provision & Deferred Taxes",
      blueprint: "Area III — Accounting for Income Taxes",
      kind: "schedule",
      exhibits: [
        "Year 1 Pretax Financial (GAAP) Income = $500,000.",
        "Municipal bond interest (permanent difference) = $20,000.",
        "MACRS tax depreciation exceeded GAAP depreciation by $60,000 in Year 1 (reverses evenly in Years 2–4).",
        "Warranty expense accrued for GAAP was $40,000; cash warranty claims paid in Year 1 totaled $15,000 (ending warranty liability = $25,000).",
        "Enacted corporate tax rate is 25% for Year 1 and all future years. Beginning Year 1 DTA and DTL balances were $0."
      ],
      rows: [
        { label: "Current Year Taxable Income ($)", expected: 445000, tolerance: 0 },
        { label: "Current Income Tax Payable ($)", expected: 111250, tolerance: 0 },
        { label: "Ending Noncurrent Deferred Tax Asset ($)", expected: 6250, tolerance: 0 },
        { label: "Ending Noncurrent Deferred Tax Liability ($)", expected: 15000, tolerance: 0 },
        { label: "Total GAAP Income Tax Expense ($)", expected: 120000, tolerance: 0 }
      ],
      explanation:
        "Taxable Income = $500,000 - $20,000 (Muni) - $60,000 (Excess Tax Depr) + $25,000 (Net Excess GAAP Warranty Accrual) = $445,000. Current Tax = 25% × $445,000 = $111,250. Ending DTA = 25% × $25,000 = $6,250. Ending DTL = 25% × $60,000 = $15,000. Total Tax Expense = $111,250 + $15,000 - $6,250 = $120,000 (= 25% × [$500k - $20k])."
    },

    /* --- AUD TBS 1: Journal Entry (Audit Proposed Adjusting Entry — Cutoff & Bad Debt) --- */
    {
      id: "tbs-aud-01",
      section: "AUD",
      title: "TBS-AUD-01: Proposed Audit Adjusting Journal Entries (Cutoff & CECL)",
      blueprint: "Area III — Substantive Procedures & Revenue Cutoff",
      kind: "journal",
      exhibits: [
        "During Year 2 revenue cutoff testing, you discover Invoice #8841 for $45,000 (FOB Destination) shipped Dec 31 and arrived Jan 3, Year 3 was improperly recorded in Year 2 Sales & A/R. (Ignore COGS entry for this schedule).",
        "In addition, review of the Year 2 A/R aging schedule indicates Allowance for Credit Losses requires a $12,000 upward adjustment for uncollectible accounts.",
        "Prepare the four adjusting journal entry lines to correct revenue cutoff and the credit loss allowance."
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
        { label: "Cutoff Adjustment — Reverse Revenue (Debit)", expectedAccount: "Sales Revenue", expectedDebit: 45000, expectedCredit: 0 },
        { label: "Cutoff Adjustment — Reduce Receivable (Credit)", expectedAccount: "Accounts Receivable", expectedDebit: 0, expectedCredit: 45000 },
        { label: "Allowance Adjustment — Recognize Loss (Debit)", expectedAccount: "Credit Loss Expense", expectedDebit: 12000, expectedCredit: 0 },
        { label: "Allowance Adjustment — Increase Valuation Allow. (Credit)", expectedAccount: "Allowance for Credit Losses", expectedDebit: 0, expectedCredit: 12000 }
      ],
      explanation:
        "FOB Destination transfers title and control upon customer delivery (Jan 3, Year 3), so Year 2 Sales Revenue and Accounts Receivable must be reversed by $45,000. Under ASC 326, increasing expected credit losses debits Credit Loss Expense ($12,000) and credits Allowance for Credit Losses ($12,000)."
    },
    /* --- AUD TBS 2: Schedule (Substantive Ratio Projection & Sample Evaluation) --- */
    {
      id: "tbs-aud-02",
      section: "AUD",
      title: "TBS-AUD-02: Substantive Ratio Estimation Sample Evaluation (AU-C 530)",
      blueprint: "Area III — Audit Sampling & Misstatement Projection",
      kind: "schedule",
      exhibits: [
        "Total Population Book Value of Accounts Receivable (2,000 accounts) = $4,000,000. Tolerable Misstatement = $160,000.",
        "Auditors examined 100% of 10 key items individually totaling $1,000,000 book value and found $12,000 of known overstatement.",
        "From the remaining $3,000,000 population stratum, auditors drew a sample with Sample Book Value = $300,000 and audited fair value = $285,000.",
        "Compute the misstatement inside the sample, the projected misstatement for the sampled stratum using Ratio Projection, and total combined known + projected overstatement (no allowance for sampling risk)."
      ],
      rows: [
        { label: "Remaining Stratum Book Value Tested by Sampling ($)", expected: 3000000, tolerance: 0 },
        { label: "Sample Misstatement in $300k Sample ($)", expected: 15000, tolerance: 0 },
        { label: "Projected Misstatement for Remaining Stratum ($)", expected: 150000, tolerance: 0 },
        { label: "Total Combined Known + Projected Misstatement ($)", expected: 162000, tolerance: 0 }
      ],
      explanation:
        "Remaining Stratum BV = $4,000,000 - $1,000,000 = $3,000,000. Sample Misstatement = $300,000 - $285,000 = $15,000 (5% error rate). Projected Misstatement = $15,000 × ($3,000,000 / $300,000) = $150,000. Total Combined Misstatement = $150,000 + $12,000 (known in 100% stratum) = $162,000 (> $160,000 Tolerable Misstatement -> request client adjustment!)."
    },

    /* --- REG TBS 1: Schedule (Individual Form 1040 AGI & Itemized Schedule) --- */
    {
      id: "tbs-reg-01",
      section: "REG",
      title: "TBS-REG-01: Individual Form 1040 Gross Income, AGI & Schedule A",
      blueprint: "Area IV — Federal Taxation of Individuals",
      kind: "schedule",
      exhibits: [
        "Marcus (Single, age 40) had: W-2 wages $110,000; Municipal bond interest $3,500; Corporate bond interest $4,000; Life insurance death benefit from late uncle $50,000.",
        "Marcus contributed $4,000 to his HSA (fully eligible) and paid $2,000 in qualifying student loan interest (below MAGI phaseout).",
        "Itemized outlays paid: State income taxes $7,200; Property taxes $5,500; Cash donation to Red Cross $6,000; Unreimbursed medical bills $10,800."
      ],
      rows: [
        { label: "Total Taxable Gross Income ($)", expected: 114000, tolerance: 0 },
        { label: "Adjusted Gross Income / AGI ($)", expected: 108000, tolerance: 0 },
        { label: "Deductible SALT Tax After Cap ($)", expected: 10000, tolerance: 0 },
        { label: "Deductible Medical Expenses (>7.5% AGI) ($)", expected: 2700, tolerance: 0 },
        { label: "Total Schedule A Itemized Deductions ($)", expected: 18700, tolerance: 0 }
      ],
      explanation:
        "Gross Income = $110,000 (W-2) + $4,000 (Corp Interest) = $114,000 (Muni interest & life insurance death benefits are excluded). AGI = $114,000 - $4,000 (HSA) - $2,000 (Student Loan) = $108,000. SALT = min($7,200 + $5,500 = $12,700, $10,000 cap) = $10,000. Medical = $10,800 - (7.5% × $108,000 = $8,100) = $2,700. Total Itemized = $10,000 + $2,700 + $6,000 (Red Cross) = $18,700."
    },
    /* --- REG TBS 2: Schedule (C Corp Schedule M-1 & Taxable Income) --- */
    {
      id: "tbs-reg-02",
      section: "REG",
      title: "TBS-REG-02: C Corporation Schedule M-1 Reconciliation (Form 1120)",
      blueprint: "Area V — Federal Taxation of Entities",
      kind: "schedule",
      exhibits: [
        "Ridgeway C Corp. reported GAAP Book Net Income (after tax) of $320,000.",
        "Federal income tax expense recorded per books = $84,000.",
        "Books included $12,000 of tax-exempt municipal bond interest income and $10,000 of 50%-limited business meal expenses ($5,000 nondeductible).",
        "Net capital losses per books totaled $9,000 (zero capital gains during the year).",
        "Tax depreciation (MACRS) exceeded book depreciation by $22,000."
      ],
      rows: [
        { label: "Positive M-1 Addback for Federal Tax Expense ($)", expected: 84000, tolerance: 0 },
        { label: "Positive M-1 Addback for Nondeductible Meals ($)", expected: 5000, tolerance: 0 },
        { label: "Positive M-1 Addback for Excess Capital Loss ($)", expected: 9000, tolerance: 0 },
        { label: "Total Subtractions from Book Income (Muni + Depr) ($)", expected: 34000, tolerance: 0 },
        { label: "Final C Corporation Taxable Income ($)", expected: 384000, tolerance: 0 }
      ],
      explanation:
        "Start with Book NI ($320,000). Add back Federal Tax Expense (+$84,000), 50% nondeductible meals (+$5,000), and excess net capital losses disallowed against ordinary income (+$9,000) -> $418,000. Subtract tax-exempt muni interest (-$12,000) and excess MACRS depreciation (-$22,000) = -$34,000. Final Taxable Income = $418,000 - $34,000 = $384,000."
    },

    /* --- BAR TBS 1: Journal Entry (ASC 805 Acquisition Accounting) --- */
    {
      id: "tbs-bar-01",
      section: "BAR",
      title: "TBS-BAR-01: ASC 805 Merger Acquisition Journal Entry & Transaction Costs",
      blueprint: "Area II — Business Combinations (ASC 805)",
      kind: "journal",
      exhibits: [
        "On July 1, Apex Corp. acquired 100% of Target Inc.'s net assets in a statutory merger by paying $750,000 cash.",
        "Target's identifiable net assets had Fair Value of $640,000 ($520,000 Equipment/Working Capital Fair Value + $120,000 Identifiable Customer List Intangible).",
        "Separately on July 1, Apex paid $25,000 cash to outside attorneys and valuation advisors to close the merger."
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
        { label: "Recognize Net Working Assets at FV (Debit)", expectedAccount: "Identifiable Net Assets (Equipment & WC)", expectedDebit: 520000, expectedCredit: 0 },
        { label: "Recognize Identifiable Intangible at FV (Debit)", expectedAccount: "Customer List Intangible", expectedDebit: 120000, expectedCredit: 0 },
        { label: "Recognize Excess Purchase Goodwill (Debit)", expectedAccount: "Goodwill", expectedDebit: 110000, expectedCredit: 0 },
        { label: "Expense Legal & Advisory Closing Fees (Debit)", expectedAccount: "Merger Transaction Expense", expectedDebit: 25000, expectedCredit: 0 },
        { label: "Total Cash Outlay ($750k Purchase + $25k Fees) (Credit)", expectedAccount: "Cash", expectedDebit: 0, expectedCredit: 775000 }
      ],
      explanation:
        "Under ASC 805, identifiable net assets ($520,000 + $120,000 = $640,000) are recorded at acquisition-date fair value. Goodwill = $750,000 - $640,000 = $110,000. All $25,000 of direct legal/advisory transaction fees must be expensed immediately (never capitalized into Goodwill)."
    },
    /* --- BAR TBS 2: Schedule (Capital Budgeting NPV & Incremental OCF) --- */
    {
      id: "tbs-bar-02",
      section: "BAR",
      title: "TBS-BAR-02: Capital Budgeting Incremental Cash Flows & NPV",
      blueprint: "Area I — Financial Management & Capital Budgeting",
      kind: "schedule",
      exhibits: [
        "Horizon Mfg. evaluates a 3-year automation upgrade: Equipment CapEx = $300,000 (depreciated straight-line to $0 over 3 years) plus $30,000 initial Working Capital investment at t = 0.",
        "Annual pre-tax operating cash inflows = $160,000 in each of Years 1, 2, and 3.",
        "At end of Year 3, the $30,000 Working Capital is fully recovered tax-free (assume $0 salvage on equipment). Corporate tax rate = 20%; WACC discount rate = 10%.",
        "Use exact 10% discount factors: PVF(Y1) = 0.9091, PVF(Y2) = 0.8264, PVF(Y3) = 0.7513 (PVIFA 3yr 10% = 2.4869)."
      ],
      rows: [
        { label: "Initial Outlay at t = 0 (positive outflow $) ", expected: 330000, tolerance: 0 },
        { label: "Annual Depreciation Tax Shield ($)", expected: 20000, tolerance: 0 },
        { label: "Annual After-Tax Operating Cash Flow (Y1 & Y2) ($)", expected: 148000, tolerance: 0 },
        { label: "Total Terminal Year 3 Cash Flow ($)", expected: 178000, tolerance: 0 },
        { label: "Project Net Present Value / NPV ($)", expected: 60600, tolerance: 250 }
      ],
      explanation:
        "Initial Outlay = $300k CapEx + $30k NWC = $330,000. Annual Depr = $100,000 -> Tax Shield = $100k × 20% = $20,000. Annual OCF = ($160k × 0.80) + $20k = $148,000. Year 3 Total CF = $148,000 + $30,000 NWC recovery = $178,000. PV(Inflows) = ($148,000 × 2.4869) + ($30,000 × 0.7513) = $368,061 + $22,539 = $390,600. NPV = $390,600 - $330,000 = +$60,600."
    },

    /* --- ISC TBS 1: Schedule (ALE Quantitative Cyber Risk & Control ROI) --- */
    {
      id: "tbs-isc-01",
      section: "ISC",
      title: "TBS-ISC-01: Quantitative Risk Analysis (SLE / ALE) & Control Evaluation",
      blueprint: "Area II — Information Security Risk Management",
      kind: "schedule",
      exhibits: [
        "An enterprise payroll database cluster carries an Asset Value (AV) of $800,000.",
        "Currently (Baseline without DLP), a data exfiltration incident has an Exposure Factor (EF) of 30% and occurs once every 2 years (ARO = 0.50).",
        "Management proposes deploying a new automated Data Loss Prevention (DLP) & Zero-Trust gateway costing $45,000 annually, which reduces post-control EF to 10% and post-control ARO to 0.25."
      ],
      rows: [
        { label: "Baseline Single Loss Expectancy / SLE ($)", expected: 240000, tolerance: 0 },
        { label: "Baseline Annualized Loss Expectancy / ALE ($)", expected: 120000, tolerance: 0 },
        { label: "Post-Control Annualized Loss Expectancy ($)", expected: 20000, tolerance: 0 },
        { label: "Net Annual Economic Benefit of DLP Control ($)", expected: 55000, tolerance: 0 }
      ],
      explanation:
        "Baseline SLE = $800,000 × 30% = $240,000. Baseline ALE = $240,000 × 0.50 = $120,000. Post-Control SLE = $800,000 × 10% = $80,000; Post-Control ALE = $80,000 × 0.25 = $20,000. Gross ALE Reduction = $120,000 - $20,000 = $100,000. Net Benefit = $100,000 - $45,000 control cost = +$55,000/yr."
    },
    /* --- ISC TBS 2: Schedule (SOC 2 Incident Response & RTO/RPO SLA Compliance) --- */
    {
      id: "tbs-isc-02",
      section: "ISC",
      title: "TBS-ISC-02: BCDR SLA Audit & Recovery Compliance Metrics",
      blueprint: "Area I/III — Business Continuity & SOC 2 Availability",
      kind: "schedule",
      exhibits: [
        "CloudLedger (a SOC 2 Availability & Security service organization) has a contractual Customer SLA target of 99.90% monthly uptime in a 30-day month (43,200 total minutes).",
        "CloudLedger's DR policy sets RTO = 30 minutes and RPO = 10 minutes (continuous snapshots every 10 minutes).",
        "On the 14th, a storage outage stopped processing at 02:10 UTC; latest clean snapshot was at 02:02 UTC; failover restored live operations at 02:35 UTC (total 25 outage minutes; zero other outages all month)."
      ],
      rows: [
        { label: "Maximum Allowed Monthly Downtime Under 99.90% SLA (minutes)", expected: 43.2, tolerance: 0.1 },
        { label: "Actual Recovery Time Observed / Actual RTO (minutes)", expected: 25, tolerance: 0 },
        { label: "Actual Data Loss Window Observed / Actual RPO (minutes)", expected: 8, tolerance: 0 },
        { label: "Actual Monthly Availability Achieved (%)", expected: 99.94, tolerance: 0.01 }
      ],
      explanation:
        "Allowed downtime under 99.90% SLA = 0.10% × 43,200 min = 43.2 minutes. Actual RTO = 02:35 - 02:10 = 25 minutes (compliant <= 30m). Actual RPO = 02:10 - 02:02 = 8 minutes (compliant <= 10m). Actual Availability = (43,200 - 25) / 43,200 = 99.942% (>= 99.90%)."
    },

    /* --- TCP TBS 1: Journal/Schedule -> Schedule (Individual AMT Form 6251 & Passive Loss) --- */
    {
      id: "tbs-tcp-01",
      section: "TCP",
      title: "TBS-TCP-01: Individual Alternative Minimum Tax (Form 6251) Schedule",
      blueprint: "Area I — Individual AMT Compliance & Planning",
      kind: "schedule",
      exhibits: [
        "Sophia (Single) reports Regular Taxable Income of $210,000 after deducting $14,600 Standard Deduction (she did NOT itemize).",
        "During the year, she exercised 2,000 Incentive Stock Options (ISOs) with Strike Price $15 and exercise-date FMV $45 (none sold in current year).",
        "She also received $8,000 in tax-exempt interest from private activity municipal bonds.",
        "Assume Single AMT Exemption = $85,700, AMT Exemption Phaseout Threshold = $609,350, and 26% AMT rate applies up to $232,600 (28% above)."
      ],
      rows: [
        { label: "Standard Deduction AMT Addback ($)", expected: 14600, tolerance: 0 },
        { label: "ISO Exercise Bargain Spread AMT Adjustment ($)", expected: 60000, tolerance: 0 },
        { label: "Alternative Minimum Taxable Income / AMTI ($)", expected: 292600, tolerance: 0 },
        { label: "AMTI Exemption Base Net of AMTI (AMTI - $85,700) ($)", expected: 206900, tolerance: 0 },
        { label: "Tentative Minimum Tax / TMT at 26% ($)", expected: 53794, tolerance: 0 }
      ],
      explanation:
        "Standard deduction ($14,600) is always added back for AMT. ISO bargain spread = 2,000 × ($45 - $15) = +$60,000. Private activity muni interest = +$8,000. AMTI = $210,000 + $14,600 + $60,000 + $8,000 = $292,600. Since $292,600 < $609,350, full $85,700 exemption applies -> Taxable AMT Base = $292,600 - $85,700 = $206,900 (< $232,600 bracket breakpoint) -> TMT = 26% × $206,900 = $53,794."
    },
    /* --- TCP TBS 2: Schedule (Partnership Outside Basis & § 752 Debt Allocation) --- */
    {
      id: "tbs-tcp-02",
      section: "TCP",
      title: "TBS-TCP-02: Partnership Formation, § 752 Liabilities & Year-End Basis",
      blueprint: "Area II/III — Entity Tax Compliance & Partnership Basis",
      kind: "schedule",
      exhibits: [
        "On Jan 1, Elena contributes a commercial building (Adjusted Basis $140,000, FMV $300,000) subject to an $80,000 nonrecourse mortgage assumed by Horizon GP in exchange for a 50% capital and profits interest.",
        "During Year 1, Horizon GP earned $120,000 in ordinary business income, earned $10,000 in tax-exempt municipal bond interest, paid off $20,000 of the nonrecourse mortgage (ending nonrecourse debt = $60,000), and distributed $25,000 cash to Elena."
      ],
      rows: [
        { label: "Elena's Initial § 752 Net Debt Relief / (Assumption) Effect ($)", expected: -40000, tolerance: 0 },
        { label: "Elena's Jan 1 Initial Outside Basis ($)", expected: 100000, tolerance: 0 },
        { label: "Elena's Share of Ordinary + Tax-Exempt Income ($)", expected: 65000, tolerance: 0 },
        { label: "Elena's Share of Year 1 Debt Paydown (Deemed Distribution) ($)", expected: 10000, tolerance: 0 },
        { label: "Elena's Dec 31 Ending Outside Basis ($)", expected: 130000, tolerance: 0 }
      ],
      explanation:
        "Jan 1 Formation: Elena gave up $80,000 debt (-$80k) and assumed 50% share of $80,000 nonrecourse debt (+$40k) -> Net Debt Relief = -$40,000. Initial Outside Basis = $140,000 - $40,000 = $100,000 (no § 731 gain). Year 1 Rollforward: +$60,000 (50% Ord Inc) + $5,000 (50% Tax-Exempt) - $25,000 (Cash Dist) - $10,000 (50% of $20k Debt Paydown) = $130,000."
    },

    /* ===================== +12 NEW INTERACTIVE TBSs (TOTAL 24 = 4 PER SECTION) ===================== */
    /* --- FAR TBS 3: Journal Entry (Bond Issuance at Discount & Year-End Effective Interest) --- */
    {
      id: "tbs-far-03",
      section: "FAR",
      title: "TBS-FAR-03: Bonds Payable Effective Interest & Year-End Accrual",
      blueprint: "Area II — Bonds Payable (ASC 835)",
      kind: "journal",
      exhibits: [
        "On Jan 1, Year 1, Beacon Corp. issued $500,000 of 6% 5-year bonds (annual interest paid Dec 31) at a market yield of 8% for cash proceeds of $460,073 (Discount = $39,927).",
        "Assume effective-interest amortization is recorded on Dec 31, Year 1 alongside the first $30,000 cash interest payment.",
        "Prepare the Dec 31, Year 1 journal entry to record Interest Expense ($460,073 × 8% = $36,806 rounded), Discount Amortization ($6,806), and Cash paid ($30,000)."
      ],
      accounts: [
        "Interest Expense",
        "Discount on Bonds Payable",
        "Cash",
        "Bonds Payable",
        "Premium on Bonds Payable",
        "Interest Payable"
      ],
      rows: [
        { label: "Line 1 — Effective Interest Expense (Debit)", expectedAccount: "Interest Expense", expectedDebit: 36806, expectedCredit: 0 },
        { label: "Line 2 — Amortize Bond Discount (Credit)", expectedAccount: "Discount on Bonds Payable", expectedDebit: 0, expectedCredit: 6806 },
        { label: "Line 3 — Annual Coupon Cash Paid (Credit)", expectedAccount: "Cash", expectedDebit: 0, expectedCredit: 30000 }
      ],
      explanation:
        "Effective Interest Expense = Carrying Value ($460,073) × Market Rate (8%) = $36,806. Cash Interest = Face ($500,000) × Stated Rate (6%) = $30,000. Discount Amortized = $36,806 - $30,000 = $6,806 Credit to Discount on Bonds Payable."
    },
    /* --- FAR TBS 4: Schedule (ASC 606 Contract Allocation & Revenue Timing) --- */
    {
      id: "tbs-far-04",
      section: "FAR",
      title: "TBS-FAR-04: ASC 606 Multi-Element Contract Price Allocation",
      blueprint: "Area III — Revenue Recognition (ASC 606)",
      kind: "schedule",
      exhibits: [
        "On Jan 1, Year 1, Nexus Systems signs a bundled contract for $270,000 total transaction price comprising two distinct performance obligations:",
        "1) Enterprise Hardware Appliance (SSP = $200,000), delivered and accepted by customer on Jan 1, Year 1 (point in time).",
        "2) 24-Month Cloud Monitoring & Support (SSP = $100,000), transferred evenly over Years 1 and 2 (over time).",
        "Customer pays $270,000 upfront on Jan 1, Year 1."
      ],
      rows: [
        { label: "Total Standalone Selling Price / SSP ($)", expected: 300000, tolerance: 0 },
        { label: "Transaction Price Allocated to Hardware ($)", expected: 180000, tolerance: 0 },
        { label: "Transaction Price Allocated to 24-Month Support ($)", expected: 90000, tolerance: 0 },
        { label: "Total Revenue Recognized in Year 1 ($)", expected: 225000, tolerance: 0 },
        { label: "Ending Dec 31, Year 1 Contract Liability / Deferred Revenue ($)", expected: 45000, tolerance: 0 }
      ],
      explanation:
        "Total SSP = $200k + $100k = $300k. Hardware share = 2/3 × $270k = $180,000 (100% recognized Jan 1, Y1). Support share = 1/3 × $270k = $90,000 over 2 years ($45,000 in Y1, $45,000 remaining as Contract Liability at Dec 31, Y1). Total Y1 Revenue = $180k + $45k = $225,000."
    },

    /* --- AUD TBS 3: Schedule (Materiality Planning & Uncorrected Misstatement Evaluation) --- */
    {
      id: "tbs-aud-03",
      section: "AUD",
      title: "TBS-AUD-03: Audit Materiality Allocation & Risk Model (AU-C 320)",
      blueprint: "Area II — Materiality & Audit Risk Model",
      kind: "schedule",
      exhibits: [
        "Partner benchmark guidelines for manufacturing client OakRidge Co. (Pre-tax Income = $4,000,000):",
        "Overall Financial Statement Materiality is set at 5% of Pre-tax Income.",
        "Performance Materiality is set at 75% of Overall Materiality.",
        "Clearly Trivial (Posting) Threshold is set at 5% of Overall Materiality.",
        "Acceptable Audit Risk (AR) = 5%, Inherent Risk (IR) = 80%, and Control Risk (CR) = 50% for Inventory."
      ],
      rows: [
        { label: "Overall Financial Statement Materiality ($)", expected: 200000, tolerance: 0 },
        { label: "Performance Materiality ($)", expected: 150000, tolerance: 0 },
        { label: "Clearly Trivial Posting Threshold ($)", expected: 10000, tolerance: 0 },
        { label: "Assessed Risk of Material Misstatement / RMM (%)", expected: 40, tolerance: 0.1 },
        { label: "Implied Allowable Detection Risk / DR (%)", expected: 12.5, tolerance: 0.1 }
      ],
      explanation:
        "Overall Materiality = 5% × $4,000,000 = $200,000. Performance Materiality = 75% × $200,000 = $150,000. Clearly Trivial = 5% × $200,000 = $10,000. RMM = 80% × 50% = 40%. DR = AR (5%) / RMM (40%) = 12.5%."
    },
    /* --- AUD TBS 4: Journal Entry (Subsequent Event Type I & Unrecorded Liability Cutoff) --- */
    {
      id: "tbs-aud-04",
      section: "AUD",
      title: "TBS-AUD-04: Proposed Audit Adjustments — Unrecorded Liabilities & Type I Event",
      blueprint: "Area III — Search for Unrecorded Liabilities & Subsequent Events",
      kind: "journal",
      exhibits: [
        "During your post-year-end search for unrecorded liabilities (client Year 1 ended Dec 31), you examine a Jan 8, Year 2 check for $28,000 paying a legal services invoice dated Dec 27, Year 1 that was omitted from Year 1 Legal Expense and A/P.",
        "Additionally, on Jan 19, Year 2 (prior to report issuance), a customer owing $60,000 at Dec 31 declared bankruptcy following prolonged Year 1 insolvency. Client had zero allowance accrued for this specific account.",
        "Prepare the four proposed Year 1 adjusting journal entry lines."
      ],
      accounts: [
        "Legal & Professional Expense",
        "Accounts Payable",
        "Credit Loss Expense",
        "Allowance for Credit Losses",
        "Accounts Receivable",
        "Cash"
      ],
      rows: [
        { label: "Unrecorded Liability — Accrue Legal Expense (Debit)", expectedAccount: "Legal & Professional Expense", expectedDebit: 28000, expectedCredit: 0 },
        { label: "Unrecorded Liability — Record Payable (Credit)", expectedAccount: "Accounts Payable", expectedDebit: 0, expectedCredit: 28000 },
        { label: "Type I Bankruptcy — Recognize Credit Loss (Debit)", expectedAccount: "Credit Loss Expense", expectedDebit: 60000, expectedCredit: 0 },
        { label: "Type I Bankruptcy — Increase Allowance (Credit)", expectedAccount: "Allowance for Credit Losses", expectedDebit: 0, expectedCredit: 60000 }
      ],
      explanation:
        "Legal services rendered in Dec Year 1 must be accrued in Year 1 (Dr. Legal Expense $28k / Cr. A/P $28k). Customer bankruptcy stemming from Year 1 financial distress is a Type I subsequent event requiring Year 1 allowance recognition (Dr. Credit Loss Expense $60k / Cr. Allowance for Credit Losses $60k)."
    },

    /* --- REG TBS 3: Schedule (§ 1031 Like-Kind Exchange & § 1245 Recapture) --- */
    {
      id: "tbs-reg-03",
      section: "REG",
      title: "TBS-REG-03: Section 1031 Commercial Real Estate Exchange Schedule",
      blueprint: "Area III — Property Transactions (§ 1031)",
      kind: "schedule",
      exhibits: [
        "Apex LLC exchanges a commercial office building (Adjusted Basis $340,000, Fair Market Value $650,000, Mortgage $120,000 assumed by transferee) for a replacement warehouse (Fair Market Value $580,000, Mortgage $70,000 assumed by Apex LLC) plus $20,000 cash received by Apex LLC."
      ],
      rows: [
        { label: "Total Realized Gain on Exchange ($)", expected: 310000, tolerance: 0 },
        { label: "Net Mortgage Debt Relief Boot ($)", expected: 50000, tolerance: 0 },
        { label: "Total Boot Received (Cash + Net Debt Relief) ($)", expected: 70000, tolerance: 0 },
        { label: "Recognized Gain Under § 1031 ($)", expected: 70000, tolerance: 0 },
        { label: "Adjusted Tax Basis of New Warehouse ($)", expected: 340000, tolerance: 0 }
      ],
      explanation:
        "Amount Realized = $580k new property + $120k debt relief + $20k cash - $70k debt assumed = $650,000. Realized Gain = $650k - $340k = $310,000. Net Debt Relief = $120k - $70k = $50,000. Total Boot Received = $50k + $20k cash = $70,000. Recognized Gain = lesser($310k, $70k) = $70,000. New Basis = Old Basis ($340k) + Debt Assumed ($70k) + Gain ($70k) - Debt Relief ($120k) - Cash ($20k) = $340,000."
    },
    /* --- REG TBS 4: Schedule (S Corporation Shareholder Basis & AAA Rollforward) --- */
    {
      id: "tbs-reg-04",
      section: "REG",
      title: "TBS-REG-04: S Corporation Shareholder Stock Basis & Loss Limitation",
      blueprint: "Area V — S Corporations (IRC §§ 1366 / 1367)",
      kind: "schedule",
      exhibits: [
        "On Jan 1, Year 1, Maya owns 100% of Summit S Corp. with initial Stock Basis = $45,000 and no shareholder loans.",
        "During Year 1, Summit S Corp. reports: Ordinary Business Income = $30,000; Tax-Exempt Municipal Bond Interest = $5,000; Nondeductible 50% Meal Expense = $3,000; Long-Term Capital Loss = $12,000; and Cash Distribution to Maya = $50,000.",
        "Apply the strict statutory § 1367 basis ordering rules (Income -> Distributions -> Nondeductible Expenses -> Losses)."
      ],
      rows: [
        { label: "Stock Basis After Income Additions ($)", expected: 80000, tolerance: 0 },
        { label: "Stock Basis After Cash Distribution ($)", expected: 30000, tolerance: 0 },
        { label: "Taxable Capital Gain on Distribution ($)", expected: 0, tolerance: 0 },
        { label: "Stock Basis After Nondeductible Meal Expense ($)", expected: 27000, tolerance: 0 },
        { label: "Dec 31 Ending Stock Basis After $12k Capital Loss ($)", expected: 15000, tolerance: 0 }
      ],
      explanation:
        "1) Income: $45,000 + $30,000 + $5,000 = $80,000. 2) Distribution: $80,000 - $50,000 = $30,000 ($0 gain because $50k <= $80k). 3) Nondeductible expense: $30,000 - $3,000 = $27,000. 4) Pass-through loss: $27,000 - $12,000 = $15,000 ending basis."
    },

    /* --- BAR TBS 3: Schedule (Standard Costing Variances & CVP Target Profit) --- */
    {
      id: "tbs-bar-03",
      section: "BAR",
      title: "TBS-BAR-03: Standard Cost Variance & Breakeven Analytics",
      blueprint: "Area I — Cost Management & Variance Analysis",
      kind: "schedule",
      exhibits: [
        "Standard Direct Materials per unit: 4 lbs at $6.00/lb ($24.00/unit). Standard Direct Labor per unit: 1.5 hrs at $20.00/hr ($30.00/unit).",
        "In October, plant produced 2,000 units. It purchased and used 8,400 lbs of materials costing $48,720 ($5.80/lb) and logged 2,850 direct labor hours costing $59,850 ($21.00/hr).",
        "Enter unfavorable variances as POSITIVE numbers and favorable variances as NEGATIVE numbers (or absolute magnitude? Wait: enter signed variance where Favorable = negative cost impact, Unfavorable = positive cost impact, e.g., -1680 for $1,680 F)."
      ],
      rows: [
        { label: "Standard Material Pounds Allowed for 2,000 Units (lbs)", expected: 8000, tolerance: 0 },
        { label: "Direct Materials Price Variance (Favorable = negative, Unfavorable = positive $)", expected: -1680, tolerance: 0 },
        { label: "Direct Materials Quantity Variance (Favorable = negative, Unfavorable = positive $)", expected: 2400, tolerance: 0 },
        { label: "Direct Labor Rate Variance (Favorable = negative, Unfavorable = positive $)", expected: 2850, tolerance: 0 },
        { label: "Direct Labor Efficiency Variance (Favorable = negative, Unfavorable = positive $)", expected: -3000, tolerance: 0 }
      ],
      explanation:
        "Std lbs = 2,000 × 4 = 8,000 lbs. DM Price Variance = 8,400 × ($5.80 - $6.00) = -$1,680 (Favorable). DM Quantity Variance = (8,400 - 8,000) × $6.00 = +$2,400 (Unfavorable). Std DL hrs = 2,000 × 1.5 = 3,000 hrs. DL Rate Variance = 2,850 × ($21.00 - $20.00) = +$2,850 (Unfavorable). DL Efficiency Variance = (2,850 - 3,000) × $20.00 = -$3,000 (Favorable)."
    },
    /* --- BAR TBS 4: Journal Entry (Intercompany Inventory Consolidation Elimination) --- */
    {
      id: "tbs-bar-04",
      section: "BAR",
      title: "TBS-BAR-04: Consolidation Elimination — Intercompany Inventory Markup",
      blueprint: "Area II — Consolidations (ASC 810)",
      kind: "journal",
      exhibits: [
        "During Year 1, Parent Corp. sold merchandise costing $120,000 to its 100%-owned Subsidiary for $160,000.",
        "By Dec 31, Year 1, Subsidiary had resold 75% of the merchandise to external customers and still held 25% ($40,000 intercompany transfer price) in Ending Inventory.",
        "Prepare the two Year 1 consolidation eliminating entries (4 lines total): (1) eliminate full intercompany Sales/COGS ($160,000), and (2) defer the unrealized profit in ending inventory ($10,000)."
      ],
      accounts: [
        "Sales Revenue",
        "Cost of Goods Sold",
        "Inventory",
        "Investment in Subsidiary",
        "Retained Earnings",
        "Intercompany Receivable"
      ],
      rows: [
        { label: "Eliminate Intercompany Sales (Debit)", expectedAccount: "Sales Revenue", expectedDebit: 160000, expectedCredit: 0 },
        { label: "Eliminate Intercompany Purchases in COGS (Credit)", expectedAccount: "Cost of Goods Sold", expectedDebit: 0, expectedCredit: 160000 },
        { label: "Defer Unrealized Profit — Increase COGS (Debit)", expectedAccount: "Cost of Goods Sold", expectedDebit: 10000, expectedCredit: 0 },
        { label: "Step Down Ending Inventory to Cost (Credit)", expectedAccount: "Inventory", expectedDebit: 0, expectedCredit: 10000 }
      ],
      explanation:
        "1) Eliminate total $160,000 intercompany sale (Dr. Sales $160k / Cr. COGS $160k). 2) Total markup = $160k - $120k = $40k; 25% remains unsold -> $10,000 unrealized profit in ending inventory (Dr. COGS $10k / Cr. Inventory $10k)."
    },

    /* --- ISC TBS 3: Schedule (Backup Window, Differential Storage & SLA Compliance) --- */
    {
      id: "tbs-isc-03",
      section: "ISC",
      title: "TBS-ISC-03: Enterprise Backup Storage & BCDR Recovery Window Audit",
      blueprint: "Area I/II — Data Availability & Recovery Engineering",
      kind: "schedule",
      exhibits: [
        "An ERP cluster holds 2,000 GB of base production data. A Full Backup runs every Sunday (2,000 GB). Each weekday produces 150 GB of NEW daily changes.",
        "Option A uses Incremental backups Mon–Fri. Option B uses Differential backups Mon–Fri.",
        "During a separate incident on Wednesday, network backup throughput is 25 GB/minute, and IT must restore Sunday Full + Mon/Tue Incremental OR Sunday Full + Tuesday Differential."
      ],
      rows: [
        { label: "Weekly Storage Used Mon–Fri Under Incremental Strategy (GB)", expected: 750, tolerance: 0 },
        { label: "Weekly Storage Used Mon–Fri Under Differential Strategy (150+300+450+600+750) (GB)", expected: 2250, tolerance: 0 },
        { label: "Total GB Read to Restore on Wednesday Morning (Incremental: 2000+150+150) (GB)", expected: 2300, tolerance: 0 },
        { label: "Minutes Required to Restore 2,300 GB at 25 GB/min (minutes)", expected: 92, tolerance: 0 }
      ],
      explanation:
        "Incremental Mon–Fri = 5 × 150 GB = 750 GB. Differential Mon–Fri = 150 + 300 + 450 + 600 + 750 = 2,250 GB. Wednesday morning restore under Incremental reads Sunday Full (2,000 GB) + Monday (150 GB) + Tuesday (150 GB) = 2,300 GB -> 2,300 / 25 = 92 minutes."
    },
    /* --- ISC TBS 4: Schedule (Quantitative Cyber Risk & MFA Control Portfolio) --- */
    {
      id: "tbs-isc-04",
      section: "ISC",
      title: "TBS-ISC-04: Ransomware Risk Quantification & Control ROI Schedule",
      blueprint: "Area II — Cybersecurity Risk Management",
      kind: "schedule",
      exhibits: [
        "A healthcare billing server cluster has an Asset Value (AV) of $1,200,000.",
        "Without immutable backups or EDR, a ransomware outage carries an Exposure Factor (EF) of 50% and an Annualized Rate of Occurrence (ARO) of 0.40.",
        "Deploying Managed EDR + Immutable Air-Gapped Backups costs $95,000 per year and lowers post-control EF to 15% and post-control ARO to 0.20."
      ],
      rows: [
        { label: "Baseline Single Loss Expectancy / SLE ($)", expected: 600000, tolerance: 0 },
        { label: "Baseline Annualized Loss Expectancy / ALE ($)", expected: 240000, tolerance: 0 },
        { label: "Post-Control Single Loss Expectancy / SLE ($)", expected: 180000, tolerance: 0 },
        { label: "Post-Control Annualized Loss Expectancy / ALE ($)", expected: 36000, tolerance: 0 },
        { label: "Net Annual Economic Benefit After $95,000 Control Cost ($)", expected: 109000, tolerance: 0 }
      ],
      explanation:
        "Baseline SLE = $1.2M × 50% = $600,000; Baseline ALE = $600,000 × 0.40 = $240,000. Post-control SLE = $1.2M × 15% = $180,000; Post-control ALE = $180,000 × 0.20 = $36,000. ALE Reduction = $240,000 - $36,000 = $204,000 - $95,000 annual cost = +$109,000 net annual benefit."
    },

    /* --- TCP TBS 3: Schedule (Corporate GILTI § 951A, § 250 Deduction & FTC Limit) --- */
    {
      id: "tbs-tcp-03",
      section: "TCP",
      title: "TBS-TCP-03: International Tax Compliance — GILTI (§ 951A) & FTC (§ 904)",
      blueprint: "Area II — International Tax Compliance",
      kind: "schedule",
      exhibits: [
        "USCorp (domestic C corporation taxed at 21%) owns 100% of EuroSub, a Controlled Foreign Corporation (CFC).",
        "EuroSub reports Net CFC Tested Income = $600,000 and Qualified Business Asset Investment (QBAI) = $1,500,000 (zero tested interest expense).",
        "Ignore foreign tax gross-up (§ 78) and foreign tax credits inside the GILTI basket for Lines 1–3; assume USCorp separately has $850,000 U.S.-source taxable income and $150,000 foreign-source branch income ($1,000,000 total worldwide taxable income) with $40,000 foreign taxes paid on the branch."
      ],
      rows: [
        { label: "Net Deemed Tangible Income Return (10% × QBAI) ($)", expected: 150000, tolerance: 0 },
        { label: "Gross GILTI Inclusion (§ 951A) ($)", expected: 450000, tolerance: 0 },
        { label: "Corporate § 250 Deduction (50% of Gross GILTI) ($)", expected: 225000, tolerance: 0 },
        { label: "Pre-Credit U.S. Tax on $1,000,000 Worldwide Income (21%) ($)", expected: 210000, tolerance: 0 },
        { label: "Maximum § 904 Foreign Tax Credit on $150k Foreign Branch ($)", expected: 31500, tolerance: 0 }
      ],
      explanation:
        "NDTIR = 10% × $1,500,000 = $150,000. Gross GILTI = $600,000 - $150,000 = $450,000. § 250 Deduction = 50% × $450,000 = $225,000 (net $225k taxable). Pre-credit U.S. tax = 21% × $1,000,000 = $210,000. § 904 FTC Limit = $210,000 × ($150,000 / $1,000,000) = $31,500."
    },
    /* --- TCP TBS 4: Schedule (§ 302(b)(2) Redemption & § 318 Attribution + § 351 Liability) --- */
    {
      id: "tbs-tcp-04",
      section: "TCP",
      title: "TBS-TCP-04: Stock Redemption Attribution (§ 318) & § 351 Boot Analysis",
      blueprint: "Area III — Entity Tax Planning & Corporate Transactions",
      kind: "schedule",
      exhibits: [
        "Part A: CrestCorp has 200 voting shares outstanding: Parent owns 80 shares (40%), Child owns 40 shares (20%), Parent's Brother owns 40 shares (20%), and an Unrelated Friend owns 40 shares (20%). CrestCorp redeems 60 of Parent's shares (leaving 140 total shares outstanding; Parent keeps 20 direct shares).",
        "Part B: Separately, in a § 351 exchange, Taylor transfers equipment (Basis $75,000, FMV $180,000) subject to a $95,000 business loan assumed by NewCo for 100% of NewCo stock."
      ],
      rows: [
        { label: "Part A: Parent's Pre-Redemption Constructive Ownership (%) — omit % sign", expected: 60, tolerance: 0 },
        { label: "Part A: Parent's Post-Redemption Direct + Attributed Shares (count)", expected: 60, tolerance: 0 },
        { label: "Part A: Parent's Post-Redemption Constructive Ownership (%) — omit % sign", expected: 42.86, tolerance: 0.1 },
        { label: "Part B: Taylor's Recognized Gain Under § 357(c) ($)", expected: 20000, tolerance: 0 },
        { label: "Part B: Taylor's Ending NewCo Stock Basis ($)", expected: 0, tolerance: 0 }
      ],
      explanation:
        "Part A: § 318 attributes Child's 40 shares to Parent, NEVER Brother's shares! Pre-redemption = (80 + 40) / 200 = 60%. Post-redemption = (20 direct + 40 Child) / 140 = 60 / 140 = 42.86% (both <50% AND <80% of 60% = 48%, qualifying under § 302(b)(2)!). Part B: § 357(c) gain = $95k debt - $75k basis = $20,000. Stock basis = $75k - $95k + $20k = $0."
    }
  ]
};
